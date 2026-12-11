export type StudyResource = {
  id: number
  title: string
  author: string
  subject: 'अंकगणित' | 'बुद्धिमत्ता' | 'GK / महाराष्ट्र' | 'मराठी / हिंदी व्याकरण' | 'Current Affairs'
  why: string
  chapters: string[]
}

export const booksAndResources: StudyResource[] = [
  {id:1,title:'Police Bharti Sankhya Ganit',author:'लोक प्रभा Publication',subject:'अंकगणित',why:'Police-pattern percentage, ratio and profit-loss drills; stepwise shortcut methods.',chapters:['Percentage','Profit-Loss','Ratio']},
  {id:2,title:'Quantitative Aptitude for Competitive Exams',author:'R.S. Aggarwal',subject:'अंकगणित',why:'Strong foundation with a large bank of solved arithmetic problems.',chapters:['Time-Speed-Distance','Simple Interest','Average']},
  {id:3,title:'A Modern Approach to Verbal & Non-Verbal Reasoning',author:'R.S. Aggarwal',subject:'बुद्धिमत्ता',why:'Comprehensive series, coding-decoding and logical reasoning practice.',chapters:['Series','Coding-Decoding','Blood Relations']},
  {id:4,title:'Maharashtra Police Bharti Mental Ability',author:'Akshar Publication',subject:'बुद्धिमत्ता',why:'Exam-oriented reasoning sets and previous-year style questions.',chapters:['Direction','Syllogism','Analogy']},
  {id:5,title:'Maharashtra General Knowledge',author:'Chirag Publication',subject:'GK / महाराष्ट्र',why:'District profiles, history, geography, polity and state facts.',chapters:['Maharashtra Geography','Freedom Movement','Administration']},
  {id:6,title:'Lucent’s General Knowledge',author:'Lucent Publication',subject:'GK / महाराष्ट्र',why:'Reliable quick revision for India, Constitution and static GK.',chapters:['Indian Polity','History','Geography']},
  {id:7,title:'Police Bharti Marathi Grammar',author:'Deepstambh Publication',subject:'मराठी / हिंदी व्याकरण',why:'Exam-focused Marathi sandhi, samas, idioms and shuddhalekhan.',chapters:['Samas','Sandhi','Vakprachar']},
  {id:8,title:'Samanya Hindi Vyakaran',author:'Aditya Prakashan',subject:'मराठी / हिंदी व्याकरण',why:'Clear grammar rules and practice for Hindi synonyms, antonyms and correction.',chapters:['Samas','Sandhi','Shuddhalekhan']},
  {id:9,title:'Daily Current Affairs Police Capsule',author:'Mission Khaki Editorial',subject:'Current Affairs',why:'Concise one-liners for daily revision of national, Maharashtra and sports news.',chapters:['National','Maharashtra','Sports']}
]
