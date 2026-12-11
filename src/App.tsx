import { useEffect, useMemo, useState } from 'react'
import { BarChart3, BookOpen, Check, ChevronLeft, ChevronRight, Clock3, Download, Flame, GraduationCap, Languages, Menu, Play, Search, Shield, Target, Trophy, X } from 'lucide-react'
import './App.css'

type Question = { q: string; options: string[]; answer: number; explanation: string; subject: string }

const questions: Question[] = [
  { q: 'If 24% of a number is 72, the number is:', options: ['300', '288', '320', '276'], answer: 0, explanation: 'Let the number be x. 24/100 × x = 72, so x = 300.', subject: 'अंकगणित' },
  { q: 'A sum becomes double in 5 years at simple interest. In how many years will it become 4 times?', options: ['10 years', '15 years', '20 years', '25 years'], answer: 1, explanation: 'SI rate is 20% p.a.; 3P interest for 4P takes 15 years.', subject: 'अंकगणित' },
  { q: 'Find the missing number: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], answer: 1, explanation: 'The difference pattern is 4, 6, 8, 10, 12; next is 42.', subject: 'बुद्धिमत्ता' },
  { q: 'If COURT is coded as 45312, how is ROUTE coded?', options: ['53142', '53412', '54132', '51234'], answer: 0, explanation: 'C=4, O=5, U=3, R=1, T=2; hence ROUTE = 53142.', subject: 'बुद्धिमत्ता' },
  { q: 'Which is the capital of Maharashtra?', options: ['Nagpur', 'Pune', 'Mumbai', 'Nashik'], answer: 2, explanation: 'Mumbai is the capital of Maharashtra.', subject: 'सामान्य ज्ञान' },
  { q: 'The Konkan Railway passes through how many states in India?', options: ['2', '3', '4', '5'], answer: 1, explanation: 'Konkan Railway mainly connects Maharashtra, Goa and Karnataka.', subject: 'सामान्य ज्ञान' },
  { q: 'Who appoints the Governor of a state?', options: ['Prime Minister', 'Chief Minister', 'President', 'Parliament'], answer: 2, explanation: 'The Governor of a state is appointed by the President.', subject: 'राज्यशास्त्र' },
  { q: 'Which Article of the Constitution provides reservation in public employment for backward classes?', options: ['Article 14', 'Article 16(4)', 'Article 21', 'Article 32'], answer: 1, explanation: 'Article 16(4) enables reservation for backward classes.', subject: 'राज्यशास्त्र' },
  { q: 'Choose the correctly punctuated Marathi sentence:', options: ['तो मुंबई ला आला.', 'तो मुंबईला आला.', 'तो, मुंबईला आला.', 'तो मुंबई ला, आला.'], answer: 1, explanation: 'The standard correct spelling is “तो मुंबईला आला.”', subject: 'मराठी व्याकरण' },
  { q: '“आकाशपाताळ” means:', options: ['High and low', 'Extreme difference', 'Only sky', 'Very tall'], answer: 1, explanation: 'आकाशपाताळ implies an enormous or extreme difference.', subject: 'मराठी व्याकरण' },
  { q: 'The ratio of 45 to 60 in simplest form is:', options: ['3:4', '4:3', '9:12', '5:8'], answer: 0, explanation: 'Divide both terms of 45:60 by 15 to get 3:4.', subject: 'अंकगणित' },
  { q: 'If 3 men complete work in 12 days, 6 men will complete it in:', options: ['6 days', '8 days', '18 days', '24 days'], answer: 0, explanation: 'Work is inversely proportional to men: 3×12÷6 = 6 days.', subject: 'अंकगणित' },
  { q: 'In a certain code, PEN = 35. What is CAT?', options: ['24', '25', '23', '26'], answer: 0, explanation: 'Using alphabetical values: C=3, A=1 and T=20, so CAT = 3+1+20 = 24.', subject: 'बुद्धिमत्ता' },
  { q: 'The Battle of Plassey was fought in:', options: ['1757', '1764', '1857', '1761'], answer: 0, explanation: 'The Battle of Plassey took place in 1757.', subject: 'इतिहास' },
  { q: 'Gateway of India is located in:', options: ['Mumbai', 'Delhi', 'Goa', 'Pune'], answer: 0, explanation: 'The Gateway of India is in Mumbai.', subject: 'सामान्य ज्ञान' },
  { q: 'A clock shows 3:30. The angle between hands is:', options: ['75°', '90°', '60°', '105°'], answer: 0, explanation: 'Minute hand is at 180° and hour hand at 105°; angle = 75°.', subject: 'बुद्धिमत्ता' },
  { q: 'The opposite of “परोपकारी” is:', options: ['दयाळू', 'स्वार्थी', 'विद्वान', 'निर्भय'], answer: 1, explanation: 'Pāropakārī means altruistic; the opposite is स्वार्थी.', subject: 'मराठी व्याकरण' },
  { q: 'Which city is known as the Orange City of India?', options: ['Pune', 'Nagpur', 'Amravati', 'Nashik'], answer: 1, explanation: 'Nagpur is popularly known as the Orange City.', subject: 'सामान्य ज्ञान' },
  { q: '2/5 of 125 equals:', options: ['40', '50', '60', '75'], answer: 1, explanation: '125 × 2 ÷ 5 = 50.', subject: 'अंकगणित' },
  { q: 'The first police station in Maharashtra was established in:', options: ['Mumbai', 'Pune', 'Nagpur', 'Kolhapur'], answer: 0, explanation: 'The modern Bombay Police organization developed in Mumbai.', subject: 'सामान्य ज्ञान' }
]

const subjectCards = [
  { title: 'अंकगणित', sub: 'Mathematics', icon: 'π', color: 'bg-blue-50 text-blue-700', topics: '45 Topics • 300+ Questions' },
  { title: 'बुद्धिमत्ता चाचणी', sub: 'Reasoning', icon: '◇', color: 'bg-violet-50 text-violet-700', topics: '38 Topics • 420+ Questions' },
  { title: 'सामान्य ज्ञान', sub: 'GK & Current Affairs', icon: '🌏', color: 'bg-emerald-50 text-emerald-700', topics: 'Daily updates • PYQs' },
  { title: 'मराठी / हिंदी', sub: 'Language Grammar', icon: 'अ', color: 'bg-amber-50 text-amber-700', topics: 'Rules • Idioms • Vocabulary' }
]

const pyqs = [
  { title: 'Mumbai Police Bharti 2024', district: 'Mumbai', year: '2024', size: '4.8 MB' },
  { title: 'Pune Police Constable 2023', district: 'Pune', year: '2023', size: '3.9 MB' },
  { title: 'Thane Police Written Exam', district: 'Thane', year: '2022', size: '5.1 MB' },
  { title: 'Nagpur Police Bharti Set A', district: 'Nagpur', year: '2024', size: '4.2 MB' },
  { title: 'Maharashtra Police 2021', district: 'Maharashtra', year: '2021', size: '6.0 MB' }
]

const checklistSeed = ['Read Current Affairs', 'Practice 20 Maths Questions', 'Reasoning Revision', 'Marathi Vocabulary', '1600m Running Practice']

function readLocal<T>(key: string, fallback: T): T { try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback } catch { return fallback } }

export default function App() {
  const [language, setLanguage] = useState('मराठी')
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSubject, setActiveSubject] = useState(0)
  const [testOpen, setTestOpen] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [marked, setMarked] = useState<number[]>([])
  const [seconds, setSeconds] = useState(20 * 60)
  const [submitted, setSubmitted] = useState(false)
  const [pyqQuery, setPyqQuery] = useState('')
  const [district, setDistrict] = useState('All')
  const [checklist, setChecklist] = useState<string[]>(() => readLocal('khaki-checklist', []))
  const [testHistory, setTestHistory] = useState<{score:number; total:number}[]>(() => readLocal('khaki-tests', []))

  useEffect(() => { localStorage.setItem('khaki-checklist', JSON.stringify(checklist)) }, [checklist])
  useEffect(() => { localStorage.setItem('khaki-tests', JSON.stringify(testHistory)) }, [testHistory])
  useEffect(() => {
    if (!testOpen || submitted) return
    const timer = window.setInterval(() => setSeconds(s => { if (s <= 1) { window.clearInterval(timer); submitTest(); return 0 } return s - 1 }), 1000)
    return () => window.clearInterval(timer)
  }, [testOpen, submitted])

  const timeLabel = `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
  const filteredPyqs = pyqs.filter(p => (district === 'All' || p.district === district) && `${p.title} ${p.year}`.toLowerCase().includes(pyqQuery.toLowerCase()))
  const score = useMemo(() => questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0), [answers])
  const attempted = Object.keys(answers).length
  const accuracy = attempted ? Math.round((questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0) / attempted) * 100) : 0
  const avgScore = testHistory.length ? Math.round(testHistory.reduce((s, t) => s + (t.score / t.total * 100), 0) / testHistory.length) : 0

  function submitTest() {
    if (submitted) return
    setSubmitted(true)
    setTestOpen(false)
  }

  function finishTest() {
    const finalScore = questions.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0)
    setTestHistory(h => [{ score: finalScore, total: questions.length }, ...h].slice(0, 20))
    setSubmitted(true)
  }

  function startTest() { setTestOpen(true); setSubmitted(false); setCurrent(0); setAnswers({}); setMarked([]); setSeconds(20 * 60) }
  function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMenuOpen(false) }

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
            <button onClick={() => scrollTo('physical')} className="hover:text-navy">Physical</button>
          </nav>
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1 rounded-lg border border-slate-200 p-1 sm:flex">
              <Languages size={15} className="ml-1 text-slate-400" />
              {['मराठी', 'हिंदी', 'English'].map(l => <button key={l} onClick={() => setLanguage(l)} className={`rounded-md px-2 py-1 text-xs ${language === l ? 'bg-navy text-white' : 'text-slate-600'}`}>{l}</button>)}
            </div>
            <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-lg border lg:hidden" aria-label="Menu">{menuOpen ? <X /> : <Menu />}</button>
          </div>
        </div>
        {menuOpen && <div className="border-t bg-white p-4 lg:hidden"><div className="grid gap-2">{[['Study','study'],['Mock Tests','mock'],['PYQs','pyq'],['Physical','physical']].map(([n,id]) => <button key={id} onClick={() => scrollTo(id)} className="rounded-lg px-3 py-3 text-left font-semibold">{n}</button>)}</div></div>}
      </header>

      <main>
        <section id="home" className="hero-pattern overflow-hidden text-white">
          <div className="container-app grid min-h-[520px] items-center gap-10 py-14 lg:grid-cols-[1.15fr_.85fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-amber"><span className="h-2 w-2 rounded-full bg-amber"></span> Maharashtra Police Bharti 2026</div>
              <h1 className="max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[58px]">मिशन खाकी: पुलिस भर्ती की संपूर्ण तयारी</h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">लिखित परीक्षा, भौतिक परीक्षा और महाराष्ट्र GK की पूरी तयारी — एक ही जगह।</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row"><button onClick={startTest} className="btn-primary"><Play size={18} fill="currentColor" /> Start Free Mock Test</button><button onClick={() => scrollTo('study')} className="btn-secondary"><BookOpen size={18} /> Explore Study Notes</button></div>
            </div>
            <div className="relative hidden lg:block"><div className="absolute -inset-6 rounded-full bg-amber/10 blur-3xl"></div><div className="relative ml-auto w-[390px] rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur"><div className="flex items-center justify-between"><div><p className="text-xs text-slate-300">आज का लक्ष्य</p><p className="mt-1 text-2xl font-bold">Daily Practice</p></div><span className="grid h-12 w-12 place-items-center rounded-full bg-amber text-navy"><Target /></span></div><div className="mt-6 grid grid-cols-3 gap-3">{[['✓','8/10','MCQs'],['⌁','4 hr','Study'],['🔥','12','Streak']].map(([x,a,b])=> <div key={b} className="rounded-xl bg-white/10 p-3 text-center"><b className="text-amber">{x}</b><p className="mt-1 text-lg font-bold">{a}</p><small className="text-slate-400">{b}</small></div>)}</div></div></div>
          </div>
          <div className="border-t border-white/10 bg-navy/30"><div className="container-app grid grid-cols-2 gap-px sm:grid-cols-4">{[['50+','Mock Tests'],['डेली','Current Affairs'],['500+','PYQ Questions'],['100%','Physical Guide']].map(([n,l])=> <div key={l} className="border-white/10 px-3 py-5 text-center sm:border-r"><b className="text-xl text-amber sm:text-2xl">{n}</b><p className="mt-1 text-xs text-slate-300">{l}</p></div>)}</div></div>
        </section>

        <section id="study" className="container-app py-16">
          <div className="mb-8 flex items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Smart Learning</p><h2 className="section-title">Subject-wise Study Hub</h2></div><button className="hidden text-sm font-bold text-royal sm:block">View all subjects →</button></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{subjectCards.map((s,i)=><button key={s.title} onClick={()=>setActiveSubject(i)} className={`card p-5 text-left transition hover:-translate-y-1 ${activeSubject===i?'ring-2 ring-amber':''}`}><span className={`grid h-12 w-12 place-items-center rounded-xl text-xl font-bold ${s.color}`}>{s.icon}</span><h3 className="mt-5 font-extrabold text-navy">{s.title}</h3><p className="text-xs text-slate-500">{s.sub}</p><p className="mt-4 text-xs font-semibold text-slate-600">{s.topics}</p></button>)}</div>
        </section>

        <section id="mock" className="bg-white py-16">
          <div className="container-app grid items-center gap-8 lg:grid-cols-[.9fr_1.1fr]"><div><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">CBT Exam Arena</p><h2 className="section-title">Real exam experience. <span className="text-gold">Instant analysis.</span></h2><p className="mt-4 max-w-lg leading-7 text-slate-600">Timed 20-question mini mock with question palette, review marking and complete answer key.</p><div className="mt-6 flex gap-3"><button onClick={startTest} className="btn-primary"><Play size={17}/> Start Free Test</button><button onClick={()=>scrollTo('dashboard')} className="rounded-xl border border-slate-300 px-5 py-3 text-sm font-bold text-navy">View Progress</button></div></div>
          <div className="card overflow-hidden"><div className="flex items-center justify-between border-b px-5 py-4"><div><p className="text-xs text-slate-500">Mini Mock Test</p><b>Police Bharti Practice Set</b></div><span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600"><Clock3 className="mr-1 inline" size={15}/>20:00</span></div><div className="grid grid-cols-5 gap-2 p-5">{Array.from({length:20}).map((_,i)=><span key={i} className={`grid h-10 place-items-center rounded-lg text-sm font-bold ${i<3?'bg-emerald-500 text-white':i===4?'bg-violet-100 text-violet-700':'bg-slate-100 text-slate-500'}`}>{i+1}</span>)}</div></div></div>
        </section>

        <section id="pyq" className="container-app py-16"><div className="mb-8"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-gold">Practice Library</p><h2 className="section-title">Previous Year Papers & Notes</h2></div><div className="card p-4 sm:p-6"><div className="mb-5 flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={18}/><input value={pyqQuery} onChange={e=>setPyqQuery(e.target.value)} placeholder="Search papers or year..." className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 outline-none focus:border-amber"/></label><select value={district} onChange={e=>setDistrict(e.target.value)} className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold"><option>All</option><option>Mumbai</option><option>Pune</option><option>Thane</option><option>Nagpur</option><option>Maharashtra</option></select></div><div className="divide-y">{filteredPyqs.map(p=> <div key={p.title} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center"><span className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-red-50 font-bold text-red-600">PDF</span><div className="flex-1"><b className="text-navy">{p.title}</b><p className="text-xs text-slate-500">{p.district} • {p.year} • {p.size}</p></div><div className="flex gap-2"><button className="rounded-lg border px-3 py-2 text-xs font-bold text-navy">View</button><button className="rounded-lg bg-navy px-3 py-2 text-xs font-bold text-white"><Download className="mr-1 inline" size={14}/>Download</button></div></div>)}{filteredPyqs.length===0&&<p className="py-10 text-center text-slate-500">No papers found.</p>}</div></div></section>

        <section id="physical" className="bg-navy py-16 text-white"><div className="container-app"><div className="mb-8"><p className="mb-2 text-xs font-bold uppercase tracking-[.2em] text-amber">मैदानी चाचणी</p><h2 className="text-3xl font-extrabold">Physical Test Standards</h2></div><div className="grid gap-4 md:grid-cols-3">{[
          {title:'Running',male:'1600m • 5 min 30 sec',female:'800m • 4 min 10 sec',icon:'🏃'},
          {title:'Sprint / 100m',male:'किमान क्र. 1',female:'किमान क्र. 1',icon:'⚡'},
          {title:'Shot Put',male:'7.26 kg • 6.00 m',female:'4 kg • 4.50 m',icon:'◉'}
        ].map(x=> <div key={x.title} className="rounded-2xl border border-white/10 bg-white/5 p-5"><span className="text-3xl">{x.icon}</span><h3 className="mt-4 text-lg font-bold">{x.title}</h3><div className="mt-4 grid grid-cols-2 gap-2"><div className="rounded-xl bg-white/10 p-3"><small className="text-slate-400">Male</small><p className="mt-1 text-sm font-bold text-amber">{x.male}</p></div><div className="rounded-xl bg-white/10 p-3"><small className="text-slate-400">Female</small><p className="mt-1 text-sm font-bold text-amber">{x.female}</p></div></div></div>)}</div></div></section>

        <section id="dashboard" className="container-app grid gap-6 py-16 lg:grid-cols-[.55fr_1.45fr]"><div className="card p-6"><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">My Dashboard</p><h2 className="mt-2 text-xl font-extrabold text-navy">Preparation Progress</h2><div className="mt-6 grid grid-cols-3 gap-2"><div className="rounded-xl bg-blue-50 p-3 text-center"><Trophy className="mx-auto text-royal" size={20}/><b className="mt-2 block text-lg">{testHistory.length}</b><small className="text-slate-500">Tests</small></div><div className="rounded-xl bg-amber-50 p-3 text-center"><BarChart3 className="mx-auto text-gold" size={20}/><b className="mt-2 block text-lg">{avgScore}%</b><small className="text-slate-500">Average</small></div><div className="rounded-xl bg-red-50 p-3 text-center"><Flame className="mx-auto text-red-500" size={20}/><b className="mt-2 block text-lg">{checklist.length ? 12 : 0}</b><small className="text-slate-500">Streak</small></div></div></div><div className="card p-6"><div className="mb-5 flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-[.16em] text-gold">Daily Target</p><h2 className="mt-1 text-xl font-extrabold text-navy">Today's Study Checklist</h2></div><span className="text-sm font-bold text-gold">{checklist.length}/{checklistSeed.length}</span></div><div className="grid gap-2 sm:grid-cols-2">{checklistSeed.map(item=> <button key={item} onClick={()=>setChecklist(c=>c.includes(item)?c.filter(x=>x!==item):[...c,item])} className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm ${checklist.includes(item)?'border-emerald-200 bg-emerald-50 text-emerald-800':'border-slate-200 text-slate-700'}`}><span className={`grid h-5 w-5 place-items-center rounded-md border ${checklist.includes(item)?'border-emerald-500 bg-emerald-500 text-white':'bg-white'}`}>{checklist.includes(item)&&<Check size={14}/>}</span>{item}</button>)}</div></div></section>
      </main>

      {testOpen && !submitted && <div className="fixed inset-0 z-50 flex bg-navy/70 p-0 backdrop-blur-sm sm:p-4"><div className="m-auto flex h-full max-h-[760px] w-full max-w-5xl flex-col overflow-hidden bg-slate-50 sm:h-[92vh] sm:rounded-2xl"><header className="flex h-16 items-center justify-between border-b bg-white px-4 sm:px-6"><div><p className="text-xs text-slate-500">Mini Mock Test • 20 Questions</p><b className="text-navy">Mission Khaki CBT</b></div><div className="flex items-center gap-3"><span className="rounded-lg bg-red-50 px-3 py-2 text-sm font-bold text-red-600"><Clock3 className="mr-1 inline" size={16}/>{timeLabel}</span><button onClick={()=>setTestOpen(false)} className="grid h-9 w-9 place-items-center rounded-lg border"><X size={18}/></button></div></header><div className="grid min-h-0 flex-1 lg:grid-cols-[1fr_260px]"><section className="overflow-y-auto p-4 sm:p-7"><div className="mb-5 flex items-center justify-between"><span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-royal">{questions[current].subject}</span><span className="text-sm text-slate-500">Question {current+1} of 20</span></div><h2 className="text-lg font-bold leading-8 text-navy sm:text-xl">{questions[current].q}</h2><div className="mt-6 grid gap-3">{questions[current].options.map((o,i)=> <button key={o} onClick={()=>setAnswers(a=>({...a,[current]:i}))} className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition ${answers[current]===i?'border-amber bg-amber-50 text-navy':'border-slate-200 bg-white hover:border-blue-300'}`}><span className={`grid h-8 w-8 flex-none place-items-center rounded-full border text-xs ${answers[current]===i?'border-amber bg-amber text-navy':'bg-slate-50'}`}>{String.fromCharCode(65+i)}</span>{o}</button>)}</div><button onClick={()=>setMarked(m=>m.includes(current)?m.filter(v=>v!==current):[...m,current])} className="mt-5 text-xs font-bold text-violet-700">{marked.includes(current)?'✓ Marked for Review':'☆ Mark for Review'}</button></section><aside className="hidden border-l bg-white p-5 lg:block"><b className="text-sm text-navy">Question Palette</b><div className="mt-4 grid grid-cols-5 gap-2">{questions.map((_,i)=><button key={i} onClick={()=>setCurrent(i)} className={`h-9 rounded-lg text-xs font-bold ${current===i?'ring-2 ring-navy':answers[i]!=null?'bg-emerald-500 text-white':marked.includes(i)?'bg-violet-500 text-white':'bg-slate-100 text-slate-600'}`}>{i+1}</button>)}</div><div className="mt-5 space-y-2 text-xs text-slate-500"><p><span className="mr-2 inline-block h-3 w-3 rounded bg-emerald-500"></span>Answered</p><p><span className="mr-2 inline-block h-3 w-3 rounded bg-violet-500"></span>Marked</p><p><span className="mr-2 inline-block h-3 w-3 rounded bg-slate-200"></span>Unanswered</p></div></aside></div><footer className="flex h-16 items-center justify-between border-t bg-white px-4 sm:px-6"><button disabled={current===0} onClick={()=>setCurrent(c=>c-1)} className="rounded-lg border px-3 py-2 text-sm font-bold disabled:opacity-40"><ChevronLeft className="inline" size={16}/> Prev</button><button onClick={finishTest} className="rounded-lg bg-navy px-4 py-2 text-sm font-bold text-white">Submit Test</button><button disabled={current===19} onClick={()=>setCurrent(c=>c+1)} className="rounded-lg border px-3 py-2 text-sm font-bold disabled:opacity-40">Next <ChevronRight className="inline" size={16}/></button></footer></div></div>}

      {submitted && <div className="fixed inset-0 z-50 overflow-y-auto bg-navy/75 p-3 backdrop-blur-sm sm:p-6"><div className="mx-auto my-4 max-w-3xl overflow-hidden rounded-2xl bg-slate-50"><div className="hero-pattern p-6 text-center text-white"><GraduationCap className="mx-auto text-amber" size={36}/><h2 className="mt-2 text-2xl font-extrabold">Test Report</h2><p className="text-sm text-slate-300">Practice makes a police officer stronger</p></div><div className="grid grid-cols-3 gap-2 p-4 sm:gap-4 sm:p-6"><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-navy">{score}/{questions.length}</b><p className="mt-1 text-xs text-slate-500">Total Score</p></div><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-emerald-600">{accuracy}%</b><p className="mt-1 text-xs text-slate-500">Accuracy</p></div><div className="card p-3 text-center sm:p-5"><b className="text-2xl text-gold">{Math.floor((1200-seconds)/60)}m</b><p className="mt-1 text-xs text-slate-500">Time Taken</p></div></div><div className="max-h-[360px] overflow-y-auto px-4 pb-4 sm:px-6"><h3 className="mb-3 font-extrabold text-navy">Answer Key & Explanations</h3>{questions.map((q,i)=><div key={i} className="mb-3 rounded-xl border border-slate-200 bg-white p-4"><div className="flex gap-2"><span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-xs font-bold ${answers[i]===q.answer?'bg-emerald-500 text-white':'bg-red-500 text-white'}`}>{i+1}</span><div><b className="text-sm">{q.q}</b><p className="mt-2 text-xs text-slate-600"><b className="text-emerald-600">Correct:</b> {q.options[q.answer]}</p><p className="mt-1 text-xs text-slate-500">{q.explanation}</p></div></div></div>)}</div><div className="flex justify-between border-t bg-white p-4"><button onClick={()=>{setSubmitted(false);setTestOpen(false)}} className="rounded-lg border px-4 py-2 text-sm font-bold">Close</button><button onClick={startTest} className="btn-primary py-2">Try Again</button></div></div></div>}
    </div>
  )
}
