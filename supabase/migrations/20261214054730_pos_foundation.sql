-- POS foundation. All monetary amounts are integer minor units in the store currency.
create table public.stores (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 1 and 120),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  created_at timestamptz not null default now()
);
create table public.store_members (
  store_id uuid not null references public.stores(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'manager', 'cashier')),
  created_at timestamptz not null default now(),
  primary key (store_id, user_id)
);
create index store_members_user_id_idx on public.store_members(user_id);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id) on delete cascade,
  sku text not null check (length(trim(sku)) between 1 and 100),
  name text not null check (length(trim(name)) between 1 and 200),
  description text,
  category text,
  price_minor bigint not null check (price_minor >= 0),
  stock_quantity integer not null default 0 check (stock_quantity >= 0),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (store_id, sku),
  unique (store_id, id)
);
create index products_store_id_idx on public.products(store_id);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null references public.stores(id),
  created_by uuid references auth.users(id) on delete set null,
  status text not null check (status in ('pending', 'completed', 'cancelled', 'refunded')),
  currency text not null check (currency ~ '^[A-Z]{3}$'),
  subtotal_minor bigint not null check (subtotal_minor >= 0),
  tax_minor bigint not null default 0 check (tax_minor >= 0),
  discount_minor bigint not null default 0 check (discount_minor >= 0),
  total_minor bigint not null check (total_minor >= 0 and total_minor = subtotal_minor + tax_minor - discount_minor),
  created_at timestamptz not null default now(),
  unique (store_id, id)
);
create index orders_store_created_idx on public.orders(store_id, created_at desc);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  store_id uuid not null,
  order_id uuid not null,
  product_id uuid,
  product_name text not null,
  sku text not null,
  quantity integer not null check (quantity > 0),
  unit_price_minor bigint not null check (unit_price_minor >= 0),
  foreign key (store_id, order_id) references public.orders(store_id, id) on delete cascade,
  foreign key (store_id, product_id) references public.products(store_id, id)
);
create index order_items_store_order_idx on public.order_items(store_id, order_id);

-- Fixed search paths and explicit auth.uid() prevent RLS recursion and cross-user lookups.
create function public.has_store_role(target_store uuid, allowed_roles text[])
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.store_members m
    where m.store_id = target_store and m.user_id = (select auth.uid())
      and m.role = any(allowed_roles));
$$;
revoke all on function public.has_store_role(uuid, text[]) from public, anon;
grant execute on function public.has_store_role(uuid, text[]) to authenticated;

-- Authenticated users can bootstrap their own store; membership is created atomically.
create function public.create_store(store_name text, store_currency text)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare new_store_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required'; end if;
  insert into public.stores (name, currency) values (store_name, store_currency)
    returning id into new_store_id;
  insert into public.store_members (store_id, user_id, role)
    values (new_store_id, auth.uid(), 'owner');
  return new_store_id;
end;
$$;
revoke all on function public.create_store(text, text) from public, anon;
grant execute on function public.create_store(text, text) to authenticated;

alter table public.stores enable row level security;
alter table public.store_members enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

create policy stores_read on public.stores for select to authenticated
  using (public.has_store_role(id, array['owner','manager','cashier']));
create policy stores_update on public.stores for update to authenticated
  using (public.has_store_role(id, array['owner']))
  with check (public.has_store_role(id, array['owner']));
create policy members_read on public.store_members for select to authenticated
  using (public.has_store_role(store_id, array['owner','manager','cashier']));
create policy products_read on public.products for select to authenticated
  using (public.has_store_role(store_id, array['owner','manager','cashier']));
create policy products_insert on public.products for insert to authenticated
  with check (public.has_store_role(store_id, array['owner','manager']));
create policy products_update on public.products for update to authenticated
  using (public.has_store_role(store_id, array['owner','manager']))
  with check (public.has_store_role(store_id, array['owner','manager']));
create policy orders_read on public.orders for select to authenticated
  using (public.has_store_role(store_id, array['owner','manager','cashier']));
create policy order_items_read on public.order_items for select to authenticated
  using (public.has_store_role(store_id, array['owner','manager','cashier']));

-- No direct order writes: a future trusted checkout must validate prices, stock,
-- authorization and idempotency in a transaction. No payment processing exists yet.
