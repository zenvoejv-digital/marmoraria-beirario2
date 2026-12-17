import { useRef, useState, type FormEvent } from 'react'
import { site } from '../config/site'
import { stones } from '../data/stones'
import { formatPhone, onlyDigits, submitLead } from '../lib/leads'
import { whatsappLink, defaultMessage } from '../lib/whatsapp'
import { Consent, Field } from './Architects'
import { FormSuccess } from './FormSuccess'
import { ArrowLeft, ArrowRight, Instagram, WhatsApp } from './Icons'
import { Title, useReveal } from './Reveal'

const projectTypes = ['Residencial', 'Comercial', 'Corporativo', 'Reforma', 'Construção nova']
const rooms = ['Cozinha', 'Espaço gourmet', 'Banheiro ou lavabo', 'Sala e áreas sociais', 'Escada', 'Piso', 'Fachada', 'Outro']
const stages = ['Ideia inicial', 'Projeto em desenvolvimento', 'Projeto aprovado', 'Obra em andamento']
const budgets = ['Prefiro não informar', 'Até R$ 20 mil', 'R$ 20 mil a R$ 50 mil', 'R$ 50 mil a R$ 100 mil', 'R$ 100 mil a R$ 250 mil', 'Acima de R$ 250 mil']
const steps = ['Sobre você', 'O projeto', 'Material e momento', 'Detalhes']

const empty = { nome: '', whatsapp: '', cidade: '', tipo: '', ambientes: [] as string[], material: '', estagio: '', investimento: '', info: '' }

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`border px-4 py-2.5 text-[0.72rem] tracking-[0.08em] transition-all duration-500 ${
        active ? 'border-onyx bg-onyx text-ivory' : 'border-onyx/15 text-onyx/70 hover:border-champagne hover:text-onyx'
      }`}
    >
      {children}
    </button>
  )
}

export function Contact() {
  const root = useRef<HTMLElement>(null)
  const formTop = useRef<HTMLDivElement>(null)
  useReveal(root)
  const [step, setStep] = useState(0)
  const [d, setD] = useState(empty)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [consent, setConsent] = useState(false)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ whatsapp: string; delivered: boolean } | null>(null)

  const set = <K extends keyof typeof empty>(k: K, v: (typeof empty)[K]) => setD((s) => ({ ...s, [k]: v }))
  const toggleRoom = (r: string) => set('ambientes', d.ambientes.includes(r) ? d.ambientes.filter((x) => x !== r) : [...d.ambientes, r])

  const validate = (s: number) => {
    const e: Record<string, string> = {}
    if (s === 0) {
      if (d.nome.trim().length < 2) e.nome = 'Informe seu nome.'
      if (onlyDigits(d.whatsapp).length < 10) e.whatsapp = 'Informe um WhatsApp com DDD.'
      if (d.cidade.trim().length < 2) e.cidade = 'Informe sua cidade.'
    }
    if (s === 1) {
      if (!d.tipo) e.tipo = 'Selecione o tipo de projeto.'
      if (!d.ambientes.length) e.ambientes = 'Selecione ao menos um ambiente.'
    }
    if (s === 2 && !d.estagio) e.estagio = 'Selecione o estágio do projeto.'
    if (s === 3 && !consent) e.consent = 'É necessário concordar com a política de privacidade.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate(step)) return
    setStep((s) => Math.min(steps.length - 1, s + 1))
    formTop.current?.focus({ preventScroll: true })
  }
  const back = () => {
    setErrors({})
    setStep((s) => Math.max(0, s - 1))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (step < steps.length - 1) return next()
    if (!validate(step)) return
    setSending(true)
    const res = await submitLead('Atendimento exclusivo', {
      Nome: d.nome,
      WhatsApp: d.whatsapp,
      Cidade: d.cidade,
      'Tipo de projeto': d.tipo,
      'Ambiente desejado': d.ambientes.join(', '),
      'Material de interesse': d.material,
      'Estágio do projeto': d.estagio,
      'Investimento estimado': d.investimento,
      'Informações complementares': d.info,
    })
    setSending(false)
    setDone(res)
  }

  const reset = () => {
    setDone(null)
    setD(empty)
    setStep(0)
    setConsent(false)
  }

  return (
    <section ref={root} id="contato" className="relative bg-ivory text-onyx" aria-labelledby="contato-titulo">
      <div className="mx-auto max-w-[1680px] px-6 py-28 md:px-10 md:py-40 xl:px-14">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow mb-8 flex items-center gap-4 text-champagne" data-reveal="fade">
              <span className="h-px w-10 bg-champagne" /> Atendimento exclusivo
            </p>
            <div id="contato-titulo">
              <Title text="Seu próximo projeto merece algo singular." className="text-[2.7rem] sm:text-6xl xl:text-[5rem]" italic={['singular.']} />
            </div>
            <p className="mt-10 max-w-md text-[1.02rem] leading-relaxed text-onyx/65" data-reveal="fade">
              Conte-nos sobre o ambiente que deseja transformar e descubra as possibilidades para seu projeto.
            </p>
            <div className="mt-14 space-y-5 border-t border-onyx/10 pt-8 text-sm" data-reveal="fade">
              <a href={whatsappLink(defaultMessage)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-onyx/75 transition-colors hover:text-onyx">
                <WhatsApp /> Conversar pelo WhatsApp
              </a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-onyx/75 transition-colors hover:text-onyx">
                <Instagram /> {site.instagramHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div ref={formTop} tabIndex={-1} className="outline-none">
              {done ? (
                <FormSuccess {...done} onReset={reset} light />
              ) : (
                <form onSubmit={submit} noValidate aria-label="Solicitar atendimento exclusivo">
                  {/* progresso */}
                  <div className="mb-12">
                    <div className="flex items-baseline justify-between">
                      <p className="eyebrow text-onyx/50">
                        Etapa {String(step + 1).padStart(2, '0')} / {String(steps.length).padStart(2, '0')}
                      </p>
                      <p className="font-serif text-xl italic">{steps[step]}</p>
                    </div>
                    <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
                      {steps.map((_, i) => (
                        <span key={i} className="relative h-px bg-onyx/12">
                          <span className={`absolute inset-y-0 left-0 bg-champagne transition-all duration-700 ${i <= step ? 'w-full' : 'w-0'}`} />
                        </span>
                      ))}
                    </div>
                  </div>

                  <div key={step} className="min-h-[300px] space-y-9" style={{ animation: 'none' }}>
                    {step === 0 && (
                      <>
                        <Field label="Nome" error={errors.nome}>
                          <input className="field" value={d.nome} onChange={(e) => set('nome', e.target.value)} autoComplete="name" aria-invalid={!!errors.nome} />
                        </Field>
                        <Field label="WhatsApp" error={errors.whatsapp}>
                          <input className="field" value={d.whatsapp} onChange={(e) => set('whatsapp', formatPhone(e.target.value))} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" aria-invalid={!!errors.whatsapp} />
                        </Field>
                        <Field label="Cidade" error={errors.cidade}>
                          <input className="field" value={d.cidade} onChange={(e) => set('cidade', e.target.value)} autoComplete="address-level2" aria-invalid={!!errors.cidade} />
                        </Field>
                      </>
                    )}
                    {step === 1 && (
                      <>
                        <fieldset>
                          <legend className="label mb-4">Tipo de projeto</legend>
                          <div className="flex flex-wrap gap-2">
                            {projectTypes.map((t) => (
                              <Chip key={t} active={d.tipo === t} onClick={() => set('tipo', t)}>{t}</Chip>
                            ))}
                          </div>
                          {errors.tipo && <span className="mt-3 block text-xs text-[#9a6b3a]" role="alert">{errors.tipo}</span>}
                        </fieldset>
                        <fieldset>
                          <legend className="label mb-4">Ambiente desejado</legend>
                          <div className="flex flex-wrap gap-2">
                            {rooms.map((r) => (
                              <Chip key={r} active={d.ambientes.includes(r)} onClick={() => toggleRoom(r)}>{r}</Chip>
                            ))}
                          </div>
                          {errors.ambientes && <span className="mt-3 block text-xs text-[#9a6b3a]" role="alert">{errors.ambientes}</span>}
                        </fieldset>
                      </>
                    )}
                    {step === 2 && (
                      <>
                        <Field label="Material de interesse">
                          <select className="field" value={d.material} onChange={(e) => set('material', e.target.value)}>
                            <option value="">Ainda não sei — gostaria de sugestões</option>
                            {stones.map((s) => <option key={s.slug}>{s.name}</option>)}
                            <option>Outro material</option>
                          </select>
                        </Field>
                        <fieldset>
                          <legend className="label mb-4">Estágio atual do projeto</legend>
                          <div className="flex flex-wrap gap-2">
                            {stages.map((s) => (
                              <Chip key={s} active={d.estagio === s} onClick={() => set('estagio', s)}>{s}</Chip>
                            ))}
                          </div>
                          {errors.estagio && <span className="mt-3 block text-xs text-[#9a6b3a]" role="alert">{errors.estagio}</span>}
                        </fieldset>
                        <Field label="Investimento estimado (opcional)">
                          <select className="field" value={d.investimento} onChange={(e) => set('investimento', e.target.value)}>
                            <option value="">Selecione</option>
                            {budgets.map((b) => <option key={b}>{b}</option>)}
                          </select>
                        </Field>
                      </>
                    )}
                    {step === 3 && (
                      <>
                        <Field label="Informações complementares">
                          <textarea
                            className="field min-h-[140px] resize-y"
                            value={d.info}
                            onChange={(e) => set('info', e.target.value)}
                            placeholder="Medidas aproximadas, referências, prazos ou qualquer detalhe que ajude nossa equipe."
                          />
                        </Field>
                        <Consent checked={consent} onChange={setConsent} error={errors.consent} />
                      </>
                    )}
                  </div>

                  <div className="mt-12 flex items-center justify-between gap-6 border-t border-onyx/10 pt-8">
                    <button type="button" onClick={back} className={`link-quiet text-onyx/60 hover:text-onyx ${step === 0 ? 'invisible' : ''}`}>
                      <ArrowLeft /> Voltar
                    </button>
                    {step < steps.length - 1 ? (
                      <button type="button" onClick={next} className="btn-line on-light">
                        Continuar <ArrowRight />
                      </button>
                    ) : (
                      <button type="submit" disabled={sending} className="btn-line on-light disabled:opacity-50">
                        {sending ? 'Enviando…' : 'Solicitar atendimento'} <ArrowRight />
                      </button>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
