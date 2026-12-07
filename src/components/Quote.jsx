import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Building2, ChevronDown, CircleAlert, CircleCheck, House, LoaderCircle, Phone, Send } from 'lucide-react'
import { WhatsAppIcon } from './Icons.jsx'
import { solutionOptions } from '../content/siteContent.js'
import { siteConfig, whatsappLink, phoneLink } from '../config/siteConfig.js'

/**
 * Free quotation form, submitted to Netlify Forms via AJAX.
 * The matching static form definition lives in public/__forms.html — if you
 * add, rename or remove a field here, update that file too.
 */
const FORM_NAME = 'quote-request'

const empty = { name: '', phone: '', email: '', propertyType: '', solution: '', message: '' }

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  const digits = v.phone.replace(/[\s\-()]/g, '')
  if (!digits) e.phone = 'Please enter your phone number.'
  else if (!/^\+?\d{9,15}$/.test(digits)) e.phone = 'Please enter a valid phone number, e.g. 0712 345 678.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.propertyType) e.propertyType = 'Please choose a property type.'
  if (!v.solution) e.solution = 'Please choose the solar solution you need.'
  if (v.message.length > 2000) e.message = 'Please keep your message under 2,000 characters.'
  return e
}

const fieldOrder = ['name', 'phone', 'email', 'propertyType', 'solution', 'message']

export default function Quote({ preselected }) {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [submittedName, setSubmittedName] = useState('')
  const formRef = useRef(null)
  const successRef = useRef(null)

  useEffect(() => {
    if (preselected?.title) {
      setValues((v) => ({ ...v, solution: preselected.title }))
      setErrors((e) => ({ ...e, solution: undefined }))
      setStatus((s) => (s === 'success' ? 'idle' : s))
    }
  }, [preselected])

  useEffect(() => {
    if (status === 'success') successRef.current?.focus()
  }, [status])

  const update = (field) => (e) => {
    const next = { ...values, [field]: e.target.value }
    setValues(next)
    if (touched[field] || errors[field]) setErrors((prev) => ({ ...prev, [field]: validate(next)[field] }))
  }
  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validate(values)[field] }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)
    setTouched(Object.fromEntries(fieldOrder.map((f) => [f, true])))
    const firstInvalid = fieldOrder.find((f) => found[f])
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    setStatus('submitting')
    try {
      const body = new URLSearchParams(new FormData(e.target)).toString()
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      if (!res.ok) throw new Error(`Status ${res.status}`)
      setSubmittedName(values.name.trim().split(' ')[0])
      setStatus('success')
      setValues(empty)
      setTouched({})
    } catch {
      setStatus('error')
    }
  }

  const describedBy = (f) => (errors[f] ? `${f}-error` : undefined)
  const inputCls = (f) =>
    `mt-2 block w-full rounded-xl border bg-white px-4 py-3.5 text-[15px] text-navy placeholder:text-slate-400 transition focus:outline-none focus:ring-4 ${
      errors[f]
        ? 'border-red-400 focus:border-red-500 focus:ring-red-100'
        : 'border-slate-200 hover:border-slate-300 focus:border-gold focus:ring-gold/20'
    }`

  return (
    <section id="quote" aria-labelledby="quote-title" className="relative overflow-hidden bg-navy-deep py-24 sm:py-32">
      <div aria-hidden="true" className="absolute -top-40 -right-40 size-[520px] rounded-full bg-gold/10 blur-3xl" />
      <div className="container-page relative grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5 lg:pt-6">
          <p className="eyebrow reveal [--eyebrow-color:var(--color-gold)]">Free Quotation</p>
          <h2 id="quote-title" className="reveal mt-4 text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl">
            Ready to Switch to Solar?
          </h2>
          <p className="reveal mt-6 text-lg leading-relaxed text-white/70">
            Get in touch with our team to discuss your solar installation requirements and receive a tailored
            quotation.
          </p>

          <ul className="reveal mt-10 space-y-4">
            {[
              'Free, no-obligation quotation',
              'A system recommended for your actual energy use',
              'Clear, itemised pricing — no surprises',
            ].map((t) => (
              <li key={t} className="flex items-center gap-3 text-white/85">
                <CircleCheck className="size-5 shrink-0 text-gold" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>

          <div className="reveal mt-12 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
            <p className="text-sm font-semibold text-white">Prefer to talk to someone now?</p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 px-5">
                <WhatsAppIcon className="size-5" /> WhatsApp Us
              </a>
              <a href={phoneLink} className="btn-ghost-light flex-1 px-5">
                <Phone className="size-4" aria-hidden="true" /> {siteConfig.phone.display}
              </a>
            </div>
          </div>
        </div>

        <div className="reveal lg:col-span-7">
          <div className="rounded-[28px] bg-white p-6 shadow-2xl shadow-black/30 sm:p-10">
            {status === 'success' ? (
              <div ref={successRef} tabIndex={-1} role="status" className="py-10 text-center focus:outline-none sm:py-16">
                <span className="mx-auto grid size-20 place-items-center rounded-full bg-gold-soft">
                  <CircleCheck className="size-10 text-gold-deep" aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-2xl font-extrabold sm:text-3xl">
                  Thank you{submittedName ? `, ${submittedName}` : ''}. Your request has been received.
                </h3>
                <p className="mx-auto mt-4 max-w-md leading-relaxed text-slate-600">
                  A member of the {siteConfig.companyName} team will review your details and contact you shortly to
                  discuss your solar requirements and arrange your tailored quotation.
                </p>
                <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                  <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
                    <WhatsAppIcon className="size-5" /> Continue on WhatsApp
                  </a>
                  <button type="button" onClick={() => setStatus('idle')} className="btn border border-slate-200 text-navy hover:bg-slate-50">
                    Send another request
                  </button>
                </div>
              </div>
            ) : (
              <form
                ref={formRef}
                name={FORM_NAME}
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                noValidate
                onSubmit={handleSubmit}
                aria-describedby="quote-form-note"
              >
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <input type="hidden" name="subject" value={`New solar quote request — ${siteConfig.companyName}`} />
                <p className="hidden">
                  <label>
                    Don&rsquo;t fill this out: <input name="bot-field" tabIndex={-1} autoComplete="off" />
                  </label>
                </p>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-extrabold">Request your free quote</h3>
                    <p id="quote-form-note" className="mt-1.5 text-sm text-slate-500">
                      Fields marked <span className="text-red-500">*</span> are required.
                    </p>
                  </div>
                </div>

                {status === 'error' && (
                  <div role="alert" className="mt-6 flex gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
                    <CircleAlert className="size-5 shrink-0" aria-hidden="true" />
                    <p>
                      Sorry, your request couldn&rsquo;t be sent just now. Please try again, or{' '}
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-bold underline">
                        message us on WhatsApp
                      </a>
                      .
                    </p>
                  </div>
                )}

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full Name" error={errors.name} className="sm:col-span-2">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={values.name}
                      onChange={update('name')}
                      onBlur={blur('name')}
                      aria-invalid={!!errors.name}
                      aria-describedby={describedBy('name')}
                      aria-required="true"
                      className={inputCls('name')}
                    />
                  </Field>
                  <Field id="phone" label="Phone Number" error={errors.phone}>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="e.g. 0712 345 678"
                      value={values.phone}
                      onChange={update('phone')}
                      onBlur={blur('phone')}
                      aria-invalid={!!errors.phone}
                      aria-describedby={describedBy('phone')}
                      aria-required="true"
                      className={inputCls('phone')}
                    />
                  </Field>
                  <Field id="email" label="Email Address" error={errors.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={update('email')}
                      onBlur={blur('email')}
                      aria-invalid={!!errors.email}
                      aria-describedby={describedBy('email')}
                      aria-required="true"
                      className={inputCls('email')}
                    />
                  </Field>

                  <fieldset
                    className="sm:col-span-2"
                    aria-describedby={describedBy('propertyType')}
                  >
                    <legend className="text-sm font-semibold text-navy">
                      Property Type <span className="text-red-500">*</span>
                    </legend>
                    <div className="mt-2 grid grid-cols-2 gap-3">
                      {[
                        { value: 'Residential', icon: House, hint: 'Home or residence' },
                        { value: 'Commercial', icon: Building2, hint: 'Business or institution' },
                      ].map(({ value, icon: Icon, hint }) => {
                        const checked = values.propertyType === value
                        return (
                          <label
                            key={value}
                            className={`flex min-w-0 cursor-pointer flex-col items-start gap-3 rounded-xl border p-3.5 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-gold/30 sm:flex-row sm:items-center sm:p-4 ${
                              checked
                                ? 'border-navy bg-navy text-white'
                                : errors.propertyType
                                  ? 'border-red-400 hover:border-red-500'
                                  : 'border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            <input
                              type="radio"
                              name="propertyType"
                              value={value}
                              checked={checked}
                              onChange={(e) => {
                                update('propertyType')(e)
                                setErrors((p) => ({ ...p, propertyType: undefined }))
                              }}
                              className="sr-only"
                            />
                            <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${checked ? 'bg-gold text-navy' : 'bg-slate-100 text-navy'}`}>
                              <Icon className="size-5" aria-hidden="true" />
                            </span>
                            <span className="min-w-0 leading-tight">
                              <span className={`block text-[15px] font-bold break-words sm:text-base ${checked ? 'text-white' : 'text-navy'}`}>{value}</span>
                              <span className={`mt-0.5 block text-xs break-words ${checked ? 'text-white/70' : 'text-slate-500'}`}>{hint}</span>
                            </span>
                          </label>
                        )
                      })}
                    </div>
                    {errors.propertyType && <ErrorText id="propertyType-error">{errors.propertyType}</ErrorText>}
                  </fieldset>

                  <Field id="solution" label="Solar Solution Required" error={errors.solution} className="sm:col-span-2">
                    <div className="relative">
                    <select
                      id="solution"
                      name="solution"
                      value={values.solution}
                      onChange={update('solution')}
                      onBlur={blur('solution')}
                      aria-invalid={!!errors.solution}
                      aria-describedby={describedBy('solution')}
                      aria-required="true"
                      className={`${inputCls('solution').replace('text-navy', values.solution ? 'text-navy' : 'text-slate-400')} appearance-none pr-12`}
                    >
                      <option value="" disabled>
                        Select a solution
                      </option>
                      {solutionOptions.map((o) => (
                        <option key={o} value={o} className="text-navy">
                          {o}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute top-1/2 right-4 mt-1 size-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
                    </div>
                  </Field>

                  <Field id="message" label="Message" optional error={errors.message} className="sm:col-span-2">
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      placeholder="Tell us about your property, your average monthly electricity bill, or any questions you have."
                      value={values.message}
                      onChange={update('message')}
                      onBlur={blur('message')}
                      aria-invalid={!!errors.message}
                      aria-describedby={describedBy('message')}
                      className={`${inputCls('message')} resize-y`}
                    />
                  </Field>
                </div>

                <button type="submit" disabled={status === 'submitting'} className="btn-primary mt-8 w-full py-4 text-[15px] disabled:cursor-wait disabled:opacity-80">
                  {status === 'submitting' ? (
                    <>
                      <LoaderCircle className="size-5 animate-spin" aria-hidden="true" /> Sending your request…
                    </>
                  ) : (
                    <>
                      Request My Free Quote <Send className="size-4" aria-hidden="true" />
                    </>
                  )}
                </button>
                <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500">
                  Your details are only used to respond to your enquiry.
                  <a href="/#contact" className="inline-flex items-center gap-0.5 font-semibold text-navy hover:underline">
                    Contact details <ArrowRight className="size-3" aria-hidden="true" />
                  </a>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, error, optional, className = '', children }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-sm font-semibold text-navy">
        {label} {optional ? <span className="font-normal text-slate-400">(optional)</span> : <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <ErrorText id={`${id}-error`}>{error}</ErrorText>}
    </div>
  )
}

function ErrorText({ id, children }) {
  return (
    <p id={id} className="mt-2 flex items-center gap-1.5 text-sm font-medium text-red-600">
      <CircleAlert className="size-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  )
}
