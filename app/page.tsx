'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowDown, ArrowUpRight, AtSign, Check, Copy, Disc3, Mail, Music2, Phone, Play } from 'lucide-react'

const winterLinks = [
  { name: 'Spotify', href: 'https://open.spotify.com/track/2ytcUBaFY3Tvpr3ViMwv94?autoplay_ok=1', mark: 'spotify' },
  { name: 'Apple Music', href: 'https://music.apple.com/in/album/aankhon-mein-qayanat-winter-version-single/6843428890', mark: 'apple' },
  { name: 'YouTube Music', href: 'https://music.youtube.com/watch?v=KH2EgaLAwbE&si=69cHx2Nrxu1ZPCrt&drli=1', mark: 'youtube' },
]
const originalLinks = [
  { name: 'Spotify', href: 'https://open.spotify.com/track/1wBxkG0iYC5WyhbPelPekP' },
  { name: 'Apple Music', href: 'https://music.apple.com/in/album/aankhon-mein-qayanat-single/1866411997' },
  { name: 'YouTube Music', href: 'https://music.youtube.com/watch?v=3BU_bwoEGcU' },
]
const credits = ['Vocals', 'Composition', 'Lyrics', 'Songwriting', 'Production', 'Mix & Master']
const profiles = [
  { name: 'Instagram', href: 'https://www.instagram.com/aerjunmahanoremusic/', icon: AtSign },
  { name: 'YouTube', href: 'https://www.youtube.com/@aerjunmahanoremusic', icon: Play },
  { name: 'Spotify', href: 'https://open.spotify.com/artist/3tMyopZ7liQNHEy9r1PtVD', icon: Music2 },
  { name: 'Apple Music', href: 'https://music.apple.com/in/artist/aerjun-mahanore/1865247688', icon: Music2 },
  { name: 'YouTube Music', href: 'https://www.youtube.com/@aerjunmahanoremusic', icon: Play },
]

function ExternalLink({ href, children, className = '', ...props }: { href: string; children: React.ReactNode; className?: string; 'aria-label'?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...props}>{children}</a>
}

export default function Page() {
  const [copied, setCopied] = useState(false)
  async function sharePage() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="site-header mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <a href="#home" className="brand-mark" aria-label="Aerjun Mahanore home"><span className="brand-dot" /> AM<span className="brand-divider">/</span><span className="brand-caption">Independent artist</span></a>
        <button type="button" onClick={sharePage} className="share-button" aria-live="polite">
          {copied ? <Check size={15} /> : <Copy size={15} />}{copied ? 'Link copied' : 'Share page'}
        </button>
      </header>

      <section id="home" className="hero-section mx-auto flex max-w-6xl flex-col items-center px-5 pb-20 pt-8 text-center sm:px-8 sm:pt-12">
        <div className="hero-kicker"><span className="live-dot" /> OUT NOW <span className="kicker-separator">·</span> WINTER VERSION <span className="kicker-separator">·</span> DEC 2026</div>
        <div className="cover-wrap">
          <div className="cover-glow" />
          <Image src="/winter-cover.png" alt="Winter-night album artwork for Aankhon Mein Qayanat (Winter Version)" width={720} height={720} priority className="album-cover" />
          <div className="cover-label"><Disc3 size={13} /> WINTER VERSION COVER ART</div>
        </div>
        <p className="eyebrow">A song for the quiet hours</p>
        <h1 className="hero-title">Aankhon Mein<br className="sm:hidden" /> <em>Qayanat</em><span className="title-version"> (Winter Version)</span></h1>
        <p className="artist-name">Aerjun Mahanore</p>
        <div className="spotify-frame"><iframe title="Listen to Aankhon Mein Qayanat (Winter Version) on Spotify" src="https://open.spotify.com/embed/track/2ytcUBaFY3Tvpr3ViMwv94?utm_source=generator&theme=0" width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" /></div>
        <a className="scroll-cue" href="#listen"><span>LISTEN NOW</span><ArrowDown size={14} /></a>
      </section>

      <section id="listen" className="content-section mx-auto max-w-3xl px-5 pb-24 sm:px-8">
        <div className="section-heading"><span className="section-index">01 / STREAM</span><h2>Let it find you.</h2><p>Listen wherever the moment takes you.</p></div>
        <div className="stream-list">
          {winterLinks.map((link, index) => <ExternalLink key={link.name} href={link.href} className={`stream-button stream-${link.mark}`}><span className="platform-mark">{link.mark === 'spotify' ? <Music2 size={19} fill="currentColor" /> : link.mark === 'apple' ? <span className="apple-mark">♪</span> : <Play size={20} fill="currentColor" />}</span><span className="stream-button-label">Listen on <strong>{link.name}</strong></span><ArrowUpRight size={18} className="stream-arrow" /><span className="stream-number">0{index + 1}</span></ExternalLink>)}
        </div>
        <div className="listen-note"><span className="note-line" /> Best heard with the lights low.</div>
      </section>

      <section className="story-section" aria-labelledby="song-story-heading">
        <div className="content-section mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="section-heading"><span className="section-index">02 / THE STORY</span><h2 id="song-story-heading">The Story Behind<br /><em>Aankhon Mein Qayanat</em></h2><p className="story-dateline">WRITTEN AT 2 AM <span>•</span> DECEMBER 2025</p></div>
          <div className="story-copy">
            <p>It was 2 AM on a random Tuesday night in December 2025. A lot of things were going in my mind and I was playing all sorts of random chords and patterns on my guitar and there was this feeling of extreme admiration for someone's eyes that I wasn't quite able to understand myself. So I just kept imagining stuff and letting myself delve into this beautiful world of imagination and then suddenly out of nowhere, these lines came to me:</p>
            <blockquote className="lyric-callout"><span>Jharokhe pe hum dono khade,<br />Chaand ko tum dekhti ho.<br />Aankhon mein tumhaari par,<br />Chaand se bhi zyaada chamak.</span></blockquote>
            <p>Two people, standing by a jharokha, looking at the moon. Except one of them was looking at something far more beautiful, her eyes. As I kept imagining this moment, I found myself wishing it would never end. I didn't want this night to pass. I didn't want anything to change. And that's where the chorus comes from:</p>
            <blockquote className="lyric-callout"><span>Raina kabhi yeh beetein na,<br />Kal main zinda rahu, mujhe yeh pata na.</span></blockquote>
            <p>There's a weird conflict going on here in the chorus where I'm wishing this night should never end because I'm looking into her eyes and I’m seeing the whole universe in it and it’s the most beautiful thing ever and I don't want to see anything except her eyes.....but.....there's also realisation that this night isn't going to stay forever so the lines come:</p>
            <blockquote className="lyric-callout"><span>Qayanat aankhon mein dekhi hai,<br />Toh kal main zinda bhi na rahu mujhe parwaah naa.</span></blockquote>
            <p>The rest of the song was me trying to describe those eyes. How rare they seemed, how impossible they felt to find. Almost as if even praying for eyes like those wouldn't be enough to get them.</p>
            <blockquote className="lyric-callout"><span>Kalmein padhe bhi toh yeh,<br />Aankhein kise bhi na milein.<br />Tasveer hai Khuda ki yeh,<br />Chaahkar kise bhi na milein.</span></blockquote>
            <p>And somehow, in this little world I had created, those eyes could give someone all the happiness in the world, without asking for anything in return.</p>
            <blockquote className="lyric-callout"><span>Pal bhar mein, saari yeh,<br />Duniya ki khushiyan de.</span></blockquote>
            <p>For me Aankhon Mein Qayanat is this feeling I couldn't quite understand, a world I imagined at 2 AM, and a song that wrote itself.</p>
          </div>
        </div>
      </section>

      <section className="content-section mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="original-card"><div className="original-art"><Image src="/winter-cover.png" alt="Original version cover artwork" width={160} height={160} /></div><div className="original-info"><span className="section-index">THE FIRST CHAPTER</span><h2>Listen to the Original Version</h2><p>Released Jan 5, 2026</p><div className="compact-links">{originalLinks.map((link) => <ExternalLink key={link.name} href={link.href}>{link.name}<ArrowUpRight size={13} /></ExternalLink>)}</div></div><Disc3 className="original-disc" size={60} strokeWidth={0.8} /></div>
      </section>

      <section className="credits-section">
        <div className="content-section mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="section-heading"><span className="section-index">03 / THE PEOPLE</span><h2>Made by one heart.</h2></div>
          <div className="credits-grid">{credits.map((credit) => <div className="credit-item" key={credit}><span>{credit}</span><strong>Aerjun Mahanore</strong></div>)}</div>
        </div>
      </section>

      <section className="content-section mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="artist-layout"><div className="artist-photo"><div className="artist-photo-inner"><span className="artist-monogram">AM</span><span className="photo-caption">BEED, MAHARASHTRA</span></div><span className="photo-index">PORTRAIT / 01</span></div><div className="artist-bio"><span className="section-index">04 / THE ARTIST</span><h2>A voice rooted<br />in <em>feeling.</em></h2><p>Aerjun Mahanore is a 19-year-old vocalist, songwriter, composer, and independent producer from Beed, Maharashtra. Singing since the age of six and trained in Hindustani classical music (Kirana Gharana gayaki), he blends traditional vocal depth with atmospheric modern indie-pop. A 2022 Clef Music Award winner with over eight years of musical craft, Aerjun writes, composes, produces, and mixes his records solo—driven first and foremost by raw emotion.</p><ExternalLink href="https://www.youtube.com/@aerjunmahanoremusic" className="text-link">Meet Aerjun <ArrowUpRight size={15} /></ExternalLink></div></div>
        <div className="video-block"><div className="video-heading"><span className="section-index">A LITTLE INTRODUCTION</span><span className="video-runtime">FROM AERJUN</span></div><div className="video-frame"><iframe src="https://www.youtube.com/embed/-GifbxcawfA" title="An introduction to Aerjun Mahanore" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div></div>
      </section>

      <section className="contact-section mx-auto max-w-5xl px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="contact-card"><div className="contact-copy"><span className="section-index">05 / OPEN INVITATION</span><h2>Let’s make<br /><em>something real.</em></h2><p>For live events, collaborations, and everything in between.</p></div><div className="contact-actions"><a href="mailto:aerjunmahanore@gmail.com" className="contact-button"><Mail size={17} /> Email Aerjun <ArrowUpRight size={16} /></a><a href="tel:+919075155196" className="contact-button contact-secondary"><Phone size={17} /> Call / WhatsApp <ArrowUpRight size={16} /></a><span className="contact-detail">aerjunmahanore@gmail.com<br />+91 90751 55196</span></div><span className="contact-star" aria-hidden="true">✳</span></div>
      </section>

      <footer className="site-footer"><div className="footer-inner mx-auto flex max-w-6xl flex-col gap-7 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between"><a href="#home" className="brand-mark footer-brand"><span className="brand-dot" /> AM<span className="brand-divider">/</span><span className="brand-caption">Aerjun Mahanore</span></a><nav aria-label="Artist profiles" className="social-links">{profiles.map(({ name, href, icon: Icon }) => <ExternalLink key={name} href={href} className="social-link" aria-label={name}><Icon size={17} /></ExternalLink>)}</nav><p className="copyright">© 2026 Aerjun Mahanore. All rights reserved.</p></div></footer>
      <div className="toast-message" role="status" aria-live="polite" data-visible={copied}>{copied && <><Check size={15} /> Link copied to clipboard</>}</div>
    </main>
  )
}
