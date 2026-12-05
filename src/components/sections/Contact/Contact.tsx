import { useState } from 'react'
import { Check, Copy, Mail, Phone, Send } from 'lucide-react'
import { profile } from '../../../portfolio'
import { Section } from '../../layout/Section/Section'
import './Contact.less'

export function Contact() {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null)
  const [message, setMessage] = useState('')

  async function copyContact(kind: 'email' | 'phone') {
    setMessage('')
    setCopied(null)
    try {
      await navigator.clipboard.writeText(profile[kind])
      setCopied(kind)
      setMessage(kind === 'email' ? 'Адрес скопирован' : 'Номер скопирован')
    } catch {
      setMessage('Выделите контакт, чтобы скопировать его вручную')
    }
  }

  return (
    <Section id="contact" title="Контакты" intro="Напишите мне по почте или в Telegram.">
      <div className="contact-details">
        <div className="contact-row">
          <Mail aria-hidden="true" />
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="icon-button" aria-label="Скопировать адрес почты" title="Скопировать адрес почты" onClick={() => void copyContact('email')}>
            {copied === 'email' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </button>
        </div>
        <div className="contact-row">
          <Phone aria-hidden="true" />
          <a href={profile.phoneLink}>{profile.phone}</a>
          <button type="button" className="icon-button" aria-label="Скопировать номер телефона" title="Скопировать номер телефона" onClick={() => void copyContact('phone')}>
            {copied === 'phone' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
          </button>
        </div>
        <p className="copy-status" role="status">{message}</p>
      </div>
      <a className="contact-telegram" href={profile.telegram} target="_blank" rel="noreferrer"><Send size={20} aria-hidden="true" />Telegram</a>
    </Section>
  )
}
