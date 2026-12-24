import { useState } from 'react'
import { Github, Linkedin, Mail, MapPin, Send } from 'lucide-react'
import emailjs from '@emailjs/browser'
import { Reveal } from './ui'

const fields = [
  ['name', 'Your name', 'text'],
  ['email', 'you@company.com', 'email'],
]
export default function AboutContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setStatus('')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          user_name: formData.name,
          user_email: formData.email,
          user_message: formData.message,
          to_email: 'prashantkafle7738@gmail.com',
        },
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
      )
      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('Error sending email:', error)
      setStatus('error')
    } finally {
      setLoading(false)
      setTimeout(() => setStatus(''), 5000)
    }
  }
  return (
    <section className="section-wrap min-h-screen pb-20 pt-36">
      <div className="grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">// about</p>
          <h1 className="mt-4 font-display text-5xl tracking-[-.05em] text-white md:text-7xl">
            Build with intent.
          </h1>
          <div className="mt-8 space-y-5 leading-8 text-slate-400">
            <p>
              I'm a <strong className="text-white">Computer Engineering</strong> student from Nepal who builds{' '}
              <strong className="text-white">production-minded Gen AI systems</strong>. I build RAG pipelines,
              debug retrieval failures and design agentic workflows that work end to end.
            </p>
            <p>
              My full-stack background means I connect AI to real databases, backends and users, with live
              deployments rather than only notebooks.
            </p>
            <p>
              I've worked on my own and in a faculty-supervised team of four, using git-based workflows and
              reviewing AI-generated code before it ships.
            </p>
          </div>
          <div className="mt-10 grid gap-4 text-sm text-slate-400">
            <p className="flex items-center gap-3">
              <MapPin size={16} className="text-neon" /> Lalitpur, Nepal · open to remote
            </p>
            <a href="mailto:prashantkafle7738@gmail.com" className="flex items-center gap-3 hover:text-neon">
              <Mail size={16} className="text-neon" /> prashantkafle7738@gmail.com
            </a>
            <a
              href="https://github.com/prashant7738"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-neon"
            >
              <Github size={16} className="text-neon" /> github.com/prashant7738
            </a>
            <a
              href="https://www.linkedin.com/in/prashantkafle33"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 hover:text-neon"
            >
              <Linkedin size={16} className="text-neon" /> linkedin.com/in/prashantkafle33
            </a>
          </div>
        </Reveal>
        <Reveal delay=".1">
          <div className="gradient-border rounded-3xl">
            <div className="rounded-3xl bg-panel p-7 md:p-9">
              <p className="eyebrow">Get in touch</p>
              <h2 className="mt-4 font-display text-3xl tracking-tight text-white">Let's work together.</h2>
              <p className="mt-3 text-sm text-slate-500">
                Hiring or have a project in mind? Send me a message.
              </p>
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                {fields.map(([key, placeholder, type]) => (
                  <label key={key} className="relative block">
                    <input
                      required
                      type={type}
                      value={formData[key]}
                      onChange={(event) => setFormData({ ...formData, [key]: event.target.value })}
                      placeholder=" "
                      className="peer w-full rounded-xl border border-line bg-ink px-4 pb-3 pt-5 text-sm text-white outline-none transition-colors focus:border-neon"
                    />
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 bg-ink px-1 text-sm text-slate-500 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-neon peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs">
                      {placeholder}
                    </span>
                  </label>
                ))}
                <label className="relative block">
                  <textarea
                    required
                    rows="5"
                    value={formData.message}
                    onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                    placeholder=" "
                    className="peer w-full resize-none rounded-xl border border-line bg-ink px-4 pb-3 pt-5 text-sm text-white outline-none transition-colors focus:border-neon"
                  />
                  <span className="pointer-events-none absolute left-4 top-6 bg-ink px-1 text-sm text-slate-500 transition-all peer-focus:top-0 peer-focus:text-xs peer-focus:text-neon peer-not-placeholder-shown:top-0 peer-not-placeholder-shown:text-xs">
                    Tell me about the role or project...
                  </span>
                </label>
                <button
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-bold text-ink disabled:opacity-60"
                >
                  {loading ? (
                    'Sending...'
                  ) : (
                    <>
                      Send message <Send size={15} />
                    </>
                  )}
                </button>
                {status === 'success' && (
                  <p role="status" className="text-sm text-emerald-400">
                    Message sent. I'll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p role="status" className="text-sm text-rose-400">
                    Couldn't send. Please email me directly.
                  </p>
                )}
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
