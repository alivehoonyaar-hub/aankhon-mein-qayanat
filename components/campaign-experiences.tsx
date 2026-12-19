'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Share2 } from 'lucide-react'
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { CampaignData, MilestoneData, ReleaseData } from '@/v0-cms.config'

type ReleaseEntry = ReleaseData & { slug: string }
type MilestoneEntry = MilestoneData & { slug: string }

const inquiryTypes = [
  'Live Show / Campus Gig',
  'Brand Campaign',
  'Music Collaboration',
  'Press / Interview',
] as const

type InquiryType = (typeof inquiryTypes)[number]

function Paragraphs({ text, className }: { text: string; className?: string }) {
  return <div className={className}>{text.split(/\n\s*\n/).filter(Boolean).map((paragraph, index) => <p key={`${index}-${paragraph}`}>{paragraph}</p>)}</div>
}

export function StorySection({ campaign }: { campaign: CampaignData }) {
  const storyParagraphs = campaign.storyIntro
    .split(/\n\s*\n/)
    .filter(Boolean)

  return (
    <section className="story-section" id="story" aria-labelledby="story-title" data-reveal>
      <p className="eyebrow">A NOTE FROM AERJUN</p>
      <div className="story-layout">
        <h2 id="story-title">It started at 2 a.m.</h2>
        <div className="story-copy story-paragraphs">
          {storyParagraphs.map((paragraph, index) => {
            const lines = paragraph.replaceAll('\\n', '\n').split('\n')
            const isLyric = lines.length > 1

            return (
              <p className={isLyric ? 'story-lyric' : undefined} key={`${index}-${paragraph}`}>
                {lines.map((line, lineIndex) => (
                  <span key={`${lineIndex}-${line}`}>
                    {line}
                    {lineIndex < lines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function LyricButton({
  children,
  highlighted,
  selected,
  onClick,
}: {
  children: string
  highlighted?: boolean
  selected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      className="lyric-line"
      data-highlighted={highlighted}
      data-selected={selected}
      aria-pressed={selected}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export function LyricsSection({ campaign }: { campaign: CampaignData }) {
  const [selectedLyric, setSelectedLyric] = useState(campaign.highlightedLyric)
  const [shareStatus, setShareStatus] = useState('')
  const lyricLines = [
    ...campaign.verseLyrics.split('\n').map((line) => ({ text: line.trim(), highlighted: false })),
    ...campaign.chorusLyrics.split('\n').map((line) => ({ text: line.trim(), highlighted: false })),
    { text: campaign.highlightedLyric.trim(), highlighted: true },
  ].filter((line) => line.text.length > 0)

  async function shareLyric() {
    const shareText = `“${selectedLyric}” — Aankhon Mein Qayanat, Aerjun Mahanore`

    try {
      if (navigator.share) {
        await navigator.share({ title: 'Aankhon Mein Qayanat', text: shareText, url: window.location.href })
        setShareStatus('Share sheet opened.')
        return
      }
      await navigator.clipboard.writeText(shareText)
      setShareStatus('Lyric copied to your clipboard.')
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      setShareStatus('Sharing is unavailable in this browser.')
    }
  }

  return (
    <section className="lyrics-section" id="lyrics" aria-labelledby="lyrics-title" data-reveal>
      <div className="section-heading">
        <p className="eyebrow">WORDS &amp; CONTEXT</p>
        <h2 id="lyrics-title">Lyrics &amp; Liner Notes</h2>
      </div>
      <div className="lyrics-layout">
        <div className="lyrics-column">
          <div className="lyrics-column-heading">
            <h3>Verse &amp; Chorus</h3>
            <span>EDITABLE PLACEHOLDER</span>
          </div>
          <p className="lyrics-instruction">Tap a line to preview it as a share card.</p>
          <div className="lyric-lines" aria-label="Lyrics placeholders">
            {lyricLines.map((line, index) => (
              <LyricButton
                key={`${line.text}-${index}`}
                highlighted={line.highlighted}
                selected={selectedLyric === line.text}
                onClick={() => setSelectedLyric(line.text)}
              >
                {line.text}
              </LyricButton>
            ))}
          </div>
          <aside className="lyric-card-preview" aria-label="Lyric share card preview">
            <div className="lyric-card-art">
              <Image src="/aankhon-mein-qayanat-cover.webp" alt="" fill sizes="72px" />
            </div>
            <div className="lyric-card-copy">
              <span>AERJUN MAHANORE</span>
              <p>“{selectedLyric}”</p>
              <small>AANKHON MEIN QAYANAT</small>
            </div>
            <button type="button" className="lyric-share-button" onClick={shareLyric} aria-label="Share selected lyric card">
              <Share2 aria-hidden="true" />
              <span>Share card</span>
            </button>
          </aside>
          <p className="lyric-share-status" role="status" aria-live="polite">{shareStatus}</p>
        </div>
        <aside className="liner-column" aria-labelledby="liner-notes-title">
          <div className="lyrics-column-heading">
            <h3 id="liner-notes-title">Why the Winter Version?</h3>
            <span>LINER NOTES</span>
          </div>
          <blockquote className="liner-quote">{campaign.pullQuote}</blockquote>
          <Paragraphs text={campaign.storyBody} className="liner-copy" />
          <p className="recording-note">{campaign.recordingNote}</p>
          <div className="version-comparison" aria-label="Arrangement comparison">
            <div className="comparison-side">
              <span>{campaign.originalTimeline}</span>
              <strong>Original</strong>
              <small>{campaign.originalStyle}</small>
            </div>
            <div className="comparison-bridge" aria-hidden="true"><span /></div>
            <div className="comparison-side comparison-side-winter">
              <span>{campaign.winterTimeline}</span>
              <strong>Winter Version</strong>
              <small>{campaign.winterStyle}</small>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}

export function ProductionSection({ campaign }: { campaign: CampaignData }) {
  const items = [
    { number: '01', title: 'Composition & Arrangement', description: campaign.arrangementNote },
    { number: '02', title: 'Independent Production', description: campaign.productionNote },
    {
      number: '03',
      title: 'Release Timeline',
      description: `${campaign.originalTimeline} · ${campaign.originalDuration} → ${campaign.winterTimeline} · ${campaign.winterDuration}`,
    },
  ]

  return (
    <section className="production-section" id="inside-the-track" aria-labelledby="production-title" data-reveal>
      <div className="section-heading">
        <p className="eyebrow">CRAFT &amp; CREDITS</p>
        <h2 id="production-title">Inside the Track</h2>
      </div>
      <div className="production-grid">
        {items.map((item) => (
          <article className="production-item" key={item.number}>
            <span className="production-number">{item.number}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export function ArtistEpkSection({
  campaign,
  milestones,
}: {
  campaign: CampaignData
  milestones: MilestoneEntry[]
}) {
  return (
    <section className="artist-section" id="artist" aria-labelledby="artist-title" data-reveal>
      <div className="artist-visual">
        <figure className="artist-photo">
          <Image src="/aerjun-guitar-portrait.jpg" alt="Aerjun Mahanore with his acoustic guitar" fill sizes="(max-width: 700px) 100vw, 430px" />
        </figure>
        <div className="artist-photo-caption">
          <h2 id="artist-title">{campaign.artistName}</h2>
          <span>{campaign.artistLocation}</span>
        </div>
      </div>
      <div className="artist-copy">
        <p className="eyebrow">ELECTRONIC PRESS KIT</p>
        <h3>More From {campaign.artistName}</h3>
        <p className="artist-bio">{campaign.artistBio}</p>
        <ul className="milestone-list" aria-label="Artist milestones">
          {milestones.map((milestone) => (
            <li className="milestone-item" key={milestone.slug}>
              <span>{milestone.detail}</span>
              <strong>{milestone.title}</strong>
            </li>
          ))}
        </ul>
        <a href="https://www.youtube.com/@aerjunmahanoremusic" className="artist-channel" target="_blank" rel="noopener noreferrer">
          Artist channel <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}

export function DiscographySection({ releases }: { releases: ReleaseEntry[] }) {
  return (
    <section className="discography-section" id="discography" aria-labelledby="discography-title" data-reveal>
      <div className="discography-heading">
        <div className="section-heading">
          <p className="eyebrow">SELECTED RELEASES</p>
          <h2 id="discography-title">The Discography</h2>
        </div>
        <div className="catalog-links" aria-label="Artist music catalogs">
          <a href="https://open.spotify.com/artist/3tMyopZ7liQNHEy9r1PtVD" target="_blank" rel="noopener noreferrer">Spotify <ArrowUpRight aria-hidden="true" /></a>
          <a href="https://music.apple.com/in/artist/aerjun-mahanore/1865247688" target="_blank" rel="noopener noreferrer">Apple Music <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
      <div className="discography-rail" aria-label="Selected releases" tabIndex={0}>
        {releases.map((release) => (
          <article className="release-tile" key={release.slug}>
            <a className="release-tile-art" href={release.appleMusicUrl} target="_blank" rel="noopener noreferrer" aria-label={`Open ${release.title} on Apple Music`}>
              {release.cover ? <Image src={release.cover} alt={`Cover art for ${release.title}`} fill sizes="(max-width: 700px) 56vw, 240px" /> : <span>{release.title}</span>}
            </a>
            <div className="release-tile-info">
              <p className="release-tile-meta">{release.releaseType} <span>·</span> {release.dateLabel}</p>
              <h3>{release.title}</h3>
              <p className="release-tile-duration">{release.duration}</p>
              <div className="release-tile-links">
                {release.spotifyTrackId && <a href={`https://open.spotify.com/track/${release.spotifyTrackId}`} target="_blank" rel="noopener noreferrer">Spotify <ArrowUpRight aria-hidden="true" /></a>}
                <a href={release.appleMusicUrl} target="_blank" rel="noopener noreferrer">Apple Music <ArrowUpRight aria-hidden="true" /></a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="rail-hint">Swipe or scroll to explore the catalog <span aria-hidden="true">→</span></p>
    </section>
  )
}

export function BookingSection({ campaign }: { campaign: CampaignData }) {
  const [inquiryType, setInquiryType] = useState<InquiryType>(inquiryTypes[0])
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState('')
  const phoneForWhatsapp = campaign.inquiryPhone.replace(/\D/g, '')
  const inquiryBody = [
    `Hello Aerjun, I am reaching out about: ${inquiryType}.`,
    message.trim(),
  ].filter(Boolean).join('\n\n')
  const emailHref = `mailto:${campaign.inquiryEmail}?subject=${encodeURIComponent(inquiryType)}&body=${encodeURIComponent(inquiryBody)}`
  const whatsappHref = `https://wa.me/${phoneForWhatsapp}?text=${encodeURIComponent(inquiryBody)}`

  async function copyContact(value: string, label: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(`${label} copied`)
      window.setTimeout(() => setCopied(''), 2200)
    } catch {
      setCopied('Clipboard unavailable')
    }
  }

  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title" data-reveal>
      <div className="contact-intro">
        <p className="eyebrow">FOR SHOWS, COLLABORATIONS &amp; PRESS</p>
        <h2 id="contact-title">Bookings, Shows &amp; Collaborations</h2>
        <p>Choose the reason for your note, add a few details, and open a pre-filled message in your preferred app.</p>
      </div>
      <div className="contact-composer">
        <FieldSet className="inquiry-fieldset">
          <FieldLegend className="inquiry-legend">What are you reaching out about?</FieldLegend>
          <ToggleGroup
            value={[inquiryType]}
            onValueChange={(value) => {
              const selected = value[value.length - 1]
              if (selected && inquiryTypes.includes(selected as InquiryType)) setInquiryType(selected as InquiryType)
            }}
            aria-label="Inquiry type"
            className="inquiry-types"
            variant="outline"
            spacing={1}
          >
            {inquiryTypes.map((type) => <ToggleGroupItem key={type} value={type} className="inquiry-type-option">{type}</ToggleGroupItem>)}
          </ToggleGroup>
        </FieldSet>
        <FieldGroup className="inquiry-field-group">
          <Field>
            <FieldLabel htmlFor="inquiry-message">A few details <span>(optional)</span></FieldLabel>
            <Textarea
              id="inquiry-message"
              className="inquiry-message"
              value={message}
              onChange={(event) => setMessage(event.target.value.slice(0, 1200))}
              placeholder="Share the date, venue, city, or what you have in mind."
              rows={4}
              maxLength={1200}
            />
            <FieldDescription>Up to 1,200 characters. Your message stays in this browser until you open Email or WhatsApp.</FieldDescription>
          </Field>
        </FieldGroup>
        <div className="inquiry-actions">
          <a className="inquiry-action inquiry-action-primary" href={emailHref}>
            Write an email <ArrowUpRight aria-hidden="true" />
          </a>
          <a className="inquiry-action" href={whatsappHref} target="_blank" rel="noopener noreferrer">
            Open WhatsApp <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="direct-contact">
          <a href={`mailto:${campaign.inquiryEmail}`}>{campaign.inquiryEmail}</a>
          <button type="button" onClick={() => copyContact(campaign.inquiryEmail, 'Email')} aria-label="Copy email address">
            {copied === 'Email copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span>{copied === 'Email copied' ? 'Copied' : 'Copy email'}</span>
          </button>
          <a href={`tel:${campaign.inquiryPhone.replace(/[^+\d]/g, '')}`}>{campaign.inquiryPhone}</a>
          <button type="button" onClick={() => copyContact(campaign.inquiryPhone, 'Phone')} aria-label="Copy phone number">
            {copied === 'Phone copied' ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span>{copied === 'Phone copied' ? 'Copied' : 'Copy phone'}</span>
          </button>
        </div>
        <p className="copy-status" role="status" aria-live="polite">{copied}</p>
      </div>
    </section>
  )
}
