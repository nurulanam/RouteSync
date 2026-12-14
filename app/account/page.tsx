'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { ArrowLeft, ArrowRight, CheckCircle2, LogOut, Store } from 'lucide-react';
import { createSupabaseBrowserClient } from '../../lib/supabase';

type StoreRecord = { id: string; name: string; currency: string };

export default function AccountPage() {
  const supabase = useMemo(() => createSupabaseBrowserClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [currency, setCurrency] = useState('');
  const [stores, setStores] = useState<StoreRecord[]>([]);
  const [storesLoading, setStoresLoading] = useState(false);
  const [storesError, setStoresError] = useState('');
  const [reload, setReload] = useState(0);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!supabase) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!supabase || !session?.user.id) return;
    let active = true;
    async function loadStores() {
      setStoresLoading(true);
      setStoresError('');
      try {
        const { data, error: queryError } = await supabase!.from('stores').select('id, name, currency').order('created_at');
        if (!active) return;
        if (queryError) { setStores([]); setStoresError(`Could not load stores: ${queryError.message}`); }
        else setStores(data ?? []);
      } catch { if (active) setStoresError('Could not load stores. Please check your connection.'); }
      finally { if (active) setStoresLoading(false); }
    }
    void loadStores();
    return () => { active = false; };
  }, [supabase, session?.user.id, reload]);

  async function handleAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const { data, error: authError } = mode === 'signin'
        ? await supabase.auth.signInWithPassword({ email: email.trim(), password })
        : await supabase.auth.signUp({ email: email.trim(), password });
      if (authError) setError(authError.message);
      else if (mode === 'signup' && !data.session) {
        setMessage('If this address can sign up, check your email for a confirmation link. After confirming, return here and sign in.');
        setMode('signin'); setPassword('');
      }
    } catch { setError('Unable to reach the authentication service. Please try again.'); }
    finally { setBusy(false); }
  }

  async function createStore(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase || busy) return;
    const cleanName = name.trim(); const cleanCurrency = currency.trim().toUpperCase();
    if (!cleanName || !/^[A-Z]{3}$/.test(cleanCurrency)) { setError('Enter a store name and a three-letter currency code.'); return; }
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: createError } = await supabase.rpc('create_store', { store_name: cleanName, store_currency: cleanCurrency });
      if (createError) setError(createError.message);
      else { setName(''); setCurrency(''); setMessage('Store created. You are its owner.'); setReload(n => n + 1); }
    } catch { setError('Unable to create the store. Please check your connection and try again.'); }
    finally { setBusy(false); }
  }

  async function signOut() {
    if (!supabase || busy) return;
    setBusy(true); setError(''); setMessage('');
    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) setError(signOutError.message);
      else { setStores([]); setEmail(''); setPassword(''); }
    } catch { setError('Unable to sign out. Please try again.'); }
    finally { setBusy(false); }
  }

  return <main className="account-page">
    <header className="account-header"><Link href="/" className="account-brand"><span className="brand-mark">r<i>✳</i></span><strong>routesync</strong></Link><Link href="/" className="back-link"><ArrowLeft size={15}/> Back to demo register</Link></header>
    <div className="account-layout"><section className="account-intro"><div className="eyebrow">YOUR WORKSPACE <span>✳</span></div><h1>A little setup.<br/>A better workday.</h1><p>Create an account and set up your store to get started with RouteSync.</p><div className="account-note"><Store size={19}/><div><strong>What happens next?</strong><p>Your store details are saved securely. The register is still a demo; products, inventory and sales aren’t connected yet.</p></div></div></section>
    <section className="account-card" aria-label="Account and store setup">
      {!supabase ? <><h2>Setup needed</h2><p className="account-subtitle">Supabase is not configured for this deployment. Add the project URL and publishable key to the environment, then restart or redeploy.</p></> : loading ? <p role="status">Checking your session…</p> : !session ? <>
        <div className="eyebrow">{mode === 'signin' ? 'WELCOME BACK' : 'GET STARTED'}</div><h2>{mode === 'signin' ? 'Sign in to RouteSync' : 'Create your account'}</h2><p className="account-subtitle">{mode === 'signin' ? 'Sign in to manage your store setup.' : 'Use your email to create a secure account.'}</p>
        {error && <div className="account-alert error" role="alert">{error}</div>}{message && <div className="account-alert" role="status">{message}</div>}
        <form onSubmit={handleAuth} className="account-form"><label>Email address<input type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" required maxLength={254}/></label><label>Password<input type="password" autoComplete={mode === 'signin' ? 'current-password' : 'new-password'} value={password} onChange={e=>setPassword(e.target.value)} placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'} required minLength={6}/></label><button className="checkout-btn" disabled={busy}>{busy ? 'Please wait…' : mode === 'signin' ? 'Sign in' : 'Create account'} <ArrowRight size={17}/></button></form>
        <p className="account-switch">{mode === 'signin' ? 'New to RouteSync?' : 'Already have an account?'} <button onClick={()=>{setMode(mode === 'signin' ? 'signup' : 'signin');setError('');setMessage('');setPassword('');}}>{mode === 'signin' ? 'Create an account' : 'Sign in'}</button></p>
      </> : <>
        <div className="account-card-heading"><div><div className="eyebrow">ACCOUNT & STORE</div><h2>Your workspace</h2></div><button className="signout" onClick={signOut} disabled={busy}><LogOut size={15}/> Sign out</button></div><p className="account-subtitle">Signed in as <strong>{session.user.email}</strong></p>
        {error && <div className="account-alert error" role="alert">{error}</div>}{message && <div className="account-alert" role="status"><CheckCircle2 size={16}/>{message}</div>}
        <div className="store-list"><div className="store-list-heading">YOUR STORES</div>{storesLoading ? <p>Loading stores…</p> : storesError ? <p role="alert">{storesError} <button className="text-button" onClick={()=>setReload(n=>n+1)}>Retry</button></p> : stores.length ? stores.map(store=><div className="saved-store" key={store.id}><span className="store-icon"><Store size={17}/></span><div><strong>{store.name}</strong><small>{store.currency} · Store saved</small></div></div>) : <p>No stores found. Create your first store below.</p>}</div>
        <form onSubmit={createStore} className="account-form store-form"><h3>{stores.length ? 'Add another store' : 'Create your store'}</h3><p>Choose the currency you use for sales. Use its three-letter code, such as BDT or USD.</p><label>Store name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your store name" maxLength={120} required /></label><label>Currency code<input value={currency} onChange={e=>setCurrency(e.target.value.toUpperCase())} placeholder="e.g. BDT" minLength={3} maxLength={3} pattern="[A-Za-z]{3}" required /></label><button className="checkout-btn" disabled={busy}>{busy ? 'Please wait…' : 'Create store'} <ArrowRight size={17}/></button></form>
      </>}
    </section></div></main>;
}
