// House (bhava) meanings and decision topics. NOTE FOR REVIEWERS: traditional, simplified; needs guru + Nepali editor review.

export const HOUSE_TOPIC = {
  1: { en: 'self, body, health, confidence', ne: 'आफू, शरीर, स्वास्थ्य, आत्मविश्वास' },
  2: { en: 'money, family, speech, savings', ne: 'धन, परिवार, वाणी, बचत' },
  3: { en: 'effort, courage, siblings, skills, short trips', ne: 'प्रयास, साहस, भाइबहिनी, सीप, छोटो यात्रा' },
  4: { en: 'home, mother, property, inner peace', ne: 'घर, आमा, सम्पत्ति, मनको शान्ति' },
  5: { en: 'children, education, creativity, romance', ne: 'सन्तान, शिक्षा, सिर्जना, प्रेम' },
  6: { en: 'work and service, debts, health routines, rivals', ne: 'काम/सेवा, ऋण, स्वास्थ्य दिनचर्या, प्रतिद्वन्द्वी' },
  7: { en: 'marriage, partnerships, business deals', ne: 'विवाह, साझेदारी, व्यापारिक सम्झौता' },
  8: { en: 'sudden change, transformation, shared money, research', ne: 'अचानक परिवर्तन, रूपान्तरण, साझा धन, अनुसन्धान' },
  9: { en: 'luck, higher learning, teachers, father, long journeys', ne: 'भाग्य, उच्च शिक्षा, गुरु, पिता, लामो यात्रा' },
  10: { en: 'career, reputation, public role', ne: 'करियर, प्रतिष्ठा, सार्वजनिक भूमिका' },
  11: { en: 'gains, friends, networks, wishes fulfilled', ne: 'लाभ, मित्र, सञ्जाल, इच्छा पूर्ति' },
  12: { en: 'expenses, foreign lands, rest, spirituality, letting go', ne: 'खर्च, विदेश, विश्राम, आध्यात्म, त्याग' },
};

/** What it means when a period activates that house. */
export const HOUSE_ACTIVE = {
  1: { en: 'Your own direction, health and confidence are in focus. A good time to reset how you present yourself.', ne: 'आफ्नो दिशा, स्वास्थ्य र आत्मविश्वासमा ध्यान जान्छ। आफूलाई प्रस्तुत गर्ने तरिका नयाँ गर्ने राम्रो समय।' },
  2: { en: 'Money, savings, family and speech are in focus. Watch what you promise and what you spend.', ne: 'धन, बचत, परिवार र वाणीमा ध्यान जान्छ। के वचन दिनुहुन्छ र के खर्च गर्नुहुन्छ सोचेर गर्नुहोस्।' },
  3: { en: 'Effort, courage, skills and dealings with siblings or colleagues are in focus. Action beats waiting.', ne: 'प्रयास, साहस, सीप र भाइबहिनी/सहकर्मीसँगको व्यवहारमा ध्यान जान्छ। पर्खनुभन्दा काम गर्नु राम्रो।' },
  4: { en: 'Home, family peace, property and inner comfort are in focus.', ne: 'घर, पारिवारिक शान्ति, सम्पत्ति र मनको आराममा ध्यान जान्छ।' },
  5: { en: 'Study, creativity, children and romance are in focus. Good for learning and creative risks.', ne: 'अध्ययन, सिर्जना, सन्तान र प्रेममा ध्यान जान्छ। सिक्न र सिर्जनात्मक जोखिमका लागि राम्रो।' },
  6: { en: 'Work, service, debts and health routines are in focus. Steady effort beats shortcuts, and old obligations come due.', ne: 'काम, सेवा, ऋण र स्वास्थ्य दिनचर्यामा ध्यान जान्छ। छोटो बाटोभन्दा स्थिर मेहनत राम्रो; पुराना दायित्व सम्झिन्छन्।' },
  7: { en: 'Marriage, partnerships and business deals are in focus. Choose partners carefully.', ne: 'विवाह, साझेदारी र व्यापारिक सम्झौतामा ध्यान जान्छ। साझेदार सावधानीले छान्नुहोस्।' },
  8: { en: 'Hidden or sudden matters are in focus: transformation, shared money, research. Avoid risky leaps and read the fine print.', ne: 'लुकेका वा अचानकका कुरामा ध्यान जान्छ: रूपान्तरण, साझा धन, अनुसन्धान। जोखिमी फड्को नहान्नुहोस्, सर्त पढ्नुहोस्।' },
  9: { en: 'Luck, teachers, higher study, faith and long journeys are in focus. Good for wisdom and bigger goals.', ne: 'भाग्य, गुरु, उच्च अध्ययन, आस्था र लामो यात्रामा ध्यान जान्छ। विवेक र ठूला लक्ष्यका लागि राम्रो।' },
  10: { en: 'Career, reputation and your public role are in focus. Results become visible, and so does responsibility.', ne: 'करियर, प्रतिष्ठा र सार्वजनिक भूमिकामा ध्यान जान्छ। नतिजा देखिन्छ, जिम्मेवारी पनि देखिन्छ।' },
  11: { en: 'Gains, friends, networks and wishes coming true are in focus. Good for income and community.', ne: 'लाभ, मित्र, सञ्जाल र इच्छा पूर्तिमा ध्यान जान्छ। आम्दानी र समुदायका लागि राम्रो।' },
  12: { en: 'Expenses, foreign links, rest and letting go are in focus. Slow down, keep reserves, avoid waste.', ne: 'खर्च, विदेश सम्बन्ध, विश्राम र त्यागमा ध्यान जान्छ। बिस्तारै चल्नुहोस्, जगेडा राख्नुहोस्, बर्बादी नगर्नुहोस्।' },
};

/** Decision topics: which houses make a period relevant for them. */
export const DECISIONS = [
  { id: 'job', houses: [10, 6, 11], name: { en: 'Job change or promotion', ne: 'जागिर परिवर्तन वा बढुवा' } },
  { id: 'business', houses: [7, 10, 3, 11], name: { en: 'Starting or growing a business', ne: 'व्यापार सुरु वा विस्तार' } },
  { id: 'money', houses: [2, 11], name: { en: 'Saving, investing or big money moves', ne: 'बचत, लगानी वा ठूला आर्थिक कदम' } },
  { id: 'marriage', houses: [7, 5], name: { en: 'Marriage or committing to a partner', ne: 'विवाह वा जीवनसाथीसँग प्रतिबद्धता' } },
  { id: 'home', houses: [4], name: { en: 'Home or property', ne: 'घर वा सम्पत्ति' } },
  { id: 'study', houses: [5, 9], name: { en: 'Study, exams or a new course', ne: 'अध्ययन, परीक्षा वा नयाँ कोर्स' } },
  { id: 'travel', houses: [9, 12, 3], name: { en: 'Foreign trips or moving away', ne: 'विदेश यात्रा वा बसाइँसराइ' } },
  { id: 'health', houses: [6, 1], name: { en: 'Health routine or a fresh start on your body', ne: 'स्वास्थ्य दिनचर्या वा शरीरको नयाँ सुरुवात' } },
];

/** Typical work fields suggested by a planet (used for the 10th house). */
export const CAREER_FIELDS = {
  sun: { en: 'government and administration, leadership, politics, medicine, authority roles', ne: 'सरकारी/प्रशासन, नेतृत्व, राजनीति, चिकित्सा, अधिकारका भूमिका' },
  moon: { en: 'care and hospitality, food, nursing, teaching, public-facing work, water-related trades', ne: 'सेवा/आतिथ्य, खाना, नर्सिङ, शिक्षण, जनसम्पर्क, पानीसँग सम्बन्धित काम' },
  mars: { en: 'engineering, construction, property, security and defence, sport, surgery, sales drives', ne: 'इन्जिनियरिङ, निर्माण, जग्गा, सुरक्षा/सेना, खेल, शल्यक्रिया, बिक्री' },
  mercury: { en: 'trade, accounts, writing, teaching, technology, communication, consulting', ne: 'व्यापार, लेखा, लेखन, शिक्षण, प्रविधि, सञ्चार, परामर्श' },
  jupiter: { en: 'teaching, advising, law, finance, banking, spiritual or counselling work', ne: 'शिक्षण, सल्लाहकार, कानुन, वित्त, बैंकिङ, आध्यात्मिक/परामर्श' },
  venus: { en: 'arts, design, fashion, beauty, hospitality, luxury goods, entertainment', ne: 'कला, डिजाइन, फेसन, सौन्दर्य, आतिथ्य, विलासी सामान, मनोरञ्जन' },
  saturn: { en: 'long-term structured work: industry, land, mining, labour management, law, service roles', ne: 'दीर्घकालीन व्यवस्थित काम: उद्योग, जमिन, खानी, श्रम व्यवस्थापन, कानुन, सेवा' },
  rahu: { en: 'technology, media, foreign dealings, import-export, unconventional or fast-moving fields', ne: 'प्रविधि, मिडिया, विदेशी कारोबार, आयात-निर्यात, नयाँ वा छिटो चल्ने क्षेत्र' },
  ketu: { en: 'research, healing, spirituality, software or technical specialist work, behind-the-scenes roles', ne: 'अनुसन्धान, उपचार, आध्यात्म, सफ्टवेयर/प्राविधिक विशेषज्ञ, पर्दापछिका भूमिका' },
};

/** Where the 10th lord sits = the route through which career tends to come. */
export const CAREER_ROUTE = {
  1: { en: 'through your own personality and initiative', ne: 'आफ्नै व्यक्तित्व र पहलबाट' },
  2: { en: 'through money handling, family business, speech or finance', ne: 'धन व्यवस्थापन, पारिवारिक व्यापार, वाणी वा वित्तबाट' },
  3: { en: 'through effort, communication, media and self-driven skills', ne: 'प्रयास, सञ्चार, मिडिया र आफ्नै सीपबाट' },
  4: { en: 'through property, home-based or local work, or education', ne: 'सम्पत्ति, घरमै वा स्थानीय काम, वा शिक्षाबाट' },
  5: { en: 'through creativity, teaching, advising or speculation-linked fields', ne: 'सिर्जना, शिक्षण, सल्लाह वा अनुमानमा आधारित क्षेत्रबाट' },
  6: { en: 'through service, jobs, healthcare, law or competitive work', ne: 'सेवा, जागिर, स्वास्थ्य, कानुन वा प्रतिस्पर्धात्मक कामबाट' },
  7: { en: 'through partnerships, clients, trade and dealing with the public', ne: 'साझेदारी, ग्राहक, व्यापार र जनतासँगको व्यवहारबाट' },
  8: { en: 'through research, insurance, inheritance, hidden or transformative fields', ne: 'अनुसन्धान, बीमा, पैतृक सम्पत्ति, लुकेका वा रूपान्तरणका क्षेत्रबाट' },
  9: { en: 'through teaching, law, publishing, travel or foreign links', ne: 'शिक्षण, कानुन, प्रकाशन, यात्रा वा विदेश सम्बन्धबाट' },
  10: { en: 'directly, with a strong and visible public career', ne: 'सिधै, बलियो र देखिने सार्वजनिक करियरबाट' },
  11: { en: 'through networks, large organisations and steady gains', ne: 'सञ्जाल, ठूला संस्था र स्थिर लाभबाट' },
  12: { en: 'through foreign lands, hospitals, retreats, behind-the-scenes or charitable work', ne: 'विदेश, अस्पताल, आश्रम, पर्दापछिको वा परोपकारी कामबाट' },
};
