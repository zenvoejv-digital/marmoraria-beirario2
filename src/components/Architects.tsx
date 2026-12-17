import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../lib/asset'
import { formatPhone, onlyDigits, submitLead } from '../lib/leads'
import { FormSuccess } from './FormSuccess'
import { ArrowRight } from './Icons'
import { Title, useReveal } from './Reveal'

const specialties = ['Arquitetura', 'Design de interiores', 'Engenharia', 'Construtora', 'Incorporadora', 'Paisagismo', 'Outra']
const projectTypes = ['Residencial', 'Comercial', 'Corporativo', 'Hotelaria e gastronomia', 'Empreendimento imobiliário', 'Outro']

export function Architects() {
  const root = useRef<HTMLElement>(null)
  useReveal(root)
  const [data, setData] = useState({ nome: '', empresa: '', especialidade: '', tipo: '', telefone: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState<{ whatsapp: string; delivered: boolean } | null>(null)
  const [consent, setConsent] = useState(false)

  const set = (k: keyof typeof data) => (e: { target: { value: string } }) =>
    setData((d) => ({ ...d, [k]: k === 'telefone' ? formatPhone(e.target.value) : e.target.value }))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    const err: Record<string, string> = {}
    if (data.nome.trim().length < 2) err.nome = 'Informe seu nome.'
    if (!data.especialidade) err.especialidade = 'Selecione sua especialidade.'
    if (onlyDigits(data.telefone).length < 10) err.telefone = 'Informe um telefone com DDD.'
    if (!consent) err.consent = 'É necessário concordar com a política de privacidade.'
    setErrors(err)
    if (Object.keys(err).length) return
    setSending(true)
    const res = await submitLead('Arquitetos e profissionais', {
      Nome: data.nome,
      Empresa: data.empresa,
      Especialidade: data.especialidade,
      'Tipo de projeto': data.tipo,
      Telefone: data.telefone,
    })
    setSending(false)
    setDone(res)
  }

  return (
    <section ref={root} id="arquitetos" className="relative overflow-hidden bg-graphite text-ivory" aria-labelledby="arquitetos-titulo">
      <div className="mx-auto max-w-[1680px] px-6 py-28 md:px-10 md:py-40 xl:px-14">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="eyebrow mb-8 flex items-center gap-4 text-champagne" data-reveal="fade">
              <span className="h-px w-10 bg-champagne" /> Para arquitetos e profissionais
            </p>
            <div id="arquitetos-titulo">
              <Title text="Grandes projetos começam com escolhas extraordinárias." className="text-[2.6rem] sm:text-6xl xl:text-[4.8rem]" italic={['extraordinárias.']} />
            </div>
            <p className="mt-10 max-w-md text-[1.02rem] leading-relaxed text-ivory/60" data-reveal="fade">
              Uma experiência pensada para profissionais que valorizam a autenticidade dos materiais e buscam soluções
              alinhadas à identidade de cada projeto.
            </p>
            <div className="relative mt-14 aspect-[4/3] overflow-hidden" data-reveal="fade">
              <img data-zoom src={asset('images/editorial/arquitetos.webp')} alt="Amostras de pedras sobre planta arquitetônica" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:pt-28">
            {done ? (
              <FormSuccess {...done} onReset={() => { setDone(null); setData({ nome: '', empresa: '', especialidade: '', tipo: '', telefone: '' }); setConsent(false) }} />
            ) : (
              <form onSubmit={submit} noValidate className="space-y-8" aria-label="Formulário para profissionais">
                <h3 className="display text-4xl" data-reveal="fade">Converse com nossa equipe</h3>
                <Field label="Nome" error={errors.nome}>
                  <input className="field" value={data.nome} onChange={set('nome')} autoComplete="name" required aria-invalid={!!errors.nome} />
                </Field>
                <Field label="Empresa ou escritório">
                  <input className="field" value={data.empresa} onChange={set('empresa')} autoComplete="organization" />
                </Field>
                <div className="grid gap-8 sm:grid-cols-2">
                  <Field label="Especialidade" error={errors.especialidade}>
                    <select className="field" value={data.especialidade} onChange={set('especialidade')} required aria-invalid={!!errors.especialidade}>
                      <option value="">Selecione</option>
                      {specialties.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </Field>
                  <Field label="Tipo de projeto">
                    <select className="field" value={data.tipo} onChange={set('tipo')}>
                      <option value="">Selecione</option>
                      {projectTypes.map((s) => <option key={s}>{s}</option>)}
                    </select>
                  </Field>
                </div>
                <Field label="Telefone / WhatsApp" error={errors.telefone}>
                  <input className="field" value={data.telefone} onChange={set('telefone')} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" required aria-invalid={!!errors.telefone} />
                </Field>
                <Consent checked={consent} onChange={setConsent} error={errors.consent} />
                <button type="submit" disabled={sending} className="btn-line disabled:opacity-50">
                  {sending ? 'Enviando…' : 'Converse com nossa equipe'} <ArrowRight />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
      {error && <span className="mt-2 block text-xs text-[#d4a373]" role="alert">{error}</span>}
    </label>
  )
}

export function Consent({ checked, onChange, error }: { checked: boolean; onChange: (v: boolean) => void; error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed opacity-70">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-3.5 w-3.5 accent-[#A58B60]" />
        <span>
          Concordo com o uso dos meus dados para retorno do atendimento, conforme a{' '}
          <Link to="/privacidade" className="underline decoration-champagne underline-offset-4">política de privacidade</Link>.
        </span>
      </label>
      {error && <span className="mt-2 block text-xs text-[#d4a373]" role="alert">{error}</span>}
    </div>
  )
}
