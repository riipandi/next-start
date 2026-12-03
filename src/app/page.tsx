import { Rocket } from 'lucide-react'
import type { Metadata } from 'next'
import Link from '#/app/link'
import pkg from '../../package.json'

export const metadata: Metadata = {
  title: { absolute: 'Next Start - Start simple, ship quickly' },
}

const features = [
  ['App Router', 'Next.js with React 19 and TypeScript, ready for routes in src/app.'],
  ['Tailwind CSS', 'Tailwind v4 utilities with tailwind-variants for reusable styles.'],
  ['Dark Mode Built-In', 'Dark theme by default, set through data-theme on the html element.'],
  ['Deploy Ready', 'Docker and Cloudflare Workers (OpenNext) configuration out of the box.'],
]

const quickStart = [
  ['Edit', 'src/app/page.tsx', 'to customize the home page.'],
  ['Add routes in', 'src/app', 'and tweak styles in src/styles/global.css.'],
]

const container = 'mx-auto w-full max-w-5xl px-6'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-neutral-900 dark:bg-[#0c0c0c] dark:text-neutral-100">
      <header className="border-b border-black/10 dark:border-white/10">
        <div className={`${container} flex h-16 items-center gap-2 font-semibold`}>
          <Rocket className="size-5 text-[#b5573a] dark:text-[#d9825f]" aria-hidden />
          Next Start
        </div>
      </header>

      <main className={`${container} flex flex-1 flex-col justify-center gap-16 py-24`}>
        <section className="space-y-5">
          <p className="text-xs font-medium tracking-widest text-[#b5573a] uppercase dark:text-[#d9825f]">
            Next.js template
          </p>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Start simple, ship quickly.
          </h1>
          <p className="max-w-xl text-lg text-neutral-600 dark:text-neutral-400">
            This starter keeps things light: the App Router, Tailwind CSS, and the essentials you
            need to build from scratch.
          </p>
          <Link
            href="https://github.com/riipandi/next-start"
            newTab
            className="inline-block rounded-md bg-[#b5573a] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c8643f]"
          >
            Get Source Code
          </Link>
        </section>

        <Section title="What's inside">
          {features.map(([label, text]) => (
            <Row key={label} label={label}>
              {text}
            </Row>
          ))}
        </Section>

        <Section title="Quick start">
          {quickStart.map(([label, code, text]) => (
            <Row key={code} label={label}>
              <code className="rounded bg-black/5 px-1.5 py-0.5 text-sm dark:bg-white/10">
                {code}
              </code>{' '}
              {text}
            </Row>
          ))}
        </Section>
      </main>

      <footer className={`${container} py-8 text-sm text-neutral-500`}>
        © 2026 - v{pkg.version}
      </footer>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <dl className="divide-y divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
        {children}
      </dl>
    </section>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-4 text-sm sm:grid-cols-[1fr_2fr] sm:gap-8">
      <dt className="text-neutral-600 dark:text-neutral-400">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
