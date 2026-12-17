import { useState } from 'react'
import {
  ArrowUpRight,
  Calendar,
  Clock,
  ExternalLink,
  Mail,
  Shield,
} from 'lucide-react'
import { FaXTwitter } from 'react-icons/fa6'
import type { ComponentType, FormEvent } from 'react'
import {
  AnimatedSection,
  StaggerContainer,
  StaggerItem,
} from '@/components/animations'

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

function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const subject = encodeURIComponent(`Project inquiry from ${name}`)
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    )
    window.location.href = `mailto:zhakazx@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        type="text"
        name="name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Full Name"
        aria-label="Full name"
        required
        className="w-full rounded-lg border border-border bg-neutral-50 px-4 py-3 text-sm text-foreground transition focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/10 placeholder:text-muted-foreground"
      />
      <input
        type="email"
        name="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        placeholder="Email Address"
        aria-label="Email address"
        required
        className="w-full rounded-lg border border-border bg-neutral-50 px-4 py-3 text-sm text-foreground transition focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/10 placeholder:text-muted-foreground"
      />
      <textarea
        name="message"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Your Message"
        aria-label="Message"
        rows={5}
        required
        className="w-full resize-none rounded-lg border border-border bg-neutral-50 px-4 py-3 text-sm text-foreground transition focus:border-foreground/30 focus:outline-none focus:ring-2 focus:ring-foreground/10 placeholder:text-muted-foreground"
      />
      <div className="pt-4">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-muted px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          Send Message
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </form>
  )
}

export default function ContactSection() {
  return (
    <section id="contact" className="py-2">
      <AnimatedSection>
        <h2 className="mb-8 text-xs tracking-wider text-muted-foreground uppercase">
          Let's Work Together
        </h2>
      </AnimatedSection>

      <StaggerContainer
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
        staggerDelay={0.1}
        delayChildren={0.2}
      >
        <StaggerItem className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:p-8">
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Get in Touch
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-foreground/70">
              Choose your preferred method to connect and let's discuss your
              project.
            </p>

            <div className="space-y-3">
              {contactMethods.map((method) => {
                const Icon = method.icon
                const isExternal = method.href.startsWith('http')

                return (
                  <a
                    key={method.label}
                    href={method.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className="group flex items-center gap-4 rounded-xl border border-border px-4 py-3.5 transition-colors hover:bg-muted/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                  >
                    <Icon className="size-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {method.label}
                      </p>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {method.description}
                      </p>
                    </div>
                    <ExternalLink className="size-4 shrink-0 text-muted-foreground" />
                  </a>
                )
              })}
            </div>

            <div className="mt-8 space-y-3 border-t border-border pt-6">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="size-3.5" />
                Replies within 24 hours
              </p>
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Shield className="size-3.5" />
                Open to remote, freelance & full-time
              </p>
            </div>
          </div>
        </StaggerItem>

        <StaggerItem className="h-full">
          <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:p-8">
            <h3 className="mb-2 text-lg font-semibold text-foreground">
              Send a Message
            </h3>
            <p className="mb-6 text-sm leading-relaxed text-foreground/70">
              Prefer to write? Fill out the form and I'll get back to you within
              24 hours.
            </p>

            <ContactForm />
          </div>
        </StaggerItem>
      </StaggerContainer>
    </section>
  )
}
