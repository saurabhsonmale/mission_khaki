export type Gender = 'Male' | 'Female'
export type Category = 'Open' | 'OBC' | 'SC' | 'ST' | 'EWS' | 'NT'

export type RunSlab = { maxSeconds: number; marks: number }
export type SprintSlab = { maxSeconds: number; marks: number }
export type ShotSlab = { minMetres: number; marks: number }

export const mhPhysicalRules = {
  Male: {
    run: { label: '1600m Running', minSeconds: 300, maxSeconds: 600, defaultSeconds: 330, slabs: [
      { maxSeconds: 310, marks: 20 },
      { maxSeconds: 330, marks: 18 },
      { maxSeconds: 350, marks: 15 },
      { maxSeconds: 370, marks: 12 },
      { maxSeconds: 390, marks: 8 }
    ] as RunSlab[] },
    sprint: { label: '100m Sprint', minSeconds: 10.5, maxSeconds: 18, defaultSeconds: 12, slabs: [
      { maxSeconds: 11.5, marks: 15 },
      { maxSeconds: 12, marks: 13 },
      { maxSeconds: 12.5, marks: 10 },
      { maxSeconds: 13, marks: 7 }
    ] as SprintSlab[] },
    shot: { label: 'Shot Put', minMetres: 3, maxMetres: 10, defaultMetres: 6.5, slabs: [
      { minMetres: 8.5, marks: 15 },
      { minMetres: 7.5, marks: 12 },
      { minMetres: 6.5, marks: 9 },
      { minMetres: 5.5, marks: 6 }
    ] as ShotSlab[] }
  },
  Female: {
    run: { label: '800m Running', minSeconds: 180, maxSeconds: 400, defaultSeconds: 240, slabs: [
      { maxSeconds: 195, marks: 20 },
      { maxSeconds: 215, marks: 18 },
      { maxSeconds: 235, marks: 15 },
      { maxSeconds: 255, marks: 12 },
      { maxSeconds: 275, marks: 8 }
    ] as RunSlab[] },
    sprint: { label: '100m Sprint', minSeconds: 12, maxSeconds: 20, defaultSeconds: 14, slabs: [
      { maxSeconds: 14, marks: 15 },
      { maxSeconds: 14.5, marks: 13 },
      { maxSeconds: 15, marks: 10 },
      { maxSeconds: 15.5, marks: 7 }
    ] as SprintSlab[] },
    shot: { label: 'Shot Put', minMetres: 2.5, maxMetres: 8, defaultMetres: 4.5, slabs: [
      { minMetres: 6.5, marks: 15 },
      { minMetres: 5.5, marks: 12 },
      { minMetres: 4.5, marks: 9 },
      { minMetres: 3.5, marks: 6 }
    ] as ShotSlab[] }
  }
} as const

export type CutOffRecord = {
  district: string
  category: Category
  gender: Gender
  written: number
  physical: number
  total: number
}

export const mhDistrictCutOffs: CutOffRecord[] = [
  { district:'Pune City', category:'Open', gender:'Male', written:82, physical:43, total:125 },
  { district:'Pune City', category:'OBC', gender:'Male', written:78, physical:41, total:119 },
  { district:'Pune City', category:'SC', gender:'Male', written:72, physical:39, total:111 },
  { district:'Pune City', category:'ST', gender:'Male', written:67, physical:36, total:103 },
  { district:'Pune City', category:'EWS', gender:'Male', written:80, physical:42, total:122 },
  { district:'Pune City', category:'NT', gender:'Male', written:74, physical:38, total:112 },
  { district:'Pune City', category:'Open', gender:'Female', written:79, physical:41, total:120 },
  { district:'Mumbai City', category:'Open', gender:'Male', written:84, physical:44, total:128 },
  { district:'Mumbai City', category:'OBC', gender:'Male', written:80, physical:42, total:122 },
  { district:'Mumbai City', category:'SC', gender:'Male', written:74, physical:39, total:113 },
  { district:'Mumbai City', category:'ST', gender:'Male', written:69, physical:37, total:106 },
  { district:'Mumbai City', category:'EWS', gender:'Male', written:82, physical:43, total:125 },
  { district:'Mumbai City', category:'NT', gender:'Male', written:76, physical:40, total:116 },
  { district:'Mumbai City', category:'Open', gender:'Female', written:81, physical:42, total:123 },
  { district:'Thane City', category:'Open', gender:'Male', written:81, physical:42, total:123 },
  { district:'Nagpur City', category:'Open', gender:'Male', written:80, physical:41, total:121 },
  { district:'Nashik Rural', category:'Open', gender:'Male', written:77, physical:40, total:117 },
  { district:'Chhatrapati Sambhajinagar', category:'Open', gender:'Male', written:79, physical:41, total:120 },
  { district:'Kolhapur', category:'Open', gender:'Male', written:78, physical:40, total:118 },
  { district:'Thane City', category:'OBC', gender:'Female', written:76, physical:40, total:116 },
  { district:'Nagpur City', category:'SC', gender:'Female', written:70, physical:38, total:108 },
  { district:'Nashik Rural', category:'ST', gender:'Female', written:65, physical:35, total:100 },
  { district:'Chhatrapati Sambhajinagar', category:'EWS', gender:'Female', written:77, physical:40, total:117 },
  { district:'Kolhapur', category:'NT', gender:'Female', written:72, physical:37, total:109 }
]

export function scoreRunning(gender: Gender, seconds: number): number {
  const slab = mhPhysicalRules[gender].run.slabs.find(item => seconds <= item.maxSeconds)
  return slab?.marks ?? 0
}

export function scoreSprint(gender: Gender, seconds: number): number {
  const slab = mhPhysicalRules[gender].sprint.slabs.find(item => seconds <= item.maxSeconds)
  return slab?.marks ?? 0
}

export function scoreShot(gender: Gender, metres: number): number {
  const slab = [...mhPhysicalRules[gender].shot.slabs].sort((a,b) => b.minMetres-a.minMetres).find(item => metres >= item.minMetres)
  return slab?.marks ?? 0
}

export function formatRunTime(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds))
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, '0')}`
}
