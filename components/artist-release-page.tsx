'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, AtSign, Check, Copy, Mail, Music2, Phone, Play } from 'lucide-react'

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
    <button type="button" className="share-button" onClick={copyPage} aria-live="polite" aria-label={copied ? 'Link copied' : 'Share this release'}>
      {copied ? <Check size={15} /> : <Copy size={15} />}<span>{copied ? 'Copied' : 'Share'}</span>
    </button>
    <div className="share-toast" role="status" aria-live="polite" data-visible={copied}>{copied && <><Check size={15} /> Link copied</>}</div>
  </>
}

function ReleaseHero() {
  return <section className="release-hero" id="top" aria-labelledby="release-title">
    <div className="hero-backdrop" aria-hidden="true"><Image src="/aankhon-mein-qayanat-cover.webp" alt="" fill priority sizes="100vw" className="hero-backdrop-image" /></div>
    <div className="release-heading">
      <p className="release-status"><span /> OUT NOW <i>·</i> WINTER VERSION <i>·</i> DEC 2026</p>
      <h1 id="release-title">Aankhon Mein Qayanat</h1>
      <p className="version-line">(Winter Version)</p>
    </div>
    <div className="release-cover-wrap">
      <Image src="/aankhon-mein-qayanat-cover.webp" alt="Official Aankhon Mein Qayanat cover: a luminous blue eye over grainy midnight-blue artwork, with handwritten title" fill priority sizes="(max-width: 700px) 78vw, 360px" className="release-cover" />
    </div>
    <div className="release-listen">
      <div className="hero-player"><iframe title="Play Aankhon Mein Qayanat (Winter Version) on Spotify" src="https://open.spotify.com/embed/track/2ytcUBaFY3Tvpr3ViMwv94?utm_source=generator&theme=0" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" /></div>
      <nav className="platform-links" aria-label="Listen to the winter version">{winterLinks.map(({ name, href, icon: Icon }) => <Outbound key={name} href={href} className="platform-pill"><Icon size={15} /><span>{name}</span><ArrowUpRight size={13} className="pill-arrow" /></Outbound>)}</nav>
    </div>
  </section>
}

function StorySection() {
  return <section className="story-section" id="story" aria-labelledby="story-title">
    <div className="story-card">
      <p className="eyebrow">A NOTE FROM AERJUN</p>
      <h2 id="story-title">Why the Winter Version?</h2>
      <p className="story-copy">A personal note about this version will be added here.</p>
    </div>
    <OriginalSection />
  </section>
}

function OriginalSection() {
  return <div className="original-card">
    <div className="original-art"><Image src="/aankhon-mein-qayanat-cover.webp" alt="Aankhon Mein Qayanat cover artwork" fill sizes="64px" /></div>
    <div className="original-copy"><span className="original-kicker">THE ORIGINAL · JAN 2026</span><h3>Compare with the first version</h3></div>
    <nav className="original-links" aria-label="Listen to the original version">{originalLinks.map((link) => <Outbound key={link.name} href={link.href} aria-label={`Listen to the original on ${link.name}`} className="original-link">{link.name}<ArrowUpRight size={12} /></Outbound>)}</nav>
  </div>
}

function CreditsSection() {
  return <section className="credits-section" aria-label="Song credits">
    <p className="eyebrow">MADE INDEPENDENTLY</p>
    <p className="credits-line">Vocals, written, composed, produced, mixed &amp; mastered by <strong>Aerjun Mahanore</strong></p>
  </section>
}

function ArtistSection() {
  return <section className="artist-section" id="artist" aria-labelledby="artist-title">
    <figure className="artist-photo"><Image src="/aerjun-guitar-portrait.jpg" alt="Aerjun Mahanore holding his acoustic guitar" fill sizes="(max-width: 700px) 88vw, 420px" /><figcaption>BEED, MAHARASHTRA</figcaption></figure>
    <div className="artist-copy"><p className="eyebrow">THE ARTIST</p><h2 id="artist-title">Aerjun Mahanore</h2><p>A vocalist, songwriter, composer, and producer from Beed, Maharashtra. Trained in Hindustani classical vocals (Kirana Gharana gayaki), Aerjun brings that emotional depth to contemporary pop. A 2022 Clef Music Award winner.</p><Outbound href="https://www.youtube.com/@aerjunmahanoremusic" className="artist-channel">More from Aerjun <ArrowUpRight size={14} /></Outbound></div>
  </section>
}

function IntroVideo() {
  return <section className="intro-video" aria-label="Aerjun Mahanore introduction video"><div className="video-heading"><p className="eyebrow">IN HIS OWN WORDS</p><span>INTRODUCTION</span></div><div className="video-frame"><iframe src="https://www.youtube.com/embed/-GifbxcawfA" title="An introduction to Aerjun Mahanore" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div></section>
}

function ContactSection() {
  return <section className="contact-card" id="contact" aria-labelledby="contact-title">
    <div className="contact-copy"><p className="eyebrow">FOR SHOWS & COLLABORATIONS</p><h2 id="contact-title">Let’s talk.</h2></div>
    <div className="contact-links"><a href="mailto:aerjunmahanore@gmail.com" className="contact-pill"><Mail size={16} /><span>Email</span><ArrowUpRight size={14} /></a><a href="https://wa.me/919075155196" className="contact-pill" target="_blank" rel="noopener noreferrer"><Phone size={16} /><span>Call / WhatsApp</span><ArrowUpRight size={14} /></a></div>
  </section>
}

function PageFooter() {
  return <footer className="page-footer"><a href="#top" className="footer-name">AERJUN MAHANORE <ArrowUpRight size={13} /></a><nav aria-label="Artist profiles" className="profile-links">{profiles.map(({ name, href, label, icon: Icon }) => <Outbound key={name} href={href} aria-label={name}><Icon size={15} /><span>{label}</span></Outbound>)}</nav><span className="footer-copyright">© 2026 Aerjun Mahanore</span></footer>
}

export default function ArtistReleasePage() {
  return <main className="artist-release-page"><header className="page-header"><a href="#top" className="header-wordmark">AERJUN MAHANORE<span> / MUSIC</span></a><ShareButton /></header><ReleaseHero /><div className="page-content"><StorySection /><CreditsSection /><ArtistSection /><IntroVideo /><ContactSection /></div><PageFooter /></main>
}
