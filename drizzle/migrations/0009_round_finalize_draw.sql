ALTER TABLE public.raffles ADD COLUMN IF NOT EXISTS draw_block_hash text;

CREATE OR REPLACE FUNCTION public.finalize_round(_round_number integer, _block_hash text)
RETURNS jsonb LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE r public.raffles%ROWTYPE; sold int; win int; winner uuid; prize bigint;
BEGIN
  IF _block_hash !~ '^[0-9a-f]{64}$' THEN RAISE EXCEPTION 'invalid_hash'; END IF;
  SELECT * INTO r FROM public.raffles WHERE round_number = _round_number FOR UPDATE;
  IF NOT FOUND OR r.status <> 'active' THEN RAISE EXCEPTION 'round_not_active'; END IF;
  SELECT count(*) INTO sold FROM public.tickets WHERE raffle_id = r.id;
  IF sold < r.total_numbers THEN RAISE EXCEPTION 'round_not_sold_out'; END IF;
  win := (('x' || right(_block_hash, 15))::bit(60)::bigint % r.total_numbers)::int + 1;
  SELECT user_id INTO winner FROM public.tickets WHERE raffle_id = r.id AND ticket_number = win;
  prize := round(r.total_prize * 100000000)::bigint;
  INSERT INTO public.raffle_winners(raffle_id, user_id, round_number, winning_number, prize_satoshis)
    VALUES (r.id, winner, r.round_number, win, prize);
  INSERT INTO public.wallets(user_id, balance_sats) VALUES (winner, prize)
    ON CONFLICT (user_id) DO UPDATE SET balance_sats = public.wallets.balance_sats + EXCLUDED.balance_sats, updated_at = now();
  INSERT INTO public.ledger_entries(user_id, entry_type, amount_sats, reference)
    VALUES (winner, 'prize', prize, 'round:' || r.round_number);
  UPDATE public.raffles SET status = 'completed', draw_block_hash = _block_hash WHERE id = r.id;
  UPDATE public.raffles SET status = 'active' WHERE round_number = r.round_number + 1 AND status = 'upcoming';
  RETURN jsonb_build_object('round', r.round_number, 'winning_number', win, 'prize_sats', prize);
END $$;
REVOKE EXECUTE ON FUNCTION public.finalize_round(integer, text) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.finalize_round(integer, text) TO service_role;