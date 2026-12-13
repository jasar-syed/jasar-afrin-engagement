import { useLanguage } from './LanguageContext.jsx'

export default function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()

  return (
    <div className="language-selector">
      <span>🌐</span>
      <select
        value={language}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label="Select language"
      >
        <option value="en">English</option>
        <option value="te">తెలుగు</option>
        <option value="hi">हिंदी</option>
      </select>
    </div>
  )
}
