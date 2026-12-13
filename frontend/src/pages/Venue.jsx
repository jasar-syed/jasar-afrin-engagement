import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { MapPin, CalendarDays, Clock, Navigation, ArrowLeft, Heart } from 'lucide-react'
import './Venue.css'
import { useLanguage } from '../LanguageContext.jsx'
import LanguageSelector from '../LanguageSelector.jsx'

export default function Venue() {
  const navigate = useNavigate()
  const { t } = useLanguage()

  const mapLink = 'https://maps.app.goo.gl/CLuAs38aF3vHknKn6'

  return (
    <main className="venue-page">
      <LanguageSelector />

      <motion.section
        className="venue-card"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <button className="venue-back" onClick={() => navigate('/invitation')}>
          <ArrowLeft size={16} /> {t('backInvitation')}
        </button>

        <div className="venue-ornament">✦</div>
        <p className="venue-eyebrow">{t('saveDate')}</p>

        <h1>{t('celebration')}</h1>
        <p className="venue-subtitle">{t('presence')}</p>

        <div className="venue-divider">❧</div>

        <div className="venue-icon"><MapPin size={28} /></div>
        <p className="venue-label">{t('venue')}</p>

        <h2>Brides Residency</h2>
        <p className="venue-location">Thippanapalli, Telangana</p>

        <div className="venue-details">
          <div className="venue-detail">
            <CalendarDays size={22} />
            <div>
              <span>{t('date')}</span>
              <strong>{t('friday')}, 25 {t('december')} 2026</strong>
            </div>
          </div>

          <div className="venue-detail">
            <Clock size={22} />
            <div>
              <span>{t('time')}</span>
              <strong>19:00 (7:00 PM)</strong>
            </div>
          </div>
        </div>

        <a
          className="venue-map-button"
          href={mapLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Navigation size={18} />
          {t('directions')}
        </a>

        <p className="venue-map-note">{t('mapNote')}</p>

        <div className="venue-bottom">
          <Heart size={15} />
          <p>{t('wait')}</p>
        </div>

        <button className="venue-rsvp-button" onClick={() => navigate('/rsvp')}>
          {t('confirm')}
        </button>

        <p className="venue-footer">{t('coupleNamesUpper')} · 2026</p>
      </motion.section>
    </main>
  )
}
