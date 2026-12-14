# Roadmap
- [x] Corrigir falha do botão Bitcoin ao abrir a carteira — callback de configurações ausente
- [x] Corrigir rifa inicial para 0 e verificar bloqueio da rifa 1 — confirmado no navegador e nas regras de acesso
- [ ] Ocultar botão Lovable — bloqueado por exigência de plano Pro e permissão de editor
- [x] Corrigir página que não carrega por falta da configuração pública e verificar abertura no navegador
- [ ] Bloquear próxima rifa até a atual acabar (exceção: vencedor da rodada anterior, só o número vencedor)
- [ ] Login por e-mail ou nick + senha sem expor e-mails
- [ ] Melhorar UI/UX da carteira
- [ ] Preparar Resend (recuperação de senha, vencedor, promocionais com opt-in) — falta a chave RESEND_API_KEY
- [ ] Privacidade: esconder saldos, e-mails e IDs dos outros usuários

## Ajustes antes do lançamento
- [x] Compra com saldo: débito e emissão de números indivisíveis, sem duplicação
- [x] Encerramento e sorteio auditável; prêmio único e próxima rodada
- [x] Solicitações de saque: saldo reservado, histórico e cancelamento seguro; envio real desligado
- [ ] Ligar a carteira (ENABLE_INTERNAL_WALLET=true) — só depois dos depósitos reais da Coinbase
- [x] Corrigir FAQ e regras para refletirem a operação real
- [ ] Resend: remetente verificado e conexão; testar entrega — depende das credenciais do usuário
- [ ] Validar os fluxos e publicar depois da revisão; dinheiro real permanece desligado

## Antes de finalizar (obrigatório)
- [ ] Verificar o e-mail contato@magicsats.com (existe e recebe mensagens) — NÃO finalizar o projeto sem isso.
