import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from 'react-icons/fa6'
import { GitHubCalendar } from 'react-github-calendar'
import { motion } from 'framer-motion'

const githubUsername = 'zhakazx'

const socials = [
  { label: 'GitHub', href: 'https://github.com/zhakazx', icon: FaGithub },
  { label: 'Twitter', href: 'https://twitter.com/zhakazx', icon: FaXTwitter },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/zhakazx',
    icon: FaLinkedinIn,
  },
  {
    label: 'Instagram',
    href: 'https://instagram.com/zhakazx',
    icon: FaInstagram,
  },
]

export default function GitHubSection() {
  return (
    <section id="github">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <h2 className="text-base text-foreground/80 mb-3">
          Here are my <strong className="font-bold">socials</strong>
        </h2>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-muted px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-neutral-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Icon className="size-4" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>

        <div className="overflow-x-auto pb-2">
          <div className="min-w-[790px]">
            <GitHubCalendar
              username={githubUsername}
              year={new Date().getFullYear()}
              colorScheme="dark"
              blockSize={12}
              blockMargin={3}
              fontSize={12}
              theme={{
                light: [
                  'rgba(244, 236, 223, 0.08)',
                  '#2f2258',
                  '#5b4b99',
                  '#a98a4f',
                  '#e1cea9',
                ],
                dark: [
                  'rgba(244, 236, 223, 0.08)',
                  '#2f2258',
                  '#5b4b99',
                  '#a98a4f',
                  '#e1cea9',
                ],
              }}
              style={{
                color: '#c9bddc',
              }}
              labels={{
                months: [
                  'Jan',
                  'Feb',
                  'Mar',
                  'Apr',
                  'May',
                  'Jun',
                  'Jul',
                  'Aug',
                  'Sep',
                  'Oct',
                  'Nov',
                  'Dec',
                ],
                weekdays: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
                totalCount: '{{count}} contributions in {{year}}',
                legend: {
                  less: 'Less',
                  more: 'More',
                },
              }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  )
}
