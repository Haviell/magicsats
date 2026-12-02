import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { purchaseSchema, withdrawalSchema, internalWalletEnabled } from "./wallet-rules";

const OFF = "A carteira ainda não está ativa. Nenhum valor foi movimentado.";
const msg: Record<string, string> = {
  insufficient_balance: "Saldo insuficiente.",
  round_not_open: "Esta rodada não está aberta.",
  number_taken: "Um dos números já foi vendido.",
};
const friendly = (e: { message?: string } | null) => {
  const k = Object.keys(msg).find((x) => e?.message?.includes(x));
  return k ? msg[k]! : "Não foi possível concluir. Tente novamente.";
};

export const purchaseTickets = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => purchaseSchema.parse(d))
  .handler(async ({ data, context }) => {
    if (!internalWalletEnabled(process.env)) return { ok: false as const, error: OFF };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: res, error } = await supabaseAdmin.rpc("purchase_raffle_tickets", {
      _user_id: context.userId, _round_number: data.roundNumber, _numbers: data.numbers, _key: data.idempotencyKey,
    });
    if (error) { console.error("purchase", error.message); return { ok: false as const, error: friendly(error) }; }
    return { ok: true as const, result: JSON.stringify(res) };
  });

export const requestWithdrawal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => withdrawalSchema.parse(d))
  .handler(async ({ data, context }) => {
    if (!internalWalletEnabled(process.env)) return { ok: false as const, error: OFF };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.rpc("request_wallet_withdrawal", {
      _user_id: context.userId, _amount_sats: data.amountSats, _destination: data.destination, _key: data.idempotencyKey,
    });
    if (error) { console.error("withdraw", error.message); return { ok: false as const, error: friendly(error) }; }
    return { ok: true as const };
  });

/** Admin only: closes a sold-out round using the latest Bitcoin block hash as public randomness. */
export const finalizeRound = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ roundNumber: z.number().int().min(0) }).parse(d))
  .handler(async ({ data, context }) => {
    const { data: isAdmin } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    if (!isAdmin) throw new Error("Acesso negado");
    const r = await fetch("https://mempool.space/api/blocks/tip/hash");
    const hash = (await r.text()).trim();
    if (!r.ok || !/^[0-9a-f]{64}$/.test(hash)) throw new Error("Bloco Bitcoin indisponível");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: res, error } = await supabaseAdmin.rpc("finalize_round", { _round_number: data.roundNumber, _block_hash: hash });
    if (error) throw new Error(error.message);
    return { blockHash: hash, result: JSON.stringify(res) };
  });
