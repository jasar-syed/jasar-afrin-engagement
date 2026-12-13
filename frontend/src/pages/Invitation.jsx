import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart, CalendarDays, ArrowLeft, ArrowRight } from 'lucide-react'
import './Invitation.css'
import { useMusic } from '../MusicContext.jsx'
import { useLanguage } from '../LanguageContext.jsx'
import LanguageSelector from '../LanguageSelector.jsx'

export default function Invitation() {
  const navigate = useNavigate()
  const { isPlaying, toggleMusic } = useMusic()
  const { t } = useLanguage()
  const eventDate = new Date('2026-12-25T19:00:00+05:30')

  const calculateTime = () => {
    const difference = Math.max(0, eventDate.getTime() - Date.now())
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    }
  }

  const [time, setTime] = useState(calculateTime)

  useEffect(() => {
    const timer = setInterval(() => setTime(calculateTime()), 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <main className="invitation-page">
      <LanguageSelector />

      <motion.div
        className="invitation-card"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
      >
        <button className="invitation-back" onClick={() => navigate('/')}>
          <ArrowLeft size={16} /> {t('backWelcome')}
        </button>

        <div className="invitation-ornament">✦</div>
        <p className="invitation-eyebrow">{t('dear')}</p>
        <p className="invitation-blessing">{t('blessings')}</p>

        <h1 className="invitation-names">
          {t('coupleNames')}
        </h1>

        <button
          className="invitation-music-button"
          onClick={toggleMusic}
          type="button"
          aria-pressed={isPlaying}
        >
          {isPlaying ? 'Ⅱ Pause Music' : '▶ Play Our Song'}
        </button>

        <div className="invitation-divider"><span>❧</span></div>

        <h2>{t('ourInvitation')}</h2>

        <p className="invitation-message">
          {t('message')}
          <br />
          {t('invitationMessage')}
          <br />
          {t('newChapter')}
        </p>

        <div className="invitation-date">
          <CalendarDays size={19} />
          <span>{t('friday')} · 25 {t('december')} 2026</span>
        </div>

        <div className="countdown-heading">{t('countdown')}</div>

        <div className="countdown-grid">
          {[
            [t('days'), time.days],
            [t('hours'), time.hours],
            [t('minutes'), time.minutes],
            [t('seconds'), time.seconds],
          ].map(([label, value]) => (
            <div className="countdown-item" key={label}>
              <strong>{String(value).padStart(2, '0')}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>

        <div className="invitation-family-space">
          <Heart size={16} />
          <p>{t('family')}</p>
          <span>{t('journey')}</span>
        </div>

        <button
          className="invitation-next"
          onClick={() => navigate('/venue')}
        >
          {t('venueButton')} <ArrowRight size={17} />
        </button>

        <p className="invitation-footer">
          {t('made')} · {t('coupleNamesUpper')} · 2026
        </p>
      </motion.div>
    </main>
  )
}
