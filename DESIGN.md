# Design direction — proposed

## Product and users

RouteSync should help cashiers complete sales quickly and help dispatchers understand deliveries and exceptions at a glance. Drivers need a safe, minimal mobile experience. These are working assumptions until the product scope is confirmed.

## Principles

1. **Operational clarity over decoration.** Prioritize the next action, readable data, and meaningful hierarchy over ornamental cards and dashboards.
2. **Speed with safeguards.** Support keyboard-friendly checkout and visible confirmation for consequential actions; prevent accidental duplicate payment or dispatch.
3. **Honest status.** Distinguish live, delayed, offline, simulated, and unavailable data. Never imply GPS freshness without a timestamp.
4. **Map plus context.** Pair the map with a searchable vehicle list, textual status, accessible controls, and an alternative to color-only information. Maps must not be the only way to access critical data.
5. **Accessible and adaptive.** Aim for WCAG 2.2 AA, visible focus, semantic controls, reduced motion, adequate contrast, responsive layouts, and usable touch targets. Verify rather than assume compliance.
6. **Real content, real states.** Design empty, loading, error, reconnecting, no-permission, stale-data, and success states alongside populated views.

## Proposed screen priorities

- **Checkout:** product search, cart, totals, payment action and confirmation; adapt to keyboard and touch.
- **Fleet:** vehicle list and map, selected vehicle details, last update, connection state, and alert queue.
- **Delivery detail:** status, stops, driver, route and event history; playback controls with timestamps and speed.
- **Management:** inventory, orders, users, and geofences only as their permissions and workflows are agreed.

## Visual system

Select a restrained palette, type scale, spacing, component tokens, and light/dark behavior after the brand, environment, and target devices are agreed. Use color to encode status consistently, supported by text and icons. Favor dense but legible information and deliberate whitespace. Motion should explain state transitions, not decorate them.

## Review gate

Before implementation, propose and approve a visual direction with representative checkout and fleet layouts. Review responsive behavior, accessibility, realistic content, interaction states, and screenshots at agreed viewports. The installed design skills support this process; they do not replace user decisions or accessibility testing.
