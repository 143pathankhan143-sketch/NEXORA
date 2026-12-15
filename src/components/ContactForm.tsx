import { useState, type FormEvent } from 'react'

type Errors = { name?: string; email?: string; message?: string }

const FIELD =
  'w-full rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-ink placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-cyan/70'
const LABEL = 'block mb-2 text-sm text-muted'

export function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', type: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  function validate(): Errors {
    const e: Errors = {}
    if (!values.name.trim()) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) e.email = 'Enter a valid email address.'
    if (values.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
    return e
  }

  function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) {
      setSent(false)
      const firstInvalid = e.name ? 'name' : e.email ? 'email' : 'message'
      document.getElementById(firstInvalid)?.focus()
      return
    }
    // No backend configured yet (C-07 provider pending owner approval).
    // This is a demo: nothing is actually transmitted.
    setSent(true)
  }

  return (
    <form noValidate onSubmit={onSubmit} className="space-y-5" aria-describedby="form-note">
      <div>
        <label htmlFor="name" className={LABEL}>
          Name
        </label>
        <input
          id="name"
          name="name"
          autoComplete="name"
          required
          className={FIELD}
          value={values.name}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-err' : undefined}
          onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
        />
        {errors.name && (
          <p id="name-err" className="mt-1 text-sm text-orange">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={LABEL}>
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          className={FIELD}
          value={values.email}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'email-err' : undefined}
          onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
        />
        {errors.email && (
          <p id="email-err" className="mt-1 text-sm text-orange" aria-live="polite">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="type" className={LABEL}>
          Project type <span className="text-subtle">(optional)</span>
        </label>
        <input
          id="type"
          name="type"
          className={FIELD}
          value={values.type}
          onChange={(e) => setValues((v) => ({ ...v, type: e.target.value }))}
        />
      </div>

      <div>
        <label htmlFor="message" className={LABEL}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className={FIELD}
          value={values.message}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-err' : undefined}
          onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
        />
        {errors.message && (
          <p id="message-err" className="mt-1 text-sm text-orange">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="rounded-full bg-cyan px-6 py-3 font-semibold text-bg"
      >
        Send message
      </button>

      <p id="form-note" className="text-xs text-subtle">
        Demo form — not connected to a backend yet. No message is sent. (C-07 provider
        pending owner approval.)
      </p>

      {sent && (
        <p role="status" className="text-sm text-cyan">
          Thanks! This is a concept form, so nothing was actually sent. We’ll connect a real
          endpoint soon.
        </p>
      )}
    </form>
  )
}
