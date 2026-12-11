export type PYQPaper = {
  id: number
  title: string
  unit: string
  district: string
  year: number
  set: string
  size: string
  questions: { q: string; answer: string; explanation: string }[]
}

const makeSolved = (paper: string): PYQPaper['questions'] => [
  { q: `${paper}: महाराष्ट्राची राजधानी कोणती?`, answer: 'मुंबई', explanation: 'मुंबई महाराष्ट्र राज्याची राजधानी आहे.' },
  { q: '45 आणि 60 चे गुणोत्तर किती?', answer: '3:4', explanation: 'दोन्ही संख्यांना 15 ने भागल्यास 3:4 मिळते.' },
  { q: '2, 6, 12, 20, ? श्रृंखला पूर्ण करा.', answer: '30', explanation: 'अंतर 4, 6, 8, 10 आहे; त्यामुळे पुढील पद 30.' },
  { q: 'लोकसभेचा उमेदवार कोणत्या किमान वयाचा असावा?', answer: '25 वर्ष', explanation: 'भारतीय संविधानानुसार लोकसभा उमेदवाराचे किमान वय 25 वर्ष आहे.' },
  { q: '“आकाशपाताळ”चा अर्थ काय?', answer: 'खूप फरक / उलट बाजू', explanation: 'हा वाक्प्रचार अत्यंत विरोध किंवा फरक दर्शवतो.' }
]

export const pyqPapers: PYQPaper[] = [
  {id:1,title:'Mumbai Police Constable Recruitment 2024',unit:'Mumbai Police',district:'Mumbai',year:2024,set:'Set A',size:'5.2 MB',questions:makeSolved('Mumbai 2024')},
  {id:2,title:'Mumbai Police Bharti Main Exam 2022',unit:'Mumbai Police',district:'Mumbai',year:2022,set:'Set B',size:'4.8 MB',questions:makeSolved('Mumbai 2022')},
  {id:3,title:'Pune City Police Constable 2024',unit:'Pune City Police',district:'Pune',year:2024,set:'Set C',size:'4.5 MB',questions:makeSolved('Pune 2024')},
  {id:4,title:'Pune Police Written Exam 2021',unit:'Pune City Police',district:'Pune',year:2021,set:'Set A',size:'3.9 MB',questions:makeSolved('Pune 2021')},
  {id:5,title:'Thane Police Bharti 2023',unit:'Thane Rural/City',district:'Thane',year:2023,set:'Set D',size:'5.6 MB',questions:makeSolved('Thane 2023')},
  {id:6,title:'Nagpur Police Constable 2024',unit:'Nagpur Police',district:'Nagpur',year:2024,set:'Set A',size:'4.7 MB',questions:makeSolved('Nagpur 2024')},
  {id:7,title:'Nashik Police Bharti 2022',unit:'Nashik Police',district:'Nashik',year:2022,set:'Set B',size:'4.1 MB',questions:makeSolved('Nashik 2022')},
  {id:8,title:'SRPF Selection Exam 2023',unit:'SRPF',district:'Maharashtra',year:2023,set:'Set C',size:'6.0 MB',questions:makeSolved('SRPF 2023')},
  {id:9,title:'Police Driver Recruitment 2022',unit:'Police Driver',district:'Maharashtra',year:2022,set:'Set A',size:'3.7 MB',questions:makeSolved('Driver 2022')},
  {id:10,title:'Maharashtra Police Common Exam 2021',unit:'State Police',district:'Maharashtra',year:2021,set:'Set D',size:'6.4 MB',questions:makeSolved('State 2021')},
  {id:11,title:'Kolhapur Police Bharti 2024',unit:'Kolhapur Police',district:'Kolhapur',year:2024,set:'Set B',size:'4.3 MB',questions:makeSolved('Kolhapur 2024')},
  {id:12,title:'Aurangabad Police Written Exam 2023',unit:'Chhatrapati Sambhajinagar',district:'Chhatrapati Sambhajinagar',year:2023,set:'Set A',size:'4.6 MB',questions:makeSolved('Aurangabad 2023')}
]
