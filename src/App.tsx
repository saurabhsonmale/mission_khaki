import { useEffect, useMemo, useState } from 'react'
import { BarChart3, BookOpen, Check, ChevronLeft, ChevronRight, Clock3, Download, Flame, GraduationCap, Languages, Menu, Play, Share2, Shield, Target, Trophy, X } from 'lucide-react'
import './App.css'
import { mockQuestions } from './data/mockQuestions'
import { pyqPapers } from './data/pyqPapers'
import { booksAndResources } from './data/booksAndResources'
import { currentAffairs, flashcards } from './data/studyTools'
import { isConfiguredUrl, siteConfig } from './config/siteConfig'
import { mhPhysicalRules, mhDistrictCutOffs, scoreRunning, scoreSprint, scoreShot, formatRunTime, type Gender, type Category } from './data/mhPoliceConfig'

type Question = {
  id: number
  q: string
  qMr: string
  qHi: string
  qEn: string
  options: string[]
  optionsMr: string[]
  optionsHi: string[]
  optionsEn: string[]
  answer: number
  explanation: string
  explanationMr: string
  explanationHi: string
  explanationEn: string
  subject: string
  difficulty: string
}

const questions: Question[] = mockQuestions.map(item => ({
  id: item.id,
  q: item.q.mr,
  qMr: item.q.mr,
  qHi: item.q.hi,
  qEn: item.q.en,
  options: item.options.map(option => option.mr),
  optionsMr: item.options.map(option => option.mr),
  optionsHi: item.options.map(option => option.hi),
  optionsEn: item.options.map(option => option.en),
  answer: item.correctAnswer,
  explanation: item.explanation.mr,
  explanationMr: item.explanation.mr,
  explanationHi: item.explanation.hi,
  explanationEn: item.explanation.en,
  subject: item.subject,
  difficulty: item.difficulty
}))

const subjectCards = [
  { subjectKey:'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤', title: 'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤', titleHi:'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤', titleEn:'Mathematics', sub: 'Mathematics', icon: 'ÃƒÂÃ¢â€šÂ¬', color: 'bg-blue-50 text-blue-700', topics: '45 Topics ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 300+ Questions' },
  { subjectKey:'ÃƒÂ Ã‚Â¤Ã‚Â¬ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', title: 'ÃƒÂ Ã‚Â¤Ã‚Â¬ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', titleHi:'ÃƒÂ Ã‚Â¤Ã‚Â¬ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¤Ã‚Â¾', titleEn:'Reasoning', sub: 'Reasoning', icon: 'ÃƒÂ¢Ã¢â‚¬â€Ã¢â‚¬Â¡', color: 'bg-violet-50 text-violet-700', topics: '38 Topics ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 420+ Questions' },
  { subjectKey:'ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã…Â¾ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã‚Âµ ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ ÃƒÂ Ã‚Â¤Ã‹Å“ÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¹ÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', title: 'ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã…Â¾ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨', titleHi:'ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã…Â¾ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨', titleEn:'GK & Current Affairs', sub: 'GK & Current Affairs', icon: 'ÃƒÂ°Ã…Â¸Ã…â€™Ã‚Â', color: 'bg-emerald-50 text-emerald-700', topics: 'Daily updates ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ PYQs' },
  { subjectKey:'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ / ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â£', title: 'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ / ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', titleHi:'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ / ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', titleEn:'Marathi / Hindi Grammar', sub: 'Language Grammar', icon: 'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦', color: 'bg-amber-50 text-amber-700', topics: 'Rules ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Idioms ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Vocabulary' }
]

const checklistSeed = ['Read Current Affairs', 'Practice 20 Maths Questions', 'Reasoning Revision', 'Marathi Vocabulary', '1600m Running Practice']

function readLocal<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback
  try {
    const value = window.localStorage.getItem(key)
    return value ? JSON.parse(value) as T : fallback
  } catch {
    return fallback
  }
}

function writeLocal<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage may be blocked by privacy settings or unavailable in private mode.
  }
}

export default function App() {
  const [language, setLanguage] = useState<'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'English'>(() => {
    const saved = readLocal<string>('khaki-language', 'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬')
    return saved === 'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬' || saved === 'English' ? saved : 'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'
  })
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSubject, setActiveSubject] = useState(0)
  const [testOpen, setTestOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [marked, setMarked] = useState<number[]>([])
  const [seconds, setSeconds] = useState(20 * 60)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [pyqQuery, setPyqQuery] = useState('')
  const [district, setDistrict] = useState('All')
  const [checklist, setChecklist] = useState<string[]>(() => readLocal('khaki-checklist', []))
  const [testHistory, setTestHistory] = useState<{score:number; total:number}[]>(() => readLocal('khaki-tests', []))
  const [testQuestions, setTestQuestions] = useState<Question[]>(questions.slice(0,20))
  const [bookmarks, setBookmarks] = useState<number[]>(() => readLocal('khaki-question-bookmarks', []))
  const [wrongVault, setWrongVault] = useState<number[]>(() => readLocal('khaki-wrong-vault', []))
  const [readingList, setReadingList] = useState<number[]>(() => readLocal('khaki-reading-list', []))
  const [readAffairs, setReadAffairs] = useState<number[]>(() => readLocal('khaki-read-affairs', []))
  const [affairPeriod, setAffairPeriod] = useState<'Today'|'This Week'>('Today')
  const [flippedCard, setFlippedCard] = useState<number | null>(null)
  const [selectedPaper, setSelectedPaper] = useState<(typeof pyqPapers)[number] | null>(null)
  const [yearFilter, setYearFilter] = useState('All')
  const [gender, setGender] = useState<'Male'|'Female'>('Male')
  const [runTime, setRunTime] = useState('5:30')
  const [sprintTime, setSprintTime] = useState('12.0')
  const [shotDistance, setShotDistance] = useState('6.5')
  const [physicalTab, setPhysicalTab] = useState<'calculator'|'cutoff'>('calculator')
  const [physicalLanguage, setPhysicalLanguage] = useState<'English'|'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'>('English')
  const [cutOffDistrict, setCutOffDistrict] = useState('Pune City')
  const [cutOffCategory, setCutOffCategory] = useState<Category>('Open')
  const [cutOffGender, setCutOffGender] = useState<Gender>('Male')
  const [copied, setCopied] = useState(false)
  const [studyDates, setStudyDates] = useState<string[]>(() => readLocal('khaki-study-dates', []))
  const [recentSubjectQuestions, setRecentSubjectQuestions] = useState<Record<string, number[]>>(() => readLocal('khaki-recent-subject-questions', {}))

  useEffect(() => { writeLocal('khaki-checklist', checklist) }, [checklist])
  useEffect(() => { writeLocal('khaki-tests', testHistory) }, [testHistory])
  useEffect(() => { writeLocal('khaki-question-bookmarks', bookmarks) }, [bookmarks])
  useEffect(() => { writeLocal('khaki-wrong-vault', wrongVault) }, [wrongVault])
  useEffect(() => { writeLocal('khaki-reading-list', readingList) }, [readingList])
  useEffect(() => { writeLocal('khaki-read-affairs', readAffairs) }, [readAffairs])
  useEffect(() => { writeLocal('khaki-language', language) }, [language])
  useEffect(() => { writeLocal('khaki-recent-subject-questions', recentSubjectQuestions) }, [recentSubjectQuestions])

  function recordStudyActivity() {
    const today = new Date().toISOString().slice(0, 10)
    setStudyDates(dates => dates.includes(today) ? dates : [...dates, today].slice(-365))
  }

  useEffect(() => {
    if (!testOpen || submitted) return
    const timer = window.setInterval(() => {
      setElapsedSeconds(value => value + 1)
      setSeconds(value => {
        if (value <= 1) {
          window.clearInterval(timer)
          window.setTimeout(() => finishTest(), 0)
          return 0
        }
        return value - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [testOpen, submitted])

  const timeLabel = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const score = useMemo(() => testQuestions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0), [answers, testQuestions])
  const attempted = Object.keys(answers).length
  const accuracy = attempted ? Math.round((testQuestions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0) / attempted) * 100) : 0
  const avgScore = testHistory.length ? Math.round(testHistory.reduce((s, t) => s + (t.score / t.total * 100), 0) / testHistory.length) : 0

  const parseRun = (value: string) => {
    const parts = value.trim().split(':').map(Number)
    return parts.length === 2 && parts.every(Number.isFinite) ? parts[0] * 60 + parts[1] : Number(value) || 999
  }
  const runSeconds = parseRun(runTime)
  const runScore = runSeconds >= 999 ? 0 : scoreRunning(gender, runSeconds)
  const sprintSeconds = Number(sprintTime)
  const sprintScore = Number.isFinite(sprintSeconds) ? scoreSprint(gender, sprintSeconds) : 0
  const shotMetres = Number(shotDistance)
  const shotScore = Number.isFinite(shotMetres) ? scoreShot(gender, shotMetres) : 0
  const physicalScore = Math.min(50, runScore + sprintScore + shotScore)

  const cutOffRows = mhDistrictCutOffs.filter(record => record.district === cutOffDistrict && record.category === cutOffCategory && record.gender === cutOffGender)
  const districtRows = mhDistrictCutOffs.filter(record => record.district === cutOffDistrict)
  const selectedCutOff = cutOffRows[0] ?? districtRows.find(record => record.category === cutOffCategory) ?? districtRows[0]
  const safeTarget = selectedCutOff ? Math.max(selectedCutOff.total + 5, selectedCutOff.written + physicalScore + 5) : 125
  const safeWritten = Math.max(0, safeTarget - physicalScore)

  function changeGender(nextGender: Gender) {
    setGender(nextGender)
    const rules = mhPhysicalRules[nextGender]
    setRunTime(formatRunTime(rules.run.defaultSeconds))
    setSprintTime(rules.sprint.defaultSeconds.toFixed(1))
    setShotDistance(rules.shot.defaultMetres.toFixed(1))
  }

  async function shareScoreCard() {
    const text = `Mission Khaki ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â Maharashtra Police Physical Score\n${gender} | ${mhPhysicalRules[gender].run.label}: ${formatRunTime(runSeconds)} (${runScore}/20)\n100m Sprint: ${sprintTime}s (${sprintScore}/15)\nShot Put: ${shotDistance}m (${shotScore}/15)\nTotal: ${physicalScore}/50`
    try {
      if (navigator.share) await navigator.share({ title: 'Mission Khaki Physical Score', text })
      else await navigator.clipboard.writeText(text)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // User cancelled native share or clipboard access was unavailable.
    }
  }

  function finishTest() {
    if (submitted) return
    const finalScore = testQuestions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0)
    const wrongIds = testQuestions.filter((q, i) => answers[i] != null && answers[i] !== q.answer).map(q => q.id)
    setWrongVault(v => Array.from(new Set([...v, ...wrongIds])))
    setTestHistory(h => [{ score: finalScore, total: testQuestions.length }, ...h].slice(0, 20))
    recordStudyActivity()
    setSubmitted(true)
    setTestOpen(false)
  }

  function startTest() {
    const shuffled = [...questions].sort(() => Math.random() - 0.5)
    const selected = shuffled.slice(0, Math.min(20, shuffled.length))
    setTestQuestions(selected)
    setTestOpen(true)
    setSubmitted(false)
    setCurrent(0)
    setAnswers({})
    setMarked([])
    setElapsedSeconds(0)
    setSeconds(selected.length * 60)
  }

  function startSubject(subject: string) {
    const pool = questions.filter(q => q.subject === subject)
    const recent = recentSubjectQuestions[subject] ?? []
    const unseen = pool.filter(q => !recent.includes(q.id))
    const source = unseen.length >= 3 ? unseen : pool
    const selected = [...source].sort(() => Math.random() - 0.5).slice(0, Math.min(3, source.length))
    setRecentSubjectQuestions(previous => {
      const combined = [...(previous[subject] ?? []), ...selected.map(q => q.id)]
      return { ...previous, [subject]: combined.filter((id, index) => combined.indexOf(id) === index).slice(-9) }
    })
    setTestQuestions(selected)
    setTestOpen(true)
    setSubmitted(false)
    setCurrent(0)
    setAnswers({})
    setMarked([])
    setElapsedSeconds(0)
    setSeconds(selected.length * 60)
  }

  function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

  const todayKey = new Date().toISOString().slice(0, 10)
  const streak = (() => {
    const dateSet = new Set(studyDates)
    let count = 0
    const cursor = new Date(`${todayKey}T12:00:00`)
    for (; count < 365; count++) {
      const key = cursor.toISOString().slice(0, 10)
      if (!dateSet.has(key)) break
      cursor.setDate(cursor.getDate() - 1)
    }
    return count
  })()

  function questionText(question: Question) {
    if (language === 'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬') return question.qHi
    if (language === 'English') return question.qEn
    return question.qMr
  }

  function questionOptions(question: Question) {
    if (language === 'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬') return question.optionsHi
    if (language === 'English') return question.optionsEn
    return question.optionsMr
  }

  function questionExplanation(question: Question) {
    if (language === 'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬') return question.explanationHi
    if (language === 'English') return question.explanationEn
    return question.explanationMr
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="container-app flex h-16 items-center justify-between">
          <button onClick={() => scrollTo('home')} className="flex items-center gap-2 text-left">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy text-amber"><Shield size={23} /></span>
            <span><b className="block leading-4 text-navy">MISSION KHAKI</b><small className="text-[10px] font-bold tracking-[.16em] text-gold">POLICE BHARTI</small></span>
          </button>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 lg:flex">
            <button onClick={() => scrollTo('study')} className="hover:text-navy">Study</button>
            <button onClick={() => scrollTo('mock')} className="hover:text-navy">Mock Tests</button>
            <button onClick={() => scrollTo('pyq')} className="hover:text-navy">PYQs</button>
            <button onClick={() => scrollTo('physical-explorer')} className="hover:text-navy">Physical</button>
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded-lg border border-slate-200 p-1 sm:flex">
              <Languages size={15} className="ml-1 text-slate-400" />
              {['ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', 'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬', 'English'].map(l => <button key={l} onClick={() => setLanguage(l as 'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'English')} className={`rounded-md px-2 py-1 text-xs ${language === l ? 'bg-navy text-white' : 'text-slate-600'}`}>{l}</button>)}
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border lg:hidden" aria-label="Menu">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <div className="border-t bg-white p-4 lg:hidden"><div className="grid gap-2">{[['Study','study'],['Mock Tests','mock'],['PYQs','pyq'],['Physical','physical-explorer']].map(([n,id]) => <button key={id} onClick={() => scrollTo(id)} className="rounded-lg px-3 py-3 text-left font-semibold">{n}</button>)}</div><div className="mt-3 flex items-center gap-2 border-t pt-3"><Languages size={16} className="text-slate-400" />{['ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬','ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬','English'].map(l => <button key={l} onClick={()=>setLanguage(l as 'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'|'English')} className={`flex-1 rounded-lg px-2 py-2 text-xs font-bold ${language===l?'bg-navy text-white':'bg-slate-100 text-slate-600'}`}>{l}</button>)}</div></div>}
      </header>

      <main>
        <section id="home" className="hero-pattern overflow-hidden text-white">
          <div className="container-app grid min-h-[520px] items-center gap-10 py-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-amber"><span className="h-2 w-2 rounded-full bg-amber"></span> Maharashtra Police Bharti 2026</div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¶ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€œÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬: ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¸ ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬â€œÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¤Ã‚Â¾, ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¥Ã…â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¿ ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â° GK ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã…Â¡ ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬.</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button onClick={startTest} className="btn-primary"><Play size={18} fill="currentColor" /> Start Free Mock Test</button><button onClick={() => scrollTo('study')} className="btn-secondary"><BookOpen size={18} /> Explore Study Notes</button></div>
            </div>
            <div className="relative hidden lg:block"><div className="absolute -inset-6 rounded-full bg-amber/10 blur-3xl"></div><div className="relative ml-auto w-[390px] rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur"><div className="flex items-center justify-between"><div><p className="text-xs text-slate-300">ÃƒÂ Ã‚Â¤Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â°ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â¶</p><p className="mt-1 text-2xl font-bold">Daily Practice</p></div><span className="grid h-12 w-12 place-items-center rounded-full bg-amber text-navy"><Target /></span></div><div className="mt-6 grid grid-cols-3 gap-3">{[['ÃƒÂ¢Ã…â€œÃ¢â‚¬Å“','8/10','MCQs'],['ÃƒÂ¢Ã…â€™Ã‚Â','4 ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¸','Study'],['ÃƒÂ°Ã…Â¸Ã¢â‚¬ÂÃ‚Â¥','12','Streak']].map(([x,a,b])=> <div key={b} className="rounded-xl bg-white/10 p-3 text-center"><b className="text-amber">{x}</b><p className="mt-1 text-lg font-bold">{a}</p><small className="text-slate-400">{b}</small></div>)}</div></div></div>
          </div>
          <div className="border-t border-white/10 bg-navy/30"><div className="container-app grid grid-cols-2 gap-px sm:grid-cols-4">{[['50+','Mock Tests'],['ÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬','Current Affairs'],['500+','PYQ Questions'],['100%','Physical Guide']].map(([n,l])=> <div key={l} className="border-white/10 px-3 py-5 text-center sm:border-r"><b className="text-xl text-amber sm:text-2xl">{n}</b><p className="mt-1 text-xs text-slate-300">{l}</p></div>)}</div></div>
        </section>

        <section id="study" className="container-app py-16">
          <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Smart Learning</p><h2 className="section-title">Subject-wise Study Hub</h2></div><button className="hidden text-sm font-bold text-royal sm:block">View all subjects ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢</button></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{subjectCards.map((s,i)=><button key={s.title} onClick={()=>{setActiveSubject(i); startSubject(s.subjectKey)}} className={`card p-5 text-left transition hover:-translate-y-1 ${activeSubject===i?'ring-2 ring-amber':''}`}><span className={`grid h-12 w-12 place-items-center rounded-xl text-xl font-bold ${s.color}`}>{s.icon}</span><h3 className="mt-5 font-extrabold text-navy">{language==='ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?s.titleHi:language==='English'?s.titleEn:s.title}</h3><p className="text-xs text-slate-500">{language==='English'?s.sub:s.sub}</p><p className="mt-4 text-xs font-semibold text-slate-600">{s.topics}</p></button>)}</div>
        </section>

        <section id="mock" className="bg-white py-16">
          <div className="container-app grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">CBT Exam Arena</p><h2 className="section-title">Real exam experience. <span className="text-gold">Instant analysis.</span></h2><p className="mt-4 max-w-lg leading-7 text-slate-600">Timed 20-question mini mock with question palette, review marking and complete answer key.</p><div className="mt-6 flex gap-3"><button onClick={startTest} className="btn-primary"><Play size={17}/> Start Free Test</button><button onClick={()=>scrollTo('dashboard')} className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-navy">View Progress</button></div></div>
          <div className="card overflow-hidden"><div className="flex items-center justify-between border-b px-5 py-4"><div><p className="text-xs text-slate-500">Mini Mock Test</p><b>Police Bharti Practice Set</b></div><span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600"><Clock3 className="mr-1 inline" size={15}/>20:00</span></div><div className="grid grid-cols-5 gap-2 p-5">{Array.from({length:20}).map((_,i)=><span key={i} className={`grid h-10 place-items-center rounded-lg text-sm font-bold ${i<3?'bg-emerald-500 text-white':i===4?'bg-violet-100 text-violet-700':'bg-slate-100 text-slate-500'}`}>{i+1}</span>)}</div></div></div>
        </section>

        <section id="pyq-hub" className="container-app py-16"><div><div className="mb-8"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Complete PYQ Hub</p><h2 className="section-title">District / Unit Wise Previous Papers</h2></div><div className="card p-5"><div className="mb-5 grid gap-3 sm:grid-cols-3"><input value={pyqQuery} onChange={e=>setPyqQuery(e.target.value)} placeholder="Search paper or unit" className="rounded-xl border p-3 text-sm"/><select value={district} onChange={e=>setDistrict(e.target.value)} className="rounded-xl border p-3 text-sm"><option>All</option>{[...new Set(pyqPapers.map(p=>p.district))].map(d=><option key={d}>{d}</option>)}</select><select value={yearFilter} onChange={e=>setYearFilter(e.target.value)} className="rounded-xl border p-3 text-sm"><option>All</option>{[...new Set(pyqPapers.map(p=>String(p.year)))].map(y=><option key={y}>{y}</option>)}</select></div><div className="grid gap-3 md:grid-cols-2">{pyqPapers.filter(p=>(district==='All'||p.district===district)&&(yearFilter==='All'||String(p.year)===yearFilter)&&`${p.title} ${p.unit}`.toLowerCase().includes(pyqQuery.toLowerCase())).map(p=><article key={p.id} className="rounded-xl border border-slate-200 p-4"><div className="flex items-start justify-between"><div><span className="text-xs font-bold text-gold">{p.year} ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ {p.set}</span><h3 className="mt-1 font-extrabold text-navy">{p.title}</h3><p className="mt-1 text-xs text-slate-500">{p.unit} ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ {p.size}</p></div><span className="rounded-lg bg-red-50 px-2 py-1 text-xs font-bold text-red-600">PDF</span></div><div className="mt-4 flex gap-2"><button onClick={()=>setSelectedPaper(p)} className="rounded-lg border px-3 py-2 text-xs font-bold text-navy">View Solved</button>{isConfiguredUrl(siteConfig.pdfDownloadUrl) ? <a href={siteConfig.pdfDownloadUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white"><Download className="mr-1 inline" size={14}/>Download</a> : <button disabled title="PDF download link can be configured in siteConfig.ts" className="rounded-lg bg-slate-300 px-3 py-2 text-xs font-bold text-slate-600">PDF Soon</button>}</div></article>)}</div></div></div>
        </section>

        <section id="physical" className="bg-navy py-16 text-white"><div className="container-app"><div className="mb-8"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-amber">ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã‹â€ ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬</p><h2 className="text-3xl font-extrabold">Physical Test Standards</h2></div><div className="grid gap-4 md:grid-cols-3">{[
          {title:'Running',male:'1600m ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 5 min 30 sec',female:'800m ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 4 min 10 sec',icon:'ÃƒÂ°Ã…Â¸Ã‚ÂÃ†â€™'},
          {title:'Sprint / 100m',male:'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°. 1',female:'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°. 1',icon:'ÃƒÂ¢Ã…Â¡Ã‚Â¡'},
          {title:'Shot Put',male:'7.26 kg ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 6.00 m',female:'4 kg ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ 4.50 m',icon:'ÃƒÂ¢Ã¢â‚¬â€Ã¢â‚¬Â°'}
        ].map(x=> <div key={x.title} className="rounded-2xl border border-white/10 bg-white/5 p-5"><span className="text-3xl">{x.icon}</span><h3 className="mt-4 text-lg font-bold">{x.title}</h3><div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-xl bg-white/10 p-3"><small className="text-slate-400">Male</small><p className="mt-1 text-sm font-bold text-amber">{x.male}</p></div><div className="rounded-xl bg-white/10 p-3"><small className="text-slate-400">Female</small><p className="mt-1 text-sm font-bold text-amber">{x.female}</p></div></div></div>)}</div></div></section>

        <section id="dashboard" className="container-app grid gap-6 py-16 lg:grid-cols-[.55fr_1.45fr]"><div className="card p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">My Dashboard</p><h2 className="mt-2 text-xl font-extrabold text-navy">Preparation Progress</h2><div className="mt-6 grid grid-cols-3 gap-2"><div className="rounded-xl bg-blue-50 p-3 text-center"><Trophy className="mx-auto text-royal" size={20}/><b className="mt-2 block text-lg">{testHistory.length}</b><small className="text-slate-500">Tests</small></div><div className="rounded-xl bg-amber-50 p-3 text-center"><BarChart3 className="mx-auto text-gold" size={20}/><b className="mt-2 block text-lg">{avgScore}%</b><small className="text-slate-500">Average</small></div><div className="rounded-xl bg-red-50 p-3 text-center"><Flame className="mx-auto text-red-500" size={20}/><b className="mt-2 block text-lg">{streak}</b><small className="text-slate-500">Streak</small></div></div></div><div className="card p-6"><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">Daily Target</p><h2 className="mt-1 text-xl font-extrabold text-navy">Today's Study Checklist</h2></div><span className="text-sm font-bold text-gold">{checklist.length}/{checklistSeed.length}</span></div><div className="grid gap-2 sm:grid-cols-2">{checklistSeed.map(item=> <button key={item} onClick={()=>{setChecklist(c=>c.includes(item)?c.filter(x=>x!==item):[...c,item]);recordStudyActivity()}} className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm ${checklist.includes(item)?'border-emerald-200 bg-emerald-50 text-emerald-800':'border-slate-200 text-slate-700'}`}><span className={`grid h-5 w-5 place-items-center rounded-md border ${checklist.includes(item)?'border-emerald-500 bg-emerald-500 text-white':'bg-white'}`}>{checklist.includes(item)&&<Check size={14}/>}</span>{item}</button>)}</div></div></section>

        <section id="resources" className="container-app py-16"><div className="mb-8"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Student Study Tools</p><h2 className="section-title">ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ ÃƒÂ Ã‚Â¤Ã‚Âµ ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯</h2></div><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{booksAndResources.map(book=> <article key={book.id} className="card p-5"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-royal">{book.subject}</span><h3 className="mt-4 font-extrabold text-navy">{book.title}</h3><p className="mt-1 text-xs text-slate-500">{book.author}</p><p className="mt-3 text-sm leading-6 text-slate-600">{book.why}</p><div className="mt-4 flex flex-wrap gap-2">{book.chapters.map(ch=><span key={ch} className="rounded-md bg-amber-50 px-2 py-1 text-xs font-bold text-gold">{ch}</span>)}</div><button onClick={()=>setReadingList(list=>list.includes(book.id)?list.filter(id=>id!==book.id):[...list,book.id])} className={`mt-5 w-full rounded-xl border px-3 py-2 text-sm font-bold ${readingList.includes(book.id)?'border-emerald-300 bg-emerald-50 text-emerald-700':'border-slate-200 text-navy'}`}>{readingList.includes(book.id)?'ÃƒÂ¢Ã…â€œÃ¢â‚¬Å“ Added to Reading List':'Bookmark to Reading List'}</button></article>)}</div></section>

        <section className="bg-white py-16"><div className="container-app grid gap-6 lg:grid-cols-[1fr_1fr]"><div className="card p-6"><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">Daily Capsule</p><h2 className="mt-1 text-xl font-extrabold text-navy">Current Affairs One-Liners</h2></div><div className="flex gap-1">{(['Today','This Week'] as const).map(p=><button key={p} onClick={()=>setAffairPeriod(p)} className={`rounded-lg px-3 py-2 text-xs font-bold ${affairPeriod===p?'bg-navy text-white':'bg-slate-100 text-slate-600'}`}>{p}</button>)}</div></div><div className="mt-5 space-y-3">{currentAffairs.filter(a=>a.period===affairPeriod).map(a=><div key={a.id} className={`flex items-start gap-3 rounded-xl border p-3 ${readAffairs.includes(a.id)?'border-emerald-200 bg-emerald-50':'border-slate-200'}`}><button onClick={()=>setReadAffairs(ids=>ids.includes(a.id)?ids.filter(id=>id!==a.id):[...ids,a.id])} className={`mt-1 grid h-5 w-5 flex-none place-items-center rounded border ${readAffairs.includes(a.id)?'border-emerald-500 bg-emerald-500 text-white':'bg-white'}`}>{readAffairs.includes(a.id)&&<Check size={13}/>}</button><div><span className="text-xs font-bold text-gold">{a.category}</span><p className="mt-1 text-sm leading-6 text-slate-700">{a.text}</p></div></div>)}</div></div><div className="card p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">5-Minute Revision</p><h2 className="mt-1 text-xl font-extrabold text-navy">Flip Flashcards</h2><div className="mt-5 grid grid-cols-2 gap-3">{flashcards.map(card=><button key={card.id} onClick={()=>setFlippedCard(flip=>flip===card.id?null:card.id)} className="min-h-36 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition hover:border-amber"><span className="text-xs font-bold text-gold">{card.category}</span><p className="mt-3 text-sm font-extrabold text-navy">{flippedCard===card.id?card.back:card.front}</p><small className="mt-4 block text-slate-400">Tap to {flippedCard===card.id?'show front':'flip'}</small></button>)}</div></div></div></section>

        <section className="container-app py-16"><div className="grid gap-6 lg:grid-cols-2"><div className="card p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">Weak Areas</p><h2 className="mt-1 text-xl font-extrabold text-navy">Wrong Answer & Bookmark Vault</h2><p className="mt-3 text-sm text-slate-600">Wrong answers are saved automatically after submission. Saved bookmarks: {bookmarks.length} ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ Weak questions: {wrongVault.length}</p><button onClick={()=>{const weak=questions.filter(q=>wrongVault.includes(q.id)||bookmarks.includes(q.id));if(weak.length){setTestQuestions(weak);setTestOpen(true);setSubmitted(false);setCurrent(0);setAnswers({});setMarked([]);setElapsedSeconds(0);setSeconds(weak.length*60)}}} className="btn-primary mt-5">Re-practice Weak Area</button></div><div className="card p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">Physical Calculator</p><h2 className="mt-1 text-xl font-extrabold text-navy">ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã‹â€ ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â /50</h2><div className="mt-5 grid grid-cols-2 gap-3"><select value={gender} onChange={e=>setGender(e.target.value as 'Male'|'Female')} className="rounded-lg border p-3 text-sm"><option>Male</option><option>Female</option></select><input value={runTime} onChange={e=>setRunTime(e.target.value)} placeholder="Run 5:30" className="rounded-lg border p-3 text-sm"/><input value={sprintTime} onChange={e=>setSprintTime(e.target.value)} placeholder="100m seconds" className="rounded-lg border p-3 text-sm"/><input value={shotDistance} onChange={e=>setShotDistance(e.target.value)} placeholder="Shot Put metres" className="rounded-lg border p-3 text-sm"/></div><div className="mt-5 rounded-xl bg-navy p-5 text-center text-white"><span className="text-xs text-slate-300">Estimated Physical Score</span><b className="block text-4xl text-amber">{physicalScore}/50</b></div></div></div></section>

        <section id="physical-explorer" className="container-app py-16"><div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Maharashtra Police Physical Guide</p><h2 className="section-title">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¥Ã…â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¤Ã‚Â° ÃƒÂ Ã‚Â¤Ã‚Âµ ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã…Â¸-ÃƒÂ Ã‚Â¤Ã¢â‚¬ËœÃƒÂ Ã‚Â¤Ã‚Â«':'Physical Marks Calculator & District Cut-Offs'}</h2></div><div className="flex rounded-xl border border-slate-200 bg-white p-1">{(['English','ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'] as const).map(l=><button key={l} onClick={()=>setPhysicalLanguage(l)} className={`rounded-lg px-3 py-2 text-xs font-bold ${physicalLanguage===l?'bg-navy text-white':'text-slate-600'}`}>{l}</button>)}</div></div>

        <div className="card overflow-hidden"><div className="flex border-b border-slate-200 px-4 pt-3"><button onClick={()=>setPhysicalTab('calculator')} className={`border-b-2 px-4 py-3 text-sm font-bold ${physicalTab==='calculator'?'border-amber text-navy':'border-transparent text-slate-500'}`}>{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¤Ã‚Â°':'Marks Calculator'}</button><button onClick={()=>setPhysicalTab('cutoff')} className={`border-b-2 px-4 py-3 text-sm font-bold ${physicalTab==='cutoff'?'border-amber text-navy':'border-transparent text-slate-500'}`}>{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã…â€œÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã…Â¸-ÃƒÂ Ã‚Â¤Ã¢â‚¬ËœÃƒÂ Ã‚Â¤Ã‚Â«':'District Cut-Offs'}</button></div>

        {physicalTab==='calculator' ? <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_.65fr]"><div><div className="mb-5 flex items-center justify-between"><p className="text-sm font-extrabold text-navy">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬â€ ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¤Ã‚Â¾':'Select Candidate'}</p><div className="flex rounded-xl bg-slate-100 p-1">{(['Male','Female'] as const).map(g=><button key={g} onClick={()=>changeGender(g)} className={`rounded-lg px-4 py-2 text-xs font-bold ${gender===g?'bg-navy text-white':'text-slate-600'}`}>{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?g==='Male'?'ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·':'ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¾':g}</button>)}</div></div>

        <div className="grid gap-5"><div className="rounded-xl border border-slate-200 p-4"><div className="flex items-end justify-between gap-3"><div><p className="text-sm font-bold text-navy">{mhPhysicalRules[gender].run.label}</p><p className="mt-1 text-xs text-slate-500">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â³ mm:ss ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡':'Time in mm:ss'}</p></div><input aria-label="Running time" value={runTime} onChange={e=>setRunTime(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-center text-lg font-extrabold text-navy" /></div><input aria-label="Running seconds slider" type="range" min={mhPhysicalRules[gender].run.minSeconds} max={mhPhysicalRules[gender].run.maxSeconds} value={Math.min(mhPhysicalRules[gender].run.maxSeconds,Math.max(mhPhysicalRules[gender].run.minSeconds,runSeconds<999?runSeconds:mhPhysicalRules[gender].run.defaultSeconds))} onChange={e=>setRunTime(formatRunTime(Number(e.target.value)))} className="mt-4 w-full accent-amber"/><div className="mt-2 flex justify-between text-xs text-slate-400"><span>{formatRunTime(mhPhysicalRules[gender].run.minSeconds)}</span><b className="text-gold">{runScore}/20</b><span>{formatRunTime(mhPhysicalRules[gender].run.maxSeconds)}</span></div></div>

        <div className="rounded-xl border border-slate-200 p-4"><div className="flex items-end justify-between gap-3"><div><p className="text-sm font-bold text-navy">{mhPhysicalRules[gender].sprint.label}</p><p className="mt-1 text-xs text-slate-500">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â³ ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¤':'Time in seconds'}</p></div><input aria-label="Sprint seconds" type="number" step="0.01" value={sprintTime} onChange={e=>setSprintTime(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-center text-lg font-extrabold text-navy" /></div><input aria-label="Sprint seconds slider" type="range" min={mhPhysicalRules[gender].sprint.minSeconds} max={mhPhysicalRules[gender].sprint.maxSeconds} step="0.1" value={Number(sprintTime)||mhPhysicalRules[gender].sprint.defaultSeconds} onChange={e=>setSprintTime(Number(e.target.value).toFixed(1))} className="mt-4 w-full accent-amber"/><div className="mt-2 flex justify-between text-xs text-slate-400"><span>{mhPhysicalRules[gender].sprint.minSeconds}s</span><b className="text-gold">{sprintScore}/15</b><span>{mhPhysicalRules[gender].sprint.maxSeconds}s</span></div></div>

        <div className="rounded-xl border border-slate-200 p-4"><div className="flex items-end justify-between gap-3"><div><p className="text-sm font-bold text-navy">{mhPhysicalRules[gender].shot.label}</p><p className="mt-1 text-xs text-slate-500">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â° ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡':'Distance in metres'}</p></div><input aria-label="Shot put metres" type="number" step="0.1" value={shotDistance} onChange={e=>setShotDistance(e.target.value)} className="w-24 rounded-lg border border-slate-300 px-3 py-2 text-center text-lg font-extrabold text-navy" /></div><input aria-label="Shot put distance slider" type="range" min={mhPhysicalRules[gender].shot.minMetres} max={mhPhysicalRules[gender].shot.maxMetres} step="0.1" value={Number(shotDistance)||mhPhysicalRules[gender].shot.defaultMetres} onChange={e=>setShotDistance(Number(e.target.value).toFixed(1))} className="mt-4 w-full accent-amber"/><div className="mt-2 flex justify-between text-xs text-slate-400"><span>{mhPhysicalRules[gender].shot.minMetres}m</span><b className="text-gold">{shotScore}/15</b><span>{mhPhysicalRules[gender].shot.maxMetres}m</span></div></div></div></div>

        <aside className="rounded-2xl bg-navy p-5 text-white sm:p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-amber">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã‹â€ ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£':'Your Physical Score'}</p><div className="mt-3 flex items-end justify-between"><b className="text-5xl text-amber">{physicalScore}</b><span className="mb-2 text-lg text-slate-300">/50</span></div><div className="mt-5 h-3 overflow-hidden rounded-full bg-white/15"><div className="h-full rounded-full bg-amber transition-all duration-300" style={{width:`${physicalScore*2}%`}} /></div><div className="mt-6 grid grid-cols-3 gap-2">{[[mhPhysicalRules[gender].run.label,runScore,20],[mhPhysicalRules[gender].sprint.label,sprintScore,15],[mhPhysicalRules[gender].shot.label,shotScore,15]].map(([label,marks,max])=><div key={String(label)} className="rounded-xl bg-white/10 p-3 text-center"><small className="block h-8 text-[10px] text-slate-300">{String(label)}</small><b className="mt-1 block text-lg text-amber">{String(marks)}</b><small className="text-slate-400">/{String(max)}</small></div>)}</div><button onClick={shareScoreCard} className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-amber px-4 py-3 text-sm font-extrabold text-navy"><Share2 size={17}/>{copied?(physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â°ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡':'Copied!'):(physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¹ÃƒÂ Ã‚Â¤Ã‚Â° ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Â°ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ / ÃƒÂ Ã‚Â¤Ã‚Â¶ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â°':'Share / Copy Score')}</button><p className="mt-4 text-xs leading-5 text-slate-400">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã†â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â° ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾.':'Please verify final rules in the official recruitment notice.'}</p></aside></div>

        : <div className="p-4 sm:p-6"><div className="mb-5 grid gap-3 sm:grid-cols-3"><select value={cutOffDistrict} onChange={e=>setCutOffDistrict(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-navy"><option>Pune City</option><option>Mumbai City</option><option>Thane City</option><option>Nagpur City</option><option>Nashik Rural</option><option>Chhatrapati Sambhajinagar</option><option>Kolhapur</option></select><select value={cutOffCategory} onChange={e=>setCutOffCategory(e.target.value as Category)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-navy"><option>Open</option><option>OBC</option><option>SC</option><option>ST</option><option>EWS</option><option>NT</option></select><select value={cutOffGender} onChange={e=>setCutOffGender(e.target.value as Gender)} className="rounded-xl border border-slate-200 px-3 py-3 text-sm font-semibold text-navy"><option>Male</option><option>Female</option></select></div>

        {selectedCutOff ? <><div className="mb-5 grid gap-3 sm:grid-cols-3">{[[physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬â€œÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£':'Written Marks',selectedCutOff.written,'Written'],[physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¥Ã…â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã…Â¸-ÃƒÂ Ã‚Â¤Ã¢â‚¬ËœÃƒÂ Ã‚Â¤Ã‚Â«':'Physical Cut-Off',selectedCutOff.physical,'Physical'],[physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â£ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã…Â¸-ÃƒÂ Ã‚Â¤Ã¢â‚¬ËœÃƒÂ Ã‚Â¤Ã‚Â«':'Total Cut-Off',selectedCutOff.total,'Total']].map(([label,value,kind])=><div key={String(kind)} className="rounded-xl border border-slate-200 bg-slate-50 p-4"><p className="text-xs text-slate-500">{String(label)}</p><b className="mt-1 block text-2xl text-navy">{String(value)}</b></div>)}</div>
        <div className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 sm:p-5"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-gold">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'Safe Target Score':'Target Safe Score'}</p><p className="mt-1 text-sm text-slate-600">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¥Ã…â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â° ÃƒÂ Ã‚Â¤Ã‚Â¶ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â«ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¸':'Recommended using your current physical score'}</p></div><b className="text-3xl text-navy">{safeTarget}<small className="text-sm text-slate-500"> / 150+</small></b></div><p className="mt-3 text-sm text-slate-700">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?`ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯: ÃƒÂ Ã‚Â¤Ã‚Â­ÃƒÂ Ã‚Â¥Ã…â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ${physicalScore} + ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬â€œÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¨ ${safeWritten}`:`Safe target: Physical ${physicalScore} + Written at least ${safeWritten}`}</p></div>

        <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead><tr className="border-b bg-slate-50 text-xs uppercase text-slate-500"><th className="p-3">District</th><th className="p-3">Category</th><th className="p-3">Gender</th><th className="p-3">Written</th><th className="p-3">Physical</th><th className="p-3">Total</th></tr></thead><tbody>{(cutOffRows.length?cutOffRows:districtRows).map(row=><tr key={`${row.district}-${row.category}-${row.gender}`} className="border-b last:border-0"><td className="p-3 font-bold text-navy">{row.district}</td><td className="p-3">{row.category}</td><td className="p-3">{row.gender}</td><td className="p-3">{row.written}</td><td className="p-3">{row.physical}</td><td className="p-3 font-extrabold text-gold">{row.total}</td></tr>)}</tbody></table></div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">{[ ['Written',selectedCutOff.written],['Physical',selectedCutOff.physical],['Total',selectedCutOff.total] ].map(([label,value])=>{const numeric=Number(value);return <div key={String(label)}><div className="mb-2 flex justify-between text-xs"><b className="text-navy">{String(label)}</b><span className="text-slate-500">{numeric}</span></div><div className="h-3 overflow-hidden rounded-full bg-slate-100"><div className="h-full rounded-full bg-amber" style={{width:`${Math.min(100,numeric/(label==='Total'?150:label==='Written'?100:50)*100)}%`}} /></div></div>})}</div>
        <p className="mt-5 text-xs leading-5 text-slate-500">{physicalLanguage==='ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬'?'ÃƒÂ Ã‚Â¤Ã…Â¸ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã‚Âª: ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ ÃƒÂ Ã‚Â¤Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¡ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¥ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬â€ÃƒÂ Ã‚Â¤Ã‚Â¦ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¶ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã‚Â¹ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â¤; ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã†â€™ÃƒÂ Ã‚Â¤Ã‚Â¤ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã…Â¸-ÃƒÂ Ã‚Â¤Ã¢â‚¬ËœÃƒÂ Ã‚Â¤Ã‚Â«ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬ÃƒÂ Ã‚Â¤Ã‚Â¨ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â§ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã…Â¡ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â¾ ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚ÂªÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¤Ã‚Â¾.':'Historical mock figures shown for preparation guidance only. Verify official recruitment notices for exact cut-offs.'}</p></> : <p className="py-10 text-center text-slate-500">No cut-off record found for this selection.</p>}</div>}</div></section>
      </main>

      {testOpen && !submitted && <div className="fixed inset-0 z-50 flex bg-navy/70 p-0 backdrop-blur-sm sm:p-4"><div className="m-auto flex h-full max-h-[760px] w-full max-w-5xl flex-col overflow-hidden bg-slate-50 sm:h-[92vh] sm:rounded-2xl"><header className="flex h-16 items-center justify-between border-b bg-white px-4 sm:px-6"><div><p className="text-xs text-slate-500">Mini Mock Test ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ {testQuestions.length} Questions</p><b className="text-navy">Mission Khaki CBT</b></div><div className="flex items-center gap-3"><span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600"><Clock3 className="mr-1 inline" size={16}/>{timeLabel}</span><button onClick={()=>setTestOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg border"><X size={18}/></button></div></header><div className="grid min-h-0 flex-1 lg:grid-cols-[1fr_260px]"><section className="overflow-y-auto p-4 sm:p-7"><div className="mb-5 flex items-center justify-between"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-royal">{testQuestions[current]?.subject}</span><span className="text-sm text-slate-500">Question {current+1} of {testQuestions.length}</span></div><h2 className="text-lg font-bold leading-8 text-navy sm:text-xl">{questionText(testQuestions[current]!)}</h2><div className="mt-6 grid gap-3">{questionOptions(testQuestions[current]!).map((o,i)=><button key={o} onClick={()=>setAnswers(a=>({...a,[current]:i}))} className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${answers[current]===i?'border-amber bg-amber-50 text-navy':'border-slate-200 bg-white hover:border-blue-300'}`}><span className={`grid h-8 w-8 flex-none place-items-center rounded-full border text-xs ${answers[current]===i?'border-amber bg-amber text-navy':'bg-slate-50'}`}>{String.fromCharCode(65+i)}</span>{o}</button>)}</div><button onClick={()=>setMarked(m=>m.includes(current)?m.filter(v=>v!==current):[...m,current])} className="mt-5 text-xs font-bold text-violet-700">{marked.includes(current)?'ÃƒÂ¢Ã…â€œÃ¢â‚¬Å“ Marked for Review':'ÃƒÂ¢Ã‹Å“Ã¢â‚¬Â  Mark for Review'}</button><button onClick={()=>{const id=testQuestions[current]?.id;if(id!=null)setBookmarks(ids=>ids.includes(id)?ids.filter(x=>x!==id):[...ids,id])}} className="ml-4 mt-5 text-xs font-bold text-gold">{testQuestions[current] && bookmarks.includes(testQuestions[current].id)?'ÃƒÂ¢Ã‹Å“Ã¢â‚¬Â¦ Saved':'ÃƒÂ¢Ã‹Å“Ã¢â‚¬Â  Bookmark Question'}</button></section><aside className="hidden border-l bg-white p-5 lg:block"><b className="text-sm text-navy">Question Palette</b><div className="mt-4 grid grid-cols-5 gap-2">{testQuestions.map((_,i)=><button key={i} onClick={()=>setCurrent(i)} className={`h-9 rounded-lg text-xs font-bold ${current===i?'ring-2 ring-navy':answers[i]!=null?'bg-emerald-500 text-white':marked.includes(i)?'bg-violet-500 text-white':'bg-slate-100 text-slate-600'}`}>{i+1}</button>)}</div><div className="mt-5 space-y-2 text-xs text-slate-500"><p><span className="mr-2 inline-block h-3 w-3 rounded bg-emerald-500"></span>Answered</p><p><span className="mr-2 inline-block h-3 w-3 rounded bg-violet-500"></span>Marked</p><p><span className="mr-2 inline-block h-3 w-3 rounded bg-slate-200"></span>Unanswered</p></div></aside></div><footer className="flex h-16 items-center justify-between border-t bg-white px-4 sm:px-6"><button disabled={current===0} onClick={()=>setCurrent(c=>c-1)} className="rounded-lg border px-3 py-2 text-sm font-bold disabled:opacity-40"><ChevronLeft className="inline" size={16}/> Prev</button><button onClick={finishTest} className="rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white">Submit Test</button><button disabled={current===testQuestions.length-1} onClick={()=>setCurrent(c=>c+1)} className="rounded-lg border px-3 py-2 text-sm font-bold disabled:opacity-40">Next <ChevronRight className="inline" size={16}/></button></footer></div></div>}

      {selectedPaper && <div className="fixed inset-0 z-[60] overflow-y-auto bg-navy/75 p-4 backdrop-blur-sm"><div className="mx-auto max-w-2xl rounded-2xl bg-white p-5 sm:p-7"><div className="flex items-start justify-between"><div><p className="text-xs font-bold text-gold">Solved Paper ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¢ {selectedPaper.year}</p><h2 className="mt-1 text-xl font-extrabold text-navy">{selectedPaper.title}</h2></div><button onClick={()=>setSelectedPaper(null)} className="grid h-9 w-9 place-items-center rounded-lg border"><X size={18}/></button></div><div className="mt-5 space-y-3">{selectedPaper.questions.map((item,i)=><div key={i} className="rounded-xl border border-slate-200 p-4"><b className="text-sm text-navy">{i+1}. {item.q}</b><p className="mt-2 text-sm text-emerald-700"><b>ÃƒÂ Ã‚Â¤Ã¢â‚¬Â°ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â°:</b> {item.answer}</p><p className="mt-1 text-xs text-slate-500">{item.explanation}</p></div>)}</div></div></div>}

      {submitted && <div className="fixed inset-0 z-50 overflow-y-auto bg-navy/75 p-3 backdrop-blur-sm sm:p-6"><div className="mx-auto my-4 max-w-3xl overflow-hidden rounded-2xl bg-slate-50"><div className="hero-pattern p-6 text-center text-white"><GraduationCap className="mx-auto text-amber" size={36}/><h2 className="mt-2 text-2xl font-extrabold">Test Report</h2><p className="text-sm text-slate-300">Practice makes a police officer stronger</p></div><div className="grid grid-cols-3 gap-2 p-4 sm:gap-4 sm:p-6"><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-navy">{score}/{testQuestions.length}</b><p className="mt-1 text-xs text-slate-500">Total Score</p></div><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-emerald-600">{accuracy}%</b><p className="mt-1 text-xs text-slate-500">Accuracy</p></div><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-gold">{Math.floor(elapsedSeconds/60)}m</b><p className="mt-1 text-xs text-slate-500">Time Taken</p></div></div><div className="max-h-[360px] overflow-y-auto px-4 pb-4 sm:px-6"><h3 className="mb-3 font-extrabold text-navy">Answer Key & Explanations</h3>{testQuestions.map((q,i)=><div key={i} className="mb-3 rounded-xl border border-slate-200 bg-white p-4"><div className="flex gap-2"><span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${answers[i]===q.answer?'bg-emerald-500 text-white':'bg-red-500 text-white'}`}>{i+1}</span><div><b className="text-sm">{questionText(q)}</b><p className="mt-2 text-xs text-slate-600"><b className="text-emerald-600">Correct:</b> {questionOptions(q)[q.answer]}</p><p className="mt-1 text-xs text-slate-500">{questionExplanation(q)}</p></div></div></div>)}</div><div className="flex justify-between border-t bg-white p-4"><button onClick={()=>{setSubmitted(false);setTestOpen(false)}} className="rounded-lg border px-4 py-2 text-sm font-bold">Close</button><button onClick={startTest} className="btn-primary py-2">Try Again</button></div></div></div>}
      <footer className="border-t bg-navy text-white"><div className="container-app flex flex-col gap-5 py-8 sm:flex-row sm:items-center sm:justify-between"><div><b>{siteConfig.siteName}</b><p className="mt-1 text-xs text-slate-400">ÃƒÂ Ã‚Â¤Ã‚Â¸ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â·ÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¤, ÃƒÂ Ã‚Â¤Ã‚ÂµÃƒÂ Ã‚Â¤Ã‚Â¿ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â²ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã‚Â¯ ÃƒÂ Ã‚Â¤Ã¢â‚¬Â ÃƒÂ Ã‚Â¤Ã‚Â£ÃƒÂ Ã‚Â¤Ã‚Â¿ ÃƒÂ Ã‚Â¤Ã‚Â®ÃƒÂ Ã‚Â¥Ã¢â‚¬Â¹ÃƒÂ Ã‚Â¤Ã‚Â¬ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¡ÃƒÂ Ã‚Â¤Ã‚Â²-ÃƒÂ Ã‚Â¤Ã¢â‚¬Â¦ÃƒÂ Ã‚Â¤Ã‚Â¨ÃƒÂ Ã‚Â¥Ã‚ÂÃƒÂ Ã‚Â¤Ã¢â‚¬Â¢ÃƒÂ Ã‚Â¥Ã¢â‚¬Å¡ÃƒÂ Ã‚Â¤Ã‚Â² ÃƒÂ Ã‚Â¤Ã‚Â¤ÃƒÂ Ã‚Â¤Ã‚Â¯ÃƒÂ Ã‚Â¤Ã‚Â¾ÃƒÂ Ã‚Â¤Ã‚Â°ÃƒÂ Ã‚Â¥Ã¢â€šÂ¬</p></div><div className="flex gap-2">{isConfiguredUrl(siteConfig.whatsappUrl) ? <a href={siteConfig.whatsappUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-white">WhatsApp Group</a> : <button disabled className="rounded-lg bg-white/10 px-4 py-2 text-sm font-bold text-slate-300" title="Configure in siteConfig.ts">WhatsApp Soon</button>} {isConfiguredUrl(siteConfig.telegramUrl) ? <a href={siteConfig.telegramUrl} target="_blank" rel="noreferrer" className="rounded-lg bg-sky-500 px-4 py-2 text-sm font-bold text-white">Telegram Group</a> : <button disabled className="rounded-lg bg-white/10 px-4 py-2 text-sm font-bold text-slate-300" title="Configure in siteConfig.ts">Telegram Soon</button>}</div></div></footer>
    </div>
  )
}
