import { API_BASE_URL } from '../config.js'
import { useState } from 'react'
import { Heart, ArrowLeft, CheckCircle, MapPin } from 'lucide-react'
import './RSVP.css'
import { useLanguage } from '../LanguageContext.jsx'
import LanguageSelector from '../LanguageSelector.jsx'

function RSVP() {
  const { t } = useLanguage()

  const [form, setForm] = useState({
    guestName: '',
    attendance: '',
    members: '1',
    requests: '',
  })

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const update = (e) => {
    const { name, value } = e.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
      ...(name === 'attendance' && value !== 'ATTENDING'
        ? { members: '0' }
        : name === 'attendance' && value === 'ATTENDING' && previous.members === '0'
          ? { members: '1' }
          : {}),
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch(`${API_BASE_URL}/api/rsvp`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          guestName: form.guestName,
          mobile: '',
          attendance: form.attendance,
          adults: form.attendance === 'ATTENDING' ? Number(form.members) : 0,
          children: 0,
          requests: form.requests,
        }),
      })

      if (!response.ok) {
        const message = await response.text()
        throw new Error(message || `Server error: ${response.status}`)
      }

      setSubmitted(true)
    } catch (err) {
      console.error('RSVP submission error:', err)
      setError(err.message || t('error'))
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <main className="rsvp-page">
        <LanguageSelector />
        <section className="rsvp-card success-card">
          <div className="rsvp-heart"><CheckCircle size={54} /></div>
          <p className="rsvp-eyebrow">{t('coupleNamesUpper')} · 25 DECEMBER 2026</p>
          <h1>{t('thankYou')}</h1>
          <p>{t('received')}</p>
          <p>{t('happy')}</p>
          <Heart size={22} />
          <button onClick={() => window.location.href = '/'}>
            {t('backWelcome')}
          </button>
        </section>
      </main>
    )
  }

  return (
    <main className="rsvp-page">
      <LanguageSelector />

      <a href="/venue" className="rsvp-back">
        <ArrowLeft size={17} /> {t('backVenue')}
      </a>

      <section className="rsvp-card">
        <div className="rsvp-decoration">✦</div>
        <div className="rsvp-heart"><Heart size={27} /></div>

        <p className="rsvp-eyebrow">{t('coupleNamesUpper')} · 25 DECEMBER 2026</p>

        <h1>{t('respond')}</h1>
        <p className="rsvp-description">{t('rsvpDescription')}</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="guestName">{t('guestName')} *</label>
          <input
            id="guestName"
            name="guestName"
            value={form.guestName}
            onChange={update}
            placeholder={t('enterName')}
            required
            maxLength={100}
          />

          <label>{t('attendingQuestion')} *</label>

          <div className="attendance-options">
            {[
              ['ATTENDING', t('attending'), '❤️'],
              ['MAYBE', t('maybe'), '🤔'],
              ['DECLINED', t('declined'), '💌'],
            ].map(([value, label, emoji]) => (
              <label
                className={`attendance-option ${
                  form.attendance === value ? 'selected' : ''
                }`}
                key={value}
              >
                <input
                  type="radio"
                  name="attendance"
                  value={value}
                  checked={form.attendance === value}
                  onChange={update}
                  required
                />
                <span className="attendance-emoji">{emoji}</span>
                <span>{label}</span>
              </label>
            ))}
          </div>

          <label htmlFor="members">
            {t('members')} {form.attendance === 'ATTENDING' ? '*' : t('onlyIf')}
          </label>
          <input
            id="members"
            name="members"
            type="number"
            min="1"
            max="50"
            value={form.members}
            onChange={update}
            placeholder={t('enterMembers')}
            required={form.attendance === 'ATTENDING'}
          />

          <label htmlFor="requests">
            {t('wishes')} <span className="optional">{t('optional')}</span>
          </label>
          <textarea
            id="requests"
            name="requests"
            value={form.requests}
            onChange={update}
            placeholder={t('wishesPlaceholder')}
            rows="4"
            maxLength={1000}
          />

          {error && <p className="rsvp-error" role="alert">{error}</p>}

          <button
            type="submit"
            className="rsvp-submit"
            disabled={loading || !form.attendance}
          >
            {loading ? t('sending') : t('send')}
            {!loading && <Heart size={17} />}
          </button>
        </form>

        <a
          className="rsvp-map-link"
          href="https://maps.app.goo.gl/CLuAs38aF3vHknKn6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin size={16} /> {t('viewVenue')}
        </a>

        <p className="rsvp-footer">With love, {t('coupleNames')} ♡</p>
      </section>
    </main>
  )
}

export default RSVP
