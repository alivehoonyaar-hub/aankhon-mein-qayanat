'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { AnchorHTMLAttributes } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import {
  ArtistEpkSection,
  BookingSection,
  DiscographySection,
  LyricsSection,
  ProductionSection,
  StorySection,
} from '@/components/campaign-experiences'
import type { CampaignData, MilestoneData, ReleaseData } from '@/v0-cms.config'

type ReleaseVersion = 'winter' | 'original'
type Platform = 'Spotify' | 'Apple Music' | 'YouTube Music'
type ReleaseEntry = ReleaseData & { slug: string }
type MilestoneEntry = MilestoneData & { slug: string }

type ArtistReleasePageProps = {
  campaign: CampaignData
  releases: ReleaseEntry[]
  milestones: MilestoneEntry[]
}

const platforms: Array<{ name: Platform; icon: string }> = [
  { name: 'Spotify', icon: '/spotify-mono.svg' },
  { name: 'Apple Music', icon: '/apple-music-mono.svg' },
  { name: 'YouTube Music', icon: '/youtube-music-mono.svg' },
]

const artistProfiles = [
  { name: 'Instagram', href: 'https://www.instagram.com/aerjunmahanoremusic/' },
  { name: 'YouTube', href: 'https://www.youtube.com/@aerjunmahanoremusic' },
  { name: 'Spotify', href: 'https://open.spotify.com/artist/3tMyopZ7liQNHEy9r1PtVD' },
  { name: 'Apple Music', href: 'https://music.apple.com/in/artist/aerjun-mahanore/1865247688' },
  { name: 'YouTube Music', href: 'https://www.youtube.com/@aerjunmahanoremusic' },
]

type OutboundProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

function Outbound({ href, children, ...props }: OutboundProps) {
  return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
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
      {copied ? <Check size={14} /> : <Copy size={14} />}<span>{copied ? 'Copied' : 'Share'}</span>
    </button>
    <div className="share-toast" role="status" aria-live="polite" data-visible={copied}>{copied && <><Check size={14} /> Link copied</>}</div>
  </>
}

function ReleaseHero({ releases }: { releases: ReleaseEntry[] }) {
  const winterRelease = releases.find((release) => release.versionRole === 'winter')
  const originalRelease = releases.find((release) => release.versionRole === 'original')
  const [version, setVersion] = useState<ReleaseVersion>('winter')
  const [isPreviewPlaying, setIsPreviewPlaying] = useState(false)
  const [previewError, setPreviewError] = useState(false)
  const audioRef = useRef<HTMLAudioElement>(null)
  const release = version === 'winter' ? winterRelease : originalRelease

  useEffect(() => {
    const audio = audioRef.current
    audio?.pause()
    if (audio) audio.currentTime = 0
    setIsPreviewPlaying(false)
    setPreviewError(false)
  }, [release?.slug])

  if (!winterRelease || !originalRelease || !release) return null

  const platformUrl: Record<Platform, string> = {
    Spotify: `https://open.spotify.com/track/${release.spotifyTrackId}`,
    'Apple Music': release.appleMusicUrl,
    'YouTube Music': release.youtubeMusicUrl ?? 'https://www.youtube.com/@aerjunmahanoremusic',
  }

  async function togglePreview() {
    const audio = audioRef.current
    if (!audio) return
    setPreviewError(false)
    if (audio.paused) {
      try {
        await audio.play()
      } catch {
        setPreviewError(true)
      }
    } else {
      audio.pause()
    }
  }

  return <section className="release-hero" id="top" aria-labelledby="release-title">
    <div className="hero-atmosphere" aria-hidden="true">
      <Image src="/aankhon-mein-qayanat-cover.webp" alt="" fill priority sizes="100vw" className="hero-atmosphere-image" />
      <span className="winter-particles" />
    </div>
    <div className="version-switch" role="group" aria-label="Choose release version">
      <button type="button" className="version-option" data-active={version === 'winter'} aria-pressed={version === 'winter'} onClick={() => setVersion('winter')}>
        <span>Winter Version</span><small>{winterRelease.dateLabel}</small>
      </button>
      <button type="button" className="version-option" data-active={version === 'original'} aria-pressed={version === 'original'} onClick={() => setVersion('original')}>
        <span>Original</span><small>{originalRelease.dateLabel}</small>
      </button>
    </div>
    <div className="release-heading">
      <p className="release-status"><span /> AERJUN MAHANORE <i>·</i> SINGLE</p>
      <h1 id="release-title">Aankhon Mein Qayanat</h1>
      <p className="version-line" key={release.slug}>{version === 'winter' ? 'Winter Version' : 'Original Version'}</p>
    </div>
    <div className="hero-player" aria-label={`Listen to ${release.title} on Spotify`}>
      <iframe key={release.slug} title={`Play ${release.title} on Spotify`} src={`https://open.spotify.com/embed/track/${release.spotifyTrackId}?utm_source=generator&theme=0`} width="100%" height="152" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
    </div>
    <div className="audio-preview" data-playing={isPreviewPlaying}>
      <button type="button" className="preview-control" onClick={togglePreview} aria-pressed={isPreviewPlaying} aria-label={isPreviewPlaying ? 'Pause 30-second preview' : 'Play 30-second preview'}>
        <span className="preview-control-mark" aria-hidden="true">{isPreviewPlaying ? 'Ⅱ' : '▶'}</span>
        <span>{isPreviewPlaying ? 'Pause preview' : 'Play 30-second preview'}</span>
      </button>
      <div className="preview-visualizer" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <span key={index} />)}
      </div>
      <p className="preview-caption">APPLE MUSIC SAMPLE <span>·</span> {release.duration}</p>
      <audio
        ref={audioRef}
        src={release.previewUrl}
        preload="none"
        onPlay={() => setIsPreviewPlaying(true)}
        onPause={() => setIsPreviewPlaying(false)}
        onEnded={() => setIsPreviewPlaying(false)}
      />
      {previewError && <p className="preview-error" role="status">Preview could not be played. Use the streaming links below.</p>}
    </div>
    <div className="release-cover-wrap">
      <Image src="/aankhon-mein-qayanat-cover.webp" alt="Official Aankhon Mein Qayanat cover art, a glowing blue eye against a grainy midnight sky" fill priority sizes="(max-width: 700px) 88vw, 440px" className="release-cover" />
    </div>
    <nav className="platform-bar" aria-label={`Listen to ${release.title}`}>
      {platforms.map((platform) => <Outbound key={platform.name} href={platformUrl[platform.name]} className="platform-link" aria-label={`Listen on ${platform.name}`}>
        <Image src={platform.icon} alt="" aria-hidden="true" width={17} height={17} className="platform-mark" />
        <span>{platform.name}</span>
      </Outbound>)}
    </nav>
  </section>
}

function CreditsSection() {
  return <section className="credits-section" aria-label="Song credits" data-reveal>
    <p className="credits-line">Written, composed, performed, mixed &amp; mastered by <strong>Aerjun Mahanore</strong></p>
  </section>
}

function IntroVideo() {
  return <section className="intro-video" aria-label="Aerjun Mahanore introduction video" data-reveal><div className="video-heading"><p className="eyebrow">IN HIS OWN WORDS</p><span>INTRODUCTION</span></div><div className="video-frame"><iframe src="https://www.youtube.com/embed/-GifbxcawfA" title="An introduction to Aerjun Mahanore" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen loading="lazy" /></div></section>
}

function PageFooter() {
  return <footer className="page-footer" data-reveal><a href="#top" className="footer-name">AERJUN MAHANORE <ArrowUpRight size={12} /></a><nav aria-label="Artist profiles" className="profile-links">{artistProfiles.map(({ name, href }) => <Outbound key={name} href={href}>{name}</Outbound>)}</nav><span className="footer-copyright">© 2026 Aerjun Mahanore</span></footer>
}

export default function ArtistReleasePage({ campaign, releases, milestones }: ArtistReleasePageProps) {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!('IntersectionObserver' in window)) {
      sections.forEach((section) => section.setAttribute('data-visible', 'true'))
      return
    }

    document.documentElement.classList.add('reveal-enabled')
    sections.forEach((section, index) => section.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 90}ms`))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.setAttribute('data-visible', 'true')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' })
    sections.forEach((section) => observer.observe(section))

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('reveal-enabled')
    }
  }, [])

  return (
    <main className="artist-release-page">
      <header className="page-header">
        <a href="#top" className="header-wordmark">AERJUN MAHANORE<span> / MUSIC</span></a>
        <ShareButton />
      </header>
      <ReleaseHero releases={releases} />
      <div className="page-content">
        <StorySection campaign={campaign} />
        <LyricsSection campaign={campaign} />
        <CreditsSection />
        <ProductionSection campaign={campaign} />
        <ArtistEpkSection campaign={campaign} milestones={milestones} />
        <DiscographySection releases={releases} />
        <IntroVideo />
        <BookingSection campaign={campaign} />
      </div>
      <PageFooter />
    </main>
  )
}
