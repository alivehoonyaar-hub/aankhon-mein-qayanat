'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowUpRight, AtSign, Check, Copy, Headphones, Mail, Music2, Play } from 'lucide-react'

const winterLinks = [
  { name: 'Spotify', href: 'https://open.spotify.com/track/2ytcUBaFY3Tvpr3ViMwv94?autoplay_ok=1', icon: Music2 },
  { name: 'Apple Music', href: 'https://music.apple.com/in/album/aankhon-mein-qayanat-winter-version-single/6843428890', icon: Music2 },
  { name: 'YouTube Music', href: 'https://music.youtube.com/watch?v=KH2EgaLAwbE&si=69cHx2Nrxu1ZPCrt&drli=1', icon: Play },
]
const originalLinks = [
  { name: 'Spotify', href: 'https://open.spotify.com/track/1wBxkG0iYC5WyhbPelPekP' },
  { name: 'Apple Music', href: 'https://music.apple.com/in/album/aankhon-mein-qayanat-single/1866411997' },
  { name: 'YouTube Music', href: 'https://music.youtube.com/watch?v=3BU_bwoEGcU' },
]
const profiles = [
  { name: 'Instagram', href: 'https://www.instagram.com/aerjunmahanoremusic/', label: 'Instagram', icon: AtSign },
  { name: 'YouTube', href: 'https://www.youtube.com/@aerjunmahanoremusic', label: 'YouTube', icon: Play },
  { name: 'Spotify', href: 'https://open.spotify.com/artist/3tMyopZ7liQNHEy9r1PtVD', label: 'Spotify', icon: Music2 },
  { name: 'Apple Music', href: 'https://music.apple.com/in/artist/aerjun-mahanore/1865247688', label: 'Apple Music', icon: Music2 },
  { name: 'YouTube Music', href: 'https://www.youtube.com/@aerjunmahanoremusic', label: 'YouTube Music', icon: Play },
]
const credits = ['Vocals', 'Composition', 'Lyrics', 'Songwriting', 'Production', 'Mix & Master']

function Outbound({ href, children, className = '', ...props }: { href: string; children: React.ReactNode; className?: string; 'aria-label'?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}</a>
}

function ShareButton() {
  const [copied, setCopied] = useState(false)

  async function copyPage() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      setCopied(false)
    }
  }

  return <>
    <button type="button" className="share-button" onClick={copyPage} aria-live="polite">
      {copied ? <Check size={15} /> : <Copy size={15} />}<span>{copied ? 'Copied' : 'Share'}</span>
    </button>
    <div className="share-toast" role="status" aria-live="polite" data-visible={copied}>{copied && <><Check size={15} /> Link copied</>}</div>
  </>
}

function ReleaseHero() {
  return <section className="release-hero" id="top">
    <div className="release-cover-wrap">
      <Image src="/aankhon-mein-qayanat-cover.webp" alt="Official artwork for Aankhon Mein Qayanat (Winter Version): a luminous eye and handwritten title against a grainy midnight-blue sky" fill priority sizes="(max-width: 760px) 86vw, 46vw" className="release-cover" />
    </div>
    <div className="release-copy">
      <p className="release-status"><span /> OUT NOW <b>—</b> WINTER VERSION <b>—</b> DEC 2026</p>
      <p className="release-overline">AERJUN MAHANORE <span>·</span> SINGLE</p>
      <h1>Aankhon Mein<br /><em>Qayanat</em></h1>
      <p className="version-line">(Winter Version)</p>
      <p className="release-intro">The winter version of <em>Aankhon Mein Qayanat</em>. Out now.</p>
      <div className="hero-actions">
        {winterLinks.map(({ name, href, icon: Icon }, index) => <Outbound key={name} href={href} className={`hero-listen-link ${index === 0 ? 'hero-listen-primary' : ''}`}><Icon size={17} /><span>{name}</span><ArrowUpRight size={15} className="hero-link-arrow" /></Outbound>)}
      </div>
      <div className="hero-player"><iframe title="Play Aankhon Mein Qayanat (Winter Version) on Spotify" src="https://open.spotify.com/embed/track/2ytcUBaFY3Tvpr3ViMwv94?utm_source=generator&theme=0" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" /></div>
    </div>
    <a className="down-link" href="#story" aria-label="Scroll to the story"><ArrowDown size={16} /></a>
  </section>
}

function StorySection() {
  return <section className="page-section story-section" id="story">
    <div className="section-heading-row"><p className="eyebrow">A NOTE ON THE SONG</p><span className="section-small">01 / STORY</span></div>
    <div className="story-grid"><h2>Why the<br /><em>Winter Version?</em></h2><div className="story-text"><p className="story-placeholder">[Editable Story Placeholder]</p><p className="story-prompt">Aerjun’s personal story about the song and why he made this winter version will go here.</p></div></div>
  </section>
}

function OriginalSection() {
  return <section className="original-section" aria-labelledby="original-title">
    <div className="original-cover"><Image src="/aankhon-mein-qayanat-cover.webp" alt="Aankhon Mein Qayanat artwork" fill sizes="150px" /></div>
    <div className="original-copy"><p className="eyebrow">THE ORIGINAL</p><h2 id="original-title">Listen to the first version</h2><p>Released Jan 5, 2026</p><div className="original-links">{originalLinks.map((link) => <Outbound key={link.name} href={link.href}>{link.name}<ArrowUpRight size={13} /></Outbound>)}</div></div>
    <span className="original-index">01—26</span>
  </section>
}

function CreditsSection() {
  return <section className="page-section credits-section"><div className="section-heading-row"><p className="eyebrow">INDEPENDENTLY MADE</p><span className="section-small">02 / CREDITS</span></div><h2 className="credits-title">One artist. Every part.</h2><div className="credits-list">{credits.map((credit, index) => <div className="credit-row" key={credit}><span className="credit-number">0{index + 1}</span><span className="credit-role">{credit}</span><span className="credit-name">Aerjun Mahanore</span></div>)}</div></section>
}

function ArtistSection() {
  return <section className="artist-section page-section" id="artist"><div className="section-heading-row"><p className="eyebrow">THE PERSON BEHIND THE SONG</p><span className="section-small">03 / ARTIST</span></div>
    <div className="artist-grid"><div className="portrait-pair"><figure className="portrait portrait-main"><Image src="/aerjun-guitar-portrait.jpg" alt="Aerjun Mahanore with his acoustic guitar" fill sizes="(max-width: 760px) 86vw, 42vw" /><figcaption>BEED, MAHARASHTRA</figcaption></figure><figure className="portrait portrait-secondary"><Image src="/aerjun-alternate-portrait.jpeg" alt="Aerjun Mahanore holding his guitar" fill sizes="(max-width: 760px) 48vw, 20vw" /></figure></div>
      <div className="artist-copy"><p className="artist-location">VOCALIST · SONGWRITER · COMPOSER · PRODUCER</p><h2>Aerjun<br /><em>Mahanore</em></h2><p>Aerjun Mahanore is a vocalist, songwriter, composer, and producer from Beed, Maharashtra, with over 8 years of musical experience. Trained in Hindustani classical vocals (Kirana Gharana gayaki), he blends traditional emotional depth with contemporary pop songwriting. A 2022 Clef Music Award winner, Aerjun crafts music driven first and foremost by raw emotion.</p><Outbound href="https://www.youtube.com/@aerjunmahanoremusic" className="artist-channel">More from Aerjun <ArrowUpRight size={15} /></Outbound></div>
    </div>
    <div className="intro-video"><div className="video-title"><p className="eyebrow">IN HIS OWN WORDS</p><span className="section-small">INTRODUCTION</span></div><div className="video-frame"><iframe src="https://www.youtube.com/embed/-GifbxcawfA" title="Aerjun Mahanore introduction video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div></div>
  </section>
}

function ContactSection() {
  return <section className="contact-section page-section" id="contact"><div className="contact-rule" /><div><p className="eyebrow">FOR SHOWS, COLLABS & EVERYTHING ELSE</p><h2>Let’s talk.</h2></div><div className="contact-links"><a href="mailto:aerjunmahanore@gmail.com"><Mail size={17} /> aerjunmahanore@gmail.com <ArrowUpRight size={15} /></a><a href="tel:+919075155196"><Headphones size={17} /> Call / WhatsApp <ArrowUpRight size={15} /></a></div></section>
}

function PageFooter() {
  return <footer className="page-footer"><a href="#top" className="footer-name">AERJUN MAHANORE <ArrowUpRight size={13} /></a><nav aria-label="Artist profiles" className="profile-links">{profiles.map(({ name, href, label, icon: Icon }) => <Outbound key={name} href={href} aria-label={name}><Icon size={16} /><span>{label}</span></Outbound>)}</nav><span className="footer-copyright">© 2026 Aerjun Mahanore. All rights reserved.</span></footer>
}

export default function ArtistReleasePage() {
  return <main className="artist-release-page"><header className="page-header"><a href="#top" className="header-wordmark">AERJUN MAHANORE<span> / MUSIC</span></a><ShareButton /></header><ReleaseHero /><div className="page-content"><StorySection /><OriginalSection /><CreditsSection /><ArtistSection /><ContactSection /></div><PageFooter /></main>
}
