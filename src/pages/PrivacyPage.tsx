import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { useSeo } from '../lib/seo'
import { ArrowLeft } from '../components/Icons'

/**
 * Modelo de política de privacidade baseado na LGPD (Lei nº 13.709/2018).
 * Revise com o responsável jurídico da empresa antes da publicação.
 */
export function PrivacyPage() {
  useSeo({ title: 'Política de privacidade', path: '/privacidade' })
  const company = site.legal.companyName || site.name
  const contact = site.legal.privacyEmail || site.email
  return (
    <article className="bg-ivory text-onyx">
      <div className="mx-auto max-w-3xl px-6 pb-32 pt-40 md:px-10">
        <Link to="/" className="link-quiet mb-12 text-onyx/60 hover:text-onyx">
          <ArrowLeft /> Voltar ao início
        </Link>
        <p className="eyebrow text-champagne">Transparência</p>
        <h1 className="display mt-4 text-5xl md:text-7xl">Política de privacidade</h1>
        <div className="mt-14 space-y-10 text-[0.98rem] leading-relaxed text-onyx/75 [&_h2]:mb-4 [&_h2]:font-serif [&_h2]:text-3xl [&_h2]:font-light [&_h2]:text-onyx">
          <section>
            <h2>1. Quem somos</h2>
            <p>
              Este site pertence a {company}
              {site.legal.cnpj ? `, inscrita no CNPJ ${site.legal.cnpj}` : ''}. Esta política explica como tratamos os dados
              pessoais enviados por meio do site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
            </p>
          </section>
          <section>
            <h2>2. Dados coletados</h2>
            <p>
              Coletamos apenas os dados que você informa voluntariamente nos formulários: nome, telefone/WhatsApp, cidade,
              empresa, especialidade e informações sobre o seu projeto. Não solicitamos dados sensíveis.
            </p>
          </section>
          <section>
            <h2>3. Finalidade</h2>
            <p>
              Os dados são utilizados exclusivamente para responder à sua solicitação, apresentar materiais adequados ao seu
              projeto e prestar atendimento comercial. Não vendemos nem compartilhamos seus dados com terceiros para fins de
              marketing.
            </p>
          </section>
          <section>
            <h2>4. Compartilhamento</h2>
            <p>
              Ao enviar um formulário, as informações podem ser encaminhadas pelo WhatsApp e por ferramentas de recebimento de
              formulários utilizadas pela empresa, apenas para viabilizar o atendimento.
            </p>
          </section>
          <section>
            <h2>5. Armazenamento e segurança</h2>
            <p>
              Mantemos os dados pelo tempo necessário ao atendimento e às obrigações legais, adotando medidas razoáveis de
              segurança para protegê-los.
            </p>
          </section>
          <section>
            <h2>6. Seus direitos</h2>
            <p>
              Você pode solicitar a qualquer momento a confirmação, o acesso, a correção ou a exclusão dos seus dados, bem como
              revogar o consentimento{contact ? (
                <>
                  , pelo e-mail <a href={`mailto:${contact}`} className="underline decoration-champagne underline-offset-4">{contact}</a>
                </>
              ) : ' pelos canais de atendimento informados no site'}
              .
            </p>
          </section>
          <section>
            <h2>7. Cookies</h2>
            <p>Este site não utiliza cookies de rastreamento publicitário. Caso ferramentas de análise sejam adicionadas, esta política será atualizada.</p>
          </section>
          <p className="text-sm text-onyx/50">Última atualização: {new Date().toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })}.</p>
        </div>
      </div>
    </article>
  )
}
