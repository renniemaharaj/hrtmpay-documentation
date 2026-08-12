import React, { useEffect, useMemo, useState } from 'react'
import { Icon } from './icons'
import { navigation, pages, slugify } from './data/docs'

function routeFromLocation() {
  const value = window.location.hash.replace(/^#\/?/, '').split('/')[0]
  return pages[value] ? value : 'payroll'
}

function sectionFromLocation() {
  return window.location.hash.replace(/^#\/?/, '').split('/')[1] || ''
}

export default function App() {
  const [route, setRoute] = useState(routeFromLocation)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [dark, setDark] = useState(() => localStorage.getItem('hr-docs-theme') === 'dark')
  const [copied, setCopied] = useState(false)
  const page = pages[route]

  useEffect(() => {
    const onHash = () => {
      setRoute(routeFromLocation())
      setSidebarOpen(false)
      const section = sectionFromLocation()
      requestAnimationFrame(() => section ? document.getElementById(section)?.scrollIntoView() : window.scrollTo(0, 0))
    }
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true) }
      if (event.key === 'Escape') setSearchOpen(false)
    }
    window.addEventListener('hashchange', onHash)
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('hashchange', onHash); window.removeEventListener('keydown', onKey) }
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    localStorage.setItem('hr-docs-theme', dark ? 'dark' : 'light')
  }, [dark])

  const results = useMemo(() => {
    const term = query.trim().toLowerCase()
    const all = Object.entries(pages).flatMap(([pageSlug, item]) => [
      { pageSlug, title: item.title, context: item.eyebrow },
      ...item.sections.map((section) => ({ pageSlug, title: section.title, context: item.title, section: slugify(section.title) })),
    ])
    return term ? all.filter((item) => `${item.title} ${item.context}`.toLowerCase().includes(term)).slice(0, 8) : all.slice(0, 8)
  }, [query])

  function openResult(result) {
    window.location.hash = `/${result.pageSlug}${result.section ? `/${result.section}` : ''}`
    setRoute(result.pageSlug)
    setSearchOpen(false)
    setQuery('')
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="app-shell">
      <Sidebar open={sidebarOpen} active={route} onClose={() => setSidebarOpen(false)} />
      <div className="page-shell">
        <Header page={page} dark={dark} onTheme={() => setDark(!dark)} onMenu={() => setSidebarOpen(true)} onSearch={() => setSearchOpen(true)} />
        <div className="document-grid">
          <main className="document" id="main-content">
            <div className="hero">
              <div className="eyebrow">{page.eyebrow}</div>
              <h1>{page.title}</h1>
              <p className="lead">{page.description}</p>
              <div className="hero-actions">
                <button className="quiet-button" onClick={copyLink}><Icon name={copied ? 'check' : 'copy'} size={16} /> {copied ? 'Copied' : 'Copy link'}</button>
                <span>Updated Aug 12, 2026</span>
              </div>
            </div>

            {page.note && <aside className="note"><span>Note</span><p>{page.note}</p></aside>}

            <div className="mobile-on-page">
              <strong>On this page</strong>
              {page.sections.map((section) => <a key={section.title} href={`#/${route}/${slugify(section.title)}`}>{section.title}</a>)}
            </div>

            {page.sections.map((section, index) => <Section key={section.title} section={section} index={index} route={route} />)}

            <PageNavigation route={route} />
          </main>
          <OnThisPage sections={page.sections} route={route} />
        </div>
        <Footer />
      </div>
      {searchOpen && <SearchDialog query={query} setQuery={setQuery} results={results} onClose={() => setSearchOpen(false)} onSelect={openResult} />}
    </div>
  )
}

function Sidebar({ open, active, onClose }) {
  return <>
    <div className={`scrim ${open ? 'visible' : ''}`} onClick={onClose} />
    <aside className={`sidebar ${open ? 'open' : ''}`}>
      <div className="brand-row">
        <a href="#/payroll" className="brand"><span className="brand-mark">F</span><span>Frappe HR</span></a>
        <button className="icon-button sidebar-close" onClick={onClose} aria-label="Close menu"><Icon name="close" /></button>
      </div>
      <button className="side-search" onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true }))}><Icon name="search" size={16} /><span>Search documentation</span><kbd>⌘ K</kbd></button>
      <nav aria-label="Documentation navigation">
        {navigation.map((group) => <div className="nav-group" key={group.label}>
          <div className="nav-label">{group.label}</div>
          {group.pages.map((slug) => <a className={active === slug ? 'active' : ''} href={`#/${slug}`} key={slug}>{pages[slug].title}</a>)}
        </div>)}
      </nav>
      <a className="github-link" href="https://github.com/frappe/hrms" target="_blank" rel="noreferrer"><Icon name="github" /> Frappe HR on GitHub</a>
    </aside>
  </>
}

function Header({ page, dark, onTheme, onMenu, onSearch }) {
  return <header className="topbar">
    <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu"><Icon name="menu" /></button>
    <div className="breadcrumbs"><span>Docs</span><b>/</b><span>{page.eyebrow}</span><b>/</b><strong>{page.title}</strong></div>
    <div className="top-actions">
      <button className="header-search" onClick={onSearch}><Icon name="search" size={16} /><span>Search</span><kbd>⌘ K</kbd></button>
      <button className="icon-button" onClick={onTheme} aria-label={`Use ${dark ? 'light' : 'dark'} theme`}><Icon name={dark ? 'sun' : 'moon'} /></button>
    </div>
  </header>
}

function Section({ section, index, route }) {
  const id = slugify(section.title)
  return <section className="doc-section" id={id}>
    <div className="section-number">{String(index + 1).padStart(2, '0')}</div>
    <h2><a href={`#/${route}/${id}`}>{section.title}</a></h2>
    {section.body?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
    {section.steps && <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
    {section.callout && <aside className="callout"><strong>{section.callout.title}</strong><p>{section.callout.text}</p></aside>}
    {section.image && <figure><img src={section.image} alt={section.imageAlt} loading="lazy" /><figcaption>{section.imageAlt}</figcaption></figure>}
  </section>
}

function OnThisPage({ sections, route }) {
  return <aside className="toc"><div>On this page</div>{sections.map((section) => <a href={`#/${route}/${slugify(section.title)}`} key={section.title}>{section.title}</a>)}</aside>
}

function PageNavigation({ route }) {
  const order = navigation.flatMap((group) => group.pages)
  const index = order.indexOf(route)
  const previous = pages[order[index - 1]]
  const next = pages[order[index + 1]]
  return <nav className="page-nav" aria-label="Previous and next pages">
    {previous ? <a href={`#/${order[index - 1]}`}><small>Previous</small><span>← {previous.title}</span></a> : <span />}
    {next && <a className="next" href={`#/${order[index + 1]}`}><small>Next</small><span>{next.title} →</span></a>}
  </nav>
}

function SearchDialog({ query, setQuery, results, onClose, onSelect }) {
  return <div className="dialog-backdrop" onMouseDown={onClose}>
    <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search documentation" onMouseDown={(event) => event.stopPropagation()}>
      <div className="dialog-input"><Icon name="search" /><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search documentation…" /><button onClick={onClose}>Esc</button></div>
      <div className="results">
        {results.length ? results.map((result, index) => <button key={`${result.pageSlug}-${result.section || index}`} onClick={() => onSelect(result)}><span>{result.title}</span><small>{result.context}</small><Icon name="arrow" size={15} /></button>) : <p>No matching documentation found.</p>}
      </div>
      <div className="dialog-footer">Type to search · Enter a result to open</div>
    </div>
  </div>
}

function Footer() {
  return <footer><span className="brand-mark small">F</span><p>Built as an editable documentation starter for a customized Frappe HR installation.</p></footer>
}
