// @ts-nocheck -- ported as-is from the original MagicSats code
import { useState } from 'react'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip'

// Lista de emojis e informações do FAQ
const faqItems = [
  {
    emoji: '💡',
    question: 'Como funciona o sorteio?',
    answer: 'Quando os 99 números são vendidos, o número vencedor é calculado a partir do código do bloco Bitcoin mais recente, que qualquer pessoa pode conferir.'
  },
  {
    emoji: '🎲',
    question: 'Quais são minhas chances?',
    answer: 'Suas chances aumentam conforme o número de tickets comprados. Cada número representa 1 chance em 99.'
  },
  {
    emoji: '💰',
    question: 'Como recebo o prêmio?',
    answer: 'O prêmio cai na sua carteira MagicSats logo após o sorteio, e você pode pedir o saque para sua carteira Bitcoin.'
  },
  {
    emoji: '⏰',
    question: 'Quando acontece o sorteio?',
    answer: 'O sorteio acontece assim que todos os 99 números são vendidos. Só então a próxima rodada é aberta.'
  },
  {
    emoji: '🔒',
    question: 'O sorteio é seguro?',
    answer: 'Sim! O resultado vem de um bloco público da rede Bitcoin e fica registrado na rodada para conferência.'
  },
  {
    emoji: '💳',
    question: 'Quais formas de pagamento?',
    answer: 'Você deposita Bitcoin na sua carteira MagicSats e paga os números com o saldo.'
  },
  {
    emoji: '🎫',
    question: 'Posso comprar vários números?',
    answer: 'Sim! Não há limite de números por pessoa, quanto mais números, maiores suas chances.'
  },
  {
    emoji: '📱',
    question: 'Como acompanho o sorteio?',
    answer: 'Acompanhe pela página da loteria e receba um aviso por e-mail se ganhar.'
  },
  {
    emoji: '🔄',
    question: 'Posso transferir meu número?',
    answer: 'Não, os números são pessoais e intransferíveis após a compra para garantir a segurança do sorteio.'
  },
  {
    emoji: '❓',
    question: 'E se não vender todos os números?',
    answer: 'A rodada fica aberta até todos os 99 números serem vendidos.'
  }
]

export function FAQ() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(true)
  const [isChanging, setIsChanging] = useState(false)

  const handleNextItem = () => {
    if (isChanging) return // Previne múltiplos cliques durante a transição

    setIsChanging(true)
    setIsOpen(false) // Fecha o tooltip atual

    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % faqItems.length)
      setIsOpen(true) // Abre o novo tooltip
      setIsChanging(false)
    }, 1000)
  }

  const currentItem = faqItems[currentIndex]

  return (
    <TooltipProvider delayDuration={0}>
      <div className="flex justify-center items-center p-4">
        <Tooltip open={isOpen} onOpenChange={setIsOpen}>
          <TooltipTrigger asChild>
            <button 
              className={`text-4xl transition-all duration-300 p-4
                ${isChanging 
                  ? 'opacity-50 cursor-not-allowed scale-95' 
                  : 'hover:scale-110'
                }`}
              onClick={handleNextItem}
              disabled={isChanging}
            >
              {currentItem.emoji}
            </button>
          </TooltipTrigger>
          <TooltipContent 
            side="top" 
            className="bg-popover border shadow-lg p-4"
            sideOffset={5}
          >
            <div className="max-w-xs">
              <h3 className="font-bold mb-2">{currentItem.question}</h3>
              <p>{currentItem.answer}</p>
            </div>
          </TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
} 