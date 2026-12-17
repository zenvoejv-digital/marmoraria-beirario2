import { WhatsApp } from './Icons'

export function FormSuccess({ whatsapp, delivered, onReset, light = false }: { whatsapp: string; delivered: boolean; onReset: () => void; light?: boolean }) {
  return (
    <div role="status" className="py-6">
      <p className="eyebrow text-champagne">Recebemos suas informações</p>
      <h3 className="display mt-5 text-4xl md:text-5xl">Obrigado. Em breve nossa equipe entrará em contato.</h3>
      <p className={`mt-5 max-w-md leading-relaxed ${light ? 'text-onyx/65' : 'text-ivory/60'}`}>
        {delivered
          ? 'Sua mensagem foi registrada. Se preferir agilizar, continue a conversa pelo WhatsApp.'
          : 'Para concluir, envie o resumo pelo WhatsApp — ele já está preenchido com as suas respostas.'}
      </p>
      <div className="mt-9 flex flex-wrap items-center gap-6">
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`btn-line ${light ? 'on-light' : ''}`}>
          <WhatsApp /> {delivered ? 'Continuar no WhatsApp' : 'Enviar pelo WhatsApp'}
        </a>
        <button onClick={onReset} className="link-quiet opacity-60 hover:opacity-100">
          Enviar outra mensagem
        </button>
      </div>
    </div>
  )
}
