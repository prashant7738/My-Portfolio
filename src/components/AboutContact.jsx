import { useState } from 'react';
import { Mail, MapPin, Send, Github, Linkedin } from 'lucide-react';
import emailjs from '@emailjs/browser';

const inputClass =
  'w-full bg-ink border border-line rounded-xl px-4 py-3 text-slate-100 focus:outline-none focus:border-neon focus:ring-1 focus:ring-neon transition-all';

const AboutContact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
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
      );
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus('error');
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(''), 5000);
    }
  };

  const set = (key) => (e) => setFormData({ ...formData, [key]: e.target.value });

  return (
    <section className="max-w-6xl mx-auto px-6 py-16 min-h-screen">
      <div className="grid lg:grid-cols-2 gap-14">
        <div>
          <p className="font-mono text-neon text-sm mb-2">// about</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">About me</h1>
          <div className="space-y-4 text-slate-400 leading-relaxed">
            <p>
              I'm a <span className="text-white font-semibold">Computer Engineering</span> student from Nepal who builds{' '}
              <span className="text-white font-semibold">production-minded Gen AI systems</span>. I build RAG pipelines, debug retrieval failures and design
              agentic workflows that work end to end.
            </p>
            <p>
              My full-stack background means I connect AI to real databases, backends and users, with live deployments rather than only notebooks.
            </p>
            <p>
              I've worked on my own and in a faculty-supervised team of four, using git-based workflows and reviewing AI-generated code before it ships.
            </p>
          </div>

          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3"><MapPin size={18} className="text-neon" /> Lalitpur, Nepal · open to remote</p>
            <a href="mailto:prashantkafle7738@gmail.com" className="flex items-center gap-3 hover:text-neon"><Mail size={18} className="text-neon" /> prashantkafle7738@gmail.com</a>
            <a href="https://github.com/prashant7738" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-neon"><Github size={18} className="text-neon" /> github.com/prashant7738</a>
            <a href="https://www.linkedin.com/in/prashantkafle33" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-neon"><Linkedin size={18} className="text-neon" /> linkedin.com/in/prashantkafle33</a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-1 rounded-3xl grad-bg opacity-20 blur-xl" />
          <div className="relative glass rounded-3xl p-8">
            <h2 className="font-display text-2xl font-bold text-white mb-1">Let's work together</h2>
            <p className="text-slate-400 text-sm mb-6">Hiring or have a project in mind? Send me a message.</p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input className={inputClass} type="text" required placeholder="Your name" value={formData.name} onChange={set('name')} />
              <input className={inputClass} type="email" required placeholder="you@company.com" value={formData.email} onChange={set('email')} />
              <textarea className={inputClass} rows="5" required placeholder="Tell me about the role or project..." value={formData.message} onChange={set('message')} />
              <button type="submit" disabled={loading} className="w-full grad-bg text-ink font-bold py-3 rounded-xl inline-flex items-center justify-center gap-2 disabled:opacity-60">
                {loading ? 'Sending...' : <>Send message <Send size={16} /></>}
              </button>
              {status === 'success' && <p className="text-emerald-400 text-sm">Message sent. I'll get back to you soon.</p>}
              {status === 'error' && <p className="text-rose-400 text-sm">Couldn't send. Please email me directly.</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutContact;
