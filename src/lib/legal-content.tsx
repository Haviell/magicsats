const REGRAS_SORTEIO =
  'Cada rodada tem exatamente 99 números (de 1 a 99) e um prêmio único: só existe um vencedor por rodada. Quando a rodada termina, usamos o hash do bloco mais recente da rede Bitcoin, um dado público que ninguém controla. O número vencedor é o resto da divisão desse hash por 99, mais 1. Qualquer pessoa pode refazer a conta e conferir o resultado.'

export const legalPages = {
  sobre: {
    title: 'Sobre',
    sections: [
      {
        heading: 'MagicSats',
        body: 'MagicSats é uma plataforma de loterias em Bitcoin criada para quem valoriza transparência, segurança e uma experiência simples, sem excessos.',
      },
      {
        heading: 'Missão',
        body: 'Oferecer sorteios auditáveis, com regras claras e respeito à privacidade de quem participa.',
      },
      {
        heading: 'Como funciona',
        body: 'As rodadas começam na rodada 0 e a próxima só abre quando a atual termina. Cada rodada tem 99 números e um prêmio único em Bitcoin. Quem vence pode ver a rodada seguinte antes e reservar nela o mesmo número que ganhou.',
      },
    ],
  },
  faq: {
    title: 'FAQ',
    sections: [
      { heading: 'Como funciona o sorteio?', body: REGRAS_SORTEIO },
      {
        heading: 'Posso escolher meus números?',
        body: 'Sim, qualquer número de 1 a 99 ainda disponível na rodada aberta. Um número reservado pelo vencedor da rodada anterior fica bloqueado para os outros.',
      },
      {
        heading: 'O que o vencedor ganha além do prêmio?',
        body: 'O vencedor vê a rodada seguinte antes de ela abrir e pode reservar nela somente o mesmo número com que ganhou.',
      },
      {
        heading: 'Quando recebo o prêmio?',
        body: 'Assim que o resultado é registrado, o prêmio é creditado no saldo da carteira do vencedor no site, de onde pode ser sacado.',
      },
    ],
  },
  termos: {
    title: 'Termos de uso',
    sections: [
      {
        heading: 'Idade mínima',
        body: 'A participação é permitida apenas para maiores de 18 anos. Ao criar uma conta, você declara ter 18 anos ou mais. Contas de menores serão encerradas e os valores devolvidos.',
      },
      {
        heading: 'Rodadas',
        body: 'As rodadas seguem em ordem, começando na rodada 0. A próxima rodada só abre para compra quando a atual termina. Cada rodada tem exatamente 99 números, de 1 a 99.',
      },
      {
        heading: 'Prêmio',
        body: 'Cada rodada tem um prêmio único, pago a um só vencedor. Não há segundo ou terceiro lugar. O valor do prêmio é mostrado na página da rodada antes da compra.',
      },
      { heading: 'Sorteio', body: REGRAS_SORTEIO + ' O resultado é final.' },
      {
        heading: 'Privilégio do vencedor',
        body: 'O vencedor de uma rodada pode ver a rodada seguinte antes da abertura e reservar nela apenas o mesmo número com que ganhou. Nenhum outro número pode ser reservado antecipadamente.',
      },
      {
        heading: 'Pagamentos e saques',
        body: 'Os números são pagos com o saldo da carteira do site, em satoshis. Uma compra confirmada não pode ser cancelada. Saques ficam pendentes até serem conferidos e enviados ao endereço Bitcoin informado; confira o endereço, pois envios na rede Bitcoin não podem ser desfeitos.',
      },
      {
        heading: 'Conta e conduta',
        body: 'Cada pessoa pode ter uma única conta, com dados verdadeiros e e-mail confirmado. Fraude, uso de várias contas ou tentativa de burlar o sistema levam à suspensão da conta.',
      },
      {
        heading: 'Responsabilidade',
        body: 'Participar de loterias envolve risco de perda do valor pago. A plataforma não oferece aconselhamento financeiro e o preço do Bitcoin pode variar.',
      },
    ],
  },
  privacidade: {
    title: 'Política de privacidade',
    sections: [
      {
        heading: 'Dados coletados',
        body: 'Coletamos e-mail, apelido, senha (guardada de forma protegida, nunca em texto), foto de perfil se você enviar, os números que comprou, o saldo da carteira, depósitos, saques e o endereço Bitcoin de saque.',
      },
      {
        heading: 'Uso',
        body: 'Usamos esses dados para manter sua conta, processar compras, sorteios, prêmios e saques, prevenir fraude e enviar avisos da conta. E-mails promocionais só são enviados se você aceitar recebê-los.',
      },
      {
        heading: 'Anonimato',
        body: 'Publicamente, os vencedores aparecem com o apelido mascarado. Ninguém vê seu e-mail, saldo ou histórico, e cada usuário só acessa os próprios dados.',
      },
      {
        heading: 'Quem recebe os dados',
        body: 'Não vendemos dados pessoais. Nosso provedor de hospedagem e banco de dados guarda as informações da conta. Os e-mails da conta são enviados pelo Resend, que recebe seu endereço de e-mail. Os depósitos em Bitcoin são processados pela Coinbase, que recebe os dados do pagamento. As fontes do site vêm do Google Fonts, que recebe o endereço de rede do seu navegador ao carregá-las.',
      },
      {
        heading: 'Estatísticas de visita',
        body: 'Contamos estatísticas básicas de visita para todos os visitantes: páginas visitadas, de onde o visitante veio, país, navegador, sistema operacional e tipo de aparelho, tempo na página, velocidade de carregamento e erros. Também registramos cliques, para todos os visitantes, a menos que seu navegador envie o sinal Global Privacy Control. Isso não usa cookies, não guarda nada no seu aparelho, não guarda endereços IP e não identifica você. Os dados detalhados ficam guardados por 90 dias e os resumos diários por um ano. A Lovable coleta esses dados para nós. A política de privacidade da Lovable (lovable.dev/privacy) explica como ela os trata.',
      },
      {
        heading: 'Cookies e armazenamento no navegador',
        body: 'Nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que todas as páginas carregadas venham da mesma versão do site. Não contém informações sobre você e expira em até 7 dias. Quando você entra na conta, seu navegador guarda os dados da sessão para manter você conectado. Sua escolha no aviso de cookies também fica salva no navegador.',
      },
    ],
  },
  lgpd: {
    title: 'LGPD',
    sections: [
      {
        heading: 'Base legal',
        body: 'Tratamos dados pessoais para executar o contrato de uso da plataforma, cumprir obrigações legais, prevenir fraude e, no caso de e-mails promocionais, com o seu consentimento, nos termos da Lei nº 13.709/2018 (LGPD).',
      },
      {
        heading: 'Seus direitos',
        body: 'Você pode pedir confirmação e acesso aos seus dados, correção, anonimização, portabilidade, informação sobre compartilhamentos, eliminação quando cabível e revogar o consentimento para e-mails promocionais a qualquer momento.',
      },
      {
        heading: 'Menores de idade',
        body: 'A plataforma é proibida para menores de 18 anos e não coleta dados deles de propósito. Se identificarmos uma conta de menor, ela será encerrada e os dados eliminados.',
      },
      {
        heading: 'Como exercer',
        body: 'Envie o pedido para contato@magicsats.com. Responderemos no prazo legal, após confirmar sua identidade.',
      },
      {
        heading: 'Retenção',
        body: 'Mantemos os dados pelo tempo da conta e, depois, apenas o necessário para obrigações legais e registros financeiros (compras, prêmios e saques). Em seguida, eliminamos ou anonimizamos.',
      },
      {
        heading: 'Segurança',
        body: 'Os dados ficam protegidos com acesso restrito: cada usuário só vê os próprios dados e as chaves do sistema ficam apenas no servidor.',
      },
    ],
  },
  contato: {
    title: 'Contato',
    sections: [
      { heading: 'E-mail', body: 'contato@magicsats.com' },
      {
        heading: 'Assuntos',
        body: 'Dúvidas sobre loterias, privilégio do vencedor, privacidade/LGPD e suporte da conta.',
      },
    ],
  },
  transparencia: {
    title: 'Transparência',
    sections: [
      {
        heading: 'Rodadas e números',
        body: 'Cada rodada tem 99 números e registra seus números vendidos, status e resultado. O número reservado pelo vencedor anterior fica identificado antes da abertura.',
      },
      { heading: 'Sorteio auditável', body: REGRAS_SORTEIO },
      {
        heading: 'Auditoria',
        body: 'O hash do bloco usado em cada sorteio fica salvo junto com o resultado, e as regras não mudam depois que a rodada começa.',
      },
    ],
  },
} as const
