"use client"

import { useEffect, useRef, useState } from "react"
import { flushSync } from "react-dom"
import { sections, type Entry, type SectionId } from "./content"
import { Portrait } from "./portrait"

const external = { target: "_blank", rel: "noopener noreferrer" }

function sectionFromHash(): SectionId | null {
  const id = window.location.hash.replace("#all-", "")
  return sections.find((s) => s.id === id && window.location.hash.startsWith("#all-"))?.id ?? null
}

function Arrow({ back = false }: { back?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? "M13.5 8h-11M7 3.5 2.5 8 7 12.5" : "M2.5 8h11M9 3.5 13.5 8 9 12.5"} />
    </svg>
  )
}

function Item({ entry }: { entry: Entry }) {
  return (
    <article>
      <div className="entry-head">
        <h3>{entry.href ? <a href={entry.href} {...external}>{entry.title}</a> : entry.title}</h3>
        <span className="muted">{entry.date}</span>
      </div>
      {entry.details?.map((line) => <p key={line} className="muted">{line}</p>)}
      {entry.text && <p>{entry.text.split("`").map((part, i) => i % 2 ? <code key={i}>{part}</code> : part)}</p>}
      {entry.tech && <p className="muted">{entry.tech}</p>}
      {entry.links && (
        <p className="row">
          {entry.links.map((link) => <a key={link.href} href={link.href} {...external}>{link.label}</a>)}
        </p>
      )}
    </article>
  )
}

export default function Home() {
  const [view, setView] = useState<SectionId | null>(null)
  const [motion, setMotion] = useState("")
  const viewRef = useRef<SectionId | null>(null)
  const sidebar = useRef<HTMLElement>(null)
  const content = useRef<HTMLDivElement>(null)

  // flushSync so scrolling and focus below run against the updated page
  function show(next: SectionId | null) {
    const previous = viewRef.current
    viewRef.current = next
    flushSync(() => {
      setView(next)
      if (Boolean(next) !== Boolean(previous)) setMotion(next ? "enter" : "return")
    })
    return previous
  }

  function scrollToContent() {
    const stacked = getComputedStyle(sidebar.current!).position !== "sticky"
    const top = stacked ? content.current!.getBoundingClientRect().top + window.scrollY - 16 : 0
    window.scrollTo({ top })
  }

  function focus(selector: string) {
    document.querySelector<HTMLElement>(selector)?.focus({ preventScroll: true })
  }

  function saveScroll() {
    window.history.replaceState({ ...window.history.state, y: window.scrollY }, "")
  }

  function go(hash: string, fromHome = false) {
    saveScroll()
    window.history.pushState({ fromHome }, "", hash)
    const next = sectionFromHash()
    show(next)
    if (next) {
      scrollToContent()
      focus(`#${next} h2`)
    } else {
      document.querySelector(hash)?.scrollIntoView()
    }
  }

  function goBack(id: SectionId) {
    if (window.history.state?.fromHome) {
      window.history.back()
    } else {
      go(`#${id}`)
      focus(`#${id} .show-all`)
    }
  }

  function onLink(event: React.MouseEvent, action: () => void) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return
    event.preventDefault()
    action()
  }

  useEffect(() => {
    window.history.scrollRestoration = "manual"

    function restore() {
      const next = sectionFromHash()
      const previous = show(next)
      const y = window.history.state?.y
      if (y != null) window.scrollTo({ top: y })
      else if (next) scrollToContent()
      else if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView()
      if (next) focus(`#${next} h2`)
      else if (previous) focus(`#${previous} .show-all`)
    }

    // flushSync can't run inside an effect, so wait for the first frame
    const frame = requestAnimationFrame(() => {
      if (window.location.hash || window.history.state?.y != null) restore()
    })
    window.addEventListener("popstate", restore)
    window.addEventListener("pagehide", saveScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("popstate", restore)
      window.removeEventListener("pagehide", saveScroll)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <main>
      <noscript>
        <style>{`.section:not(.open) article:nth-of-type(n + 4) { display: block } .show-all { display: none }`}</style>
      </noscript>

      <aside ref={sidebar}>
        <Portrait />
        <h1>Sarvesh Madullapalli</h1>
        <p>Software engineer working on AI agent evaluation, low-latency Rust systems, and ML research. CS and Physics at UCLA.</p>
        <p className="muted">Bay Area, CA</p>
        <nav aria-label="Sections">
          {sections.map(({ id, nav }) => {
            const hash = view ? `#all-${id}` : `#${id}`
            return (
              <a key={id} href={hash} aria-current={view === id ? "page" : undefined} onClick={(e) => onLink(e, () => go(hash))}>
                {nav}
              </a>
            )
          })}
        </nav>
        <p className="row">
          <a href="mailto:sarveshm@ucla.edu">sarveshm@ucla.edu</a>
          <a href="https://github.com/EpicCodeWizard" {...external}>GitHub</a>
          <a href="https://www.linkedin.com/in/sarvesh-madullapalli/" {...external}>LinkedIn</a>
        </p>
      </aside>

      <div ref={content} className={`content ${motion}`}>
        {!view && (
          <dl>
            <dt>Currently</dt>
            <dd>Founding AI Engineer @ CorePillar (VC-backed, stealth)</dd>
            <dd className="muted">Jun 2026 – Present, San Francisco, CA</dd>
            <dt>Education</dt>
            <dd>UCLA, B.S. Computer Science and Engineering &amp; Physics</dd>
            <dd className="muted">Junior</dd>
            <dt>Focus</dt>
            <dd>Python, Rust, TypeScript, C++, PyTorch, React</dd>
          </dl>
        )}

        {sections.map(({ id, nav, title, entries }) => (
          <section key={id} id={id} hidden={view !== null && view !== id} className={view === id ? "section open" : "section"}>
            {view === id && (
              <a className="action back" href={`#${id}`} onClick={(e) => onLink(e, () => goBack(id))}>
                <Arrow back />
                Back
              </a>
            )}
            <div className="section-head">
              <h2 tabIndex={-1}>{title}</h2>
              {view === null && (
                <a className="action show-all" href={`#all-${id}`} aria-label={`Show all ${nav.toLowerCase()}`} onClick={(e) => onLink(e, () => go(`#all-${id}`, true))}>
                  Show all
                  <Arrow />
                </a>
              )}
            </div>
            {entries.map((entry) => <Item key={entry.title} entry={entry} />)}
          </section>
        ))}

        {!view && (
          <section id="connect">
            <h2>Let&apos;s Connect</h2>
            <p>Looking for Summer 2027 software engineering and ML internships. Also open to research collaborations.</p>
          </section>
        )}
      </div>
    </main>
  )
}
