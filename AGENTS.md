## Marketplace architecture

- Keep typed demonstration catalog and filtering in `src/lib/catalog.ts`; sample stock must not imply real supplier availability.
- Keep wishlist, inquiry cart and recent searches in a shared session-only React provider; this frontend demonstration does not transmit inquiries or collect payments.
- Give every named content destination its own TanStack leaf route and metadata; category/manufacturer parents render Outlet.
- Use centralized semantic automotive tokens in `src/styles.css` and existing Button variants for all interactive actions.
- Source app photography from free Unsplash images stored as CDN asset pointers; no paid media generation.
