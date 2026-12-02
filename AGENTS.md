- Components ported from the original Next.js MagicSats app use `@/lib/next-compat` for navigation (Link/useRouter/useSearchParams) — keeps the ported code unchanged on TanStack Router.
- Keep explicit public connection defines in Vite with environment overrides and project defaults; this prevents missing browser configuration without editing the generated client or exposing server secrets.
- Keep pending email-token schema types local to email functions, separate from generated live database types; token persistence errors must prevent promotional sends.
- UI talks to payments/price only via `src/services` interfaces; providers are swapped in `src/services/index.ts` and amounts are integer satoshis — keeps Coinbase/quote vendors replaceable without touching screens.

- Wallet writes (purchase, withdrawal, round finalize) go only through src/lib/wallet.functions.ts calling SECURITY DEFINER RPCs with the admin client; gated by ENABLE_INTERNAL_WALLET — browser never moves money.
- Draw randomness = latest Bitcoin block hash (mempool.space) stored in raffles.draw_block_hash; winner = hash mod total_numbers + 1 — publicly auditable.
