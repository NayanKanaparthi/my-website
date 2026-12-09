'use client'

import { useState } from 'react'
import PageHeader from '@/components/work/PageHeader'
import { profile } from '@/lib/portfolio'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')
    setErrorMessage('')

    // Client-side validation
    if (!formData.name.trim()) {
      setStatus('error')
      setErrorMessage('Name is required')
      return
    }

    if (formData.name.trim().length < 2) {
      setStatus('error')
      setErrorMessage('Name must be at least 2 characters long')
      return
    }

    if (!formData.email.trim()) {
      setStatus('error')
      setErrorMessage('Email is required')
      return
    }

    if (!validateEmail(formData.email)) {
      setStatus('error')
      setErrorMessage('Please enter a valid email address')
      return
    }

    if (!formData.message.trim()) {
      setStatus('error')
      setErrorMessage('Message is required')
      return
    }

    if (formData.message.trim().length < 10) {
      setStatus('error')
      setErrorMessage('Message must be at least 10 characters long')
      return
    }

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
        setTimeout(() => setStatus('idle'), 3000)
      } else {
        setStatus('error')
        setErrorMessage(data.error || 'Failed to send message. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setErrorMessage('An error occurred. Please try again.')
    }
  }

  const links = [
    { label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
    { label: 'LinkedIn', handle: 'nayan-kanaparthi', href: profile.links.linkedin },
    { label: 'GitHub', handle: 'NayanKanaparthi', href: profile.links.github },
    { label: 'X', handle: 'NayanKanaparthi', href: profile.links.x },
  ]

  return (
    <div className="mag">
      <div className="wrap page">
        <PageHeader
          title="Say hello"
          section="Contact"
          intro="Questions about AIGIS, Orivra or the research, ideas to compare, or just a hello. I would like to hear it."
        />

        <div className="contact-grid">
          <div className="contact-links">
            <h2 className="sub">Elsewhere</h2>
            <ul className="elsewhere">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                    <span className="n">{l.label}</span>
                    <span className="h">{l.handle}</span>
                  </a>
                </li>
              ))}
              <li>
                <div className="row-static">
                  <span className="n">Based in</span>
                  <span className="h">{profile.location}</span>
                </div>
              </li>
            </ul>
          </div>

          <form onSubmit={handleSubmit} noValidate className="contact-form">
            <h2 className="sub">Send a message</h2>
            <div className="fields">
              <label className="lbl">
                Name
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="field"
                  required
                />
              </label>
              <label className="lbl">
                Email
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="field"
                  required
                />
              </label>
              <label className="lbl">
                Message
                <textarea
                  name="message"
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="field resize-y"
                  required
                />
              </label>
            </div>

            <div className="form-foot">
              <button type="submit" disabled={status === 'sending'} className="btn solid">
                {status === 'sending' ? 'Sending' : 'Send message'}
              </button>
              <p role="status" aria-live="polite" className="msg">
                {status === 'success' && <span>Thanks. Your message is on its way.</span>}
                {status === 'error' && <span className="err">{errorMessage}</span>}
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
