import { useEffect, useSyncExternalStore } from 'react'
import { supabase } from '@/integrations/supabase/client'
import type { FiatCurrency } from '@/services/types'

// Display-only fiat preference, saved per user in profiles.display_currency.
let current: FiatCurrency = 'BRL'
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
let loaded = false

async function load() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return
  const { data } = await supabase.from('profiles').select('display_currency').eq('id', user.id).maybeSingle()
  if (data?.display_currency === 'USD' || data?.display_currency === 'BRL') { current = data.display_currency; emit() }
}

export async function setDisplayCurrency(c: FiatCurrency) {
  current = c; emit()
  const { data: { user } } = await supabase.auth.getUser()
  if (user) await supabase.from('profiles').update({ display_currency: c }).eq('id', user.id)
}

export function useDisplayCurrency(): FiatCurrency {
  useEffect(() => {
    if (!loaded) { loaded = true; void load() }
    const { data: { subscription } } = supabase.auth.onAuthStateChange((e) => {
      if (e === 'SIGNED_IN') void load()
      if (e === 'SIGNED_OUT') { current = 'BRL'; emit() }
    })
    return () => subscription.unsubscribe()
  }, [])
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l) }, () => current, () => 'BRL')
}

export function formatFiat(btc: number, price: number, c: FiatCurrency) {
  return new Intl.NumberFormat(c === 'BRL' ? 'pt-BR' : 'en-US', { style: 'currency', currency: c }).format(btc * price)
}
