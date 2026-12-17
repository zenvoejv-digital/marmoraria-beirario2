import { useRef } from 'react'
import { asset } from '../lib/asset'
import { Title, useReveal } from './Reveal'

const pillars = [
  { n: 'I', title: 'Autenticidade dos materiais', text: 'Pedras naturais escolhidas pelo caráter, pela origem e pela beleza que só o tempo é capaz de criar.' },
  { n: 'II', title: 'Sofisticação nos detalhes', text: 'Atenção ao desenho dos veios, à paginação e aos acabamentos que definem a leitura de cada superfície.' },
  { n: 'III', title: 'Atendimento personalizado', text: 'Uma conversa próxima para compreender o ambiente, o estilo e as expectativas de cada cliente.' },
  { n: 'IV', title: 'Valorização de cada projeto', text: 'Cada escolha de material é pensada para expressar a identidade do espaço e de quem o habita.' },
]

export function Essence() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  return (
    <section ref={root} id="essencia" className="relative overflow-hidden bg-ivory text-onyx" aria-labelledby="essencia-titulo">
      <div className="mx-auto max-w-[1680px] px-6 py-28 md:px-10 md:py-40 xl:px-14">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 xl:col-span-5">
            <p className="eyebrow mb-8 flex items-center gap-4 text-champagne" data-reveal="fade">
              <span className="h-px w-10 bg-champagne" /> Nossa essência
            </p>
            <div id="essencia-titulo">
              <Title text="Mais do que pedras. Expressões de personalidade." className="text-[2.7rem] sm:text-6xl xl:text-[5rem]" italic={['personalidade']} />
            </div>
            <p className="mt-10 max-w-md text-[1.02rem] leading-relaxed text-onyx/70" data-reveal="fade">
              A beleza natural das pedras encontra novas possibilidades quando combinada à arquitetura e ao cuidado com os
              detalhes. A Pedras Beira Rio II valoriza materiais que transformam ambientes e revelam a identidade de cada
              projeto.
            </p>
          </div>
          <div className="relative lg:col-span-6 xl:col-span-6 xl:col-start-7">
            <div className="grid grid-cols-5 gap-4 md:gap-6">
              <figure className="col-span-3 overflow-hidden">
                <div className="aspect-[4/5] overflow-hidden">
                  <img data-zoom src={asset('images/editorial/essencia-1.webp')} alt="Detalhe de mármore negro com veios brancos" loading="lazy" className="h-full w-full object-cover" />
                </div>
              </figure>
              <figure className="col-span-2 mt-24 overflow-hidden md:mt-40">
                <div className="aspect-[4/5] overflow-hidden">
                  <img data-zoom src={asset('images/editorial/essencia-2.webp')} alt="Detalhe de quartzito em tons de creme" loading="lazy" className="h-full w-full object-cover" />
                </div>
                <figcaption className="mt-4 text-[0.6rem] uppercase tracking-[0.25em] text-onyx/45">Texturas · imagens ilustrativas</figcaption>
              </figure>
            </div>
          </div>
        </div>

        <div className="mt-28 md:mt-40">
          <div className="hairline" data-reveal="line" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((p, i) => (
              <div
                key={p.n}
                className={`border-onyx/10 py-10 sm:px-8 lg:py-14 ${i > 0 ? 'lg:border-l' : ''} ${i % 2 === 1 ? 'sm:border-l' : ''} sm:first:pl-0`}
                data-reveal="fade"
                data-delay={i * 0.08}
              >
                <span className="font-serif text-lg italic text-champagne">{p.n}</span>
                <h3 className="display mt-6 text-[1.9rem]">{p.title}</h3>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-onyx/60">{p.text}</p>
              </div>
            ))}
          </div>
          <div className="hairline" data-reveal="line" />
        </div>
      </div>
    </section>
  )
}
