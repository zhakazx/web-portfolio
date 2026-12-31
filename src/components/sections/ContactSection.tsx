import { useState } from 'react'
import { ArrowUpRight, Calendar, Mail } from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import type { ComponentType, FormEvent } from 'react'
import { SectionTitle } from '@/components/Lettering'

interface ContactMethod {
  label: string
  description: string
  href: string
  icon: ComponentType<{ className?: string }>
}

const contactMethods: Array<ContactMethod> = [
  {
    label: 'Schedule a Free Call',
    description: '30-minute strategy session',
    href: 'mailto:zhakazx@gmail.com?subject=Schedule%20a%20free%20call',
    icon: Calendar,
  },
  {
    label: 'zhakazx@gmail.com',
    description: 'Quick inquiries & questions',
    href: 'mailto:zhakazx@gmail.com',
    icon: Mail,
  },
  {
    label: 'Connect on X',
    description: 'Follow for updates & insights',
    href: 'https://twitter.com/zhakazx',
    icon: FaXTwitter,
  },
]

const fieldClass =
  'mt-1 block w-full border-b-2 border-foreground bg-transparent py-2 focus:outline-none focus:shadow-[0_2px_0_var(--ink)]'

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Project inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    )
    window.location.href = `mailto:zhakazx@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-5">
      <label className="block">
        <span className="font-medium">Full name</span>
        <input
          type="text"
          name="name"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
          className={fieldClass}
        />
      </label>
      <label className="block">
        <span className="font-medium">Email address</span>
        <input
          type="email"
          name="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          className={fieldClass}
        />
      </label>
      <label className="block">
        <span className="font-medium">Your message</span>
        <textarea
          name="message"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={5}
          required
          className={`${fieldClass} resize-none`}
        />
      </label>
      <button type="submit" className="btn btn-primary">
        Send message
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </button>
    </form>
  )
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-20"
    >
      <div>
        <SectionTitle>Contact</SectionTitle>
        <p className="mt-10 text-3xl font-medium tracking-tight">
          Let’s work together
        </p>
        <p className="mt-3 max-w-[45ch]">
          Choose your preferred method to connect and let's discuss your
          project.
        </p>

        <ul className="mt-8 divide-y divide-border border-y">
          {contactMethods.map(({ icon: Icon, ...method }) => {
            const isExternal = method.href.startsWith('http')

            return (
              <li key={method.label}>
                <a
                  href={method.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className="group flex items-center gap-4 py-4"
                >
                  <Icon className="size-5 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 leading-snug">
                    <span className="block font-medium underline-offset-4 group-hover:underline">
                      {method.label}
                    </span>
                    <span className="text-base text-muted-foreground">
                      {method.description}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="size-5 shrink-0 text-muted-foreground"
                    aria-hidden="true"
                  />
                </a>
              </li>
            )
          })}
        </ul>

        <p className="mt-6 text-muted-foreground">
          Replies within 24 hours. Open to remote, freelance & full-time.
        </p>
      </div>

      <div className="noir self-start rounded-[2rem] p-6 sm:p-10">
        <h3 className="text-3xl tracking-tight">Write me a letter</h3>
        <p className="mt-3 max-w-[34ch] text-muted-foreground">
          Fill out the form and I'll get back to you within 24 hours.
        </p>
        <ContactForm />
      </div>
    </section>
  )
}
