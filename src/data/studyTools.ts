export type CurrentAffair = { id:number; period:'Today'|'This Week'; category:string; text:string }
export const currentAffairs: CurrentAffair[] = [
  {id:1,period:'Today',category:'Maharashtra',text:'महाराष्ट्र पोलिसांकडून नागरिकांच्या तक्रारींचे निवारण करण्यासाठी सायबर आणि ऑनलाईन हेल्पलाईन सेवा अधिक सक्षम करण्यात येत आहेत.'},
  {id:2,period:'Today',category:'Polity',text:'भारतीय संविधानाच्या अनुच्छेद 21 अंतर्गत व्यक्तीच्या जीवन आणि वैयक्तिक स्वातंत्र्याचा अधिकार सुरक्षित आहे.'},
  {id:3,period:'Today',category:'Sports',text:'ओलिंपिकमध्ये सहभाग घेणाऱ्या खेळाडूंचे कौतुक आणि विविध आंतरराष्ट्रीय खेळ स्पर्धांच्या निकालावर लक्ष ठेवा.'},
  {id:4,period:'Today',category:'Awards',text:'Major Dhyan Chand Khel Ratna हा भारतातील सर्वोच्च खेळ पुरस्कार आहे.'},
  {id:5,period:'This Week',category:'National',text:'भारतीय रिझर्व्ह बँकेचे मुख्यालय मुंबई येथे आहे आणि ती देशाच्या चलनविषयक धोरणाची जबाबदारी सांभाळते.'},
  {id:6,period:'This Week',category:'Geography',text:'सह्याद्रीची पर्वतरांग ही महाराष्ट्रातील मुख्य पश्चिम घाटाची रांग मानली जाते.'},
  {id:7,period:'This Week',category:'Police',text:'भारतीय पोलिस स्मरण दिवस 21 ऑक्टोबर रोजी साजरा केला जातो.'},
  {id:8,period:'This Week',category:'History',text:'1857 चे पहिले स्वातंत्र्य युद्ध हे आधुनिक भारतीय इतिहासातील मोठे राष्ट्रीय महत्त्वाचे पड़ाव आहे.'}
]

export type Flashcard = { id:number; category:string; front:string; back:string }
export const flashcards: Flashcard[] = [
  {id:1,category:'Maths',front:'Percentage shortcut',back:'x% of y = y% of x. उदाहरण: 40% of 25 = 10 आणि 25% of 40 = 10.'},
  {id:2,category:'Maths',front:'Profit formula',back:'SP = CP × (100 ± profit/loss)/100. नफा असताना (+), तोटा असताना (−).'},
  {id:3,category:'Maths',front:'Average formula',back:'सरासरी = सर्व संख्यांची बेरीज ÷ संख्या मोजणी.'},
  {id:4,category:'GK',front:'Article 16(4)',back:'सार्वजनिक नोकरीतील मागास वर्गांना आरक्षण देण्याची तरतूद.'},
  {id:5,category:'GK',front:'Maharashtra capital',back:'मुंबई — महाराष्ट्र राज्याची राजधानी.'},
  {id:6,category:'Grammar',front:'समास — द्वंद्व',back:'दोनही पदांना समान महत्त्व असलेला समास: माता-पिता, सूर्योदय? लक्ष: संदर्भानुसार.'},
  {id:7,category:'Grammar',front:'Sandhi — विद् + आलय',back:'विद् + आलय = विद्यालय.'},
  {id:8,category:'Grammar',front:'शुद्धलेखन',back:'उच्चारानुसार नाही, प्रमाणित शब्दकोश व व्याकरणाचा नियम वापरा.'}
]
