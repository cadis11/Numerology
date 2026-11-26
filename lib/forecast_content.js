// Life-theme text for the "what may each month feel like" forecast.
// NOTE FOR REVIEWERS (guru team + Nepali editor): these are traditional, general themes for each
// planet's period and each personal-month number. They are NOT a personalised house-by-house
// prediction. Please review wording, tone and Nepali before treating as final.

/** Planet periods (Antardasha lord is the main "season" of a month). */
export const PLANET_THEMES = {
  sun: {
    label: { en: 'Visibility & authority', ne: 'पहिचान र अधिकार' },
    feel: { en: 'Confident and driven. You want clarity and recognition, and may have little patience for delays.', ne: 'आत्मविश्वास र जोश बढ्छ। स्पष्टता र मान्यता चाहिन्छ, ढिलाइप्रति धैर्य कम हुन सक्छ।' },
    career: { en: 'Good for leadership, promotion, dealing with seniors or government, and putting your name on your work.', ne: 'नेतृत्व, बढुवा, ठूला व्यक्ति वा सरकारी काम र आफ्नो नाम स्थापित गर्न राम्रो।' },
    money: { en: 'Income linked to position and status. Avoid spending just to show off.', ne: 'आम्दानी पद र प्रतिष्ठासँग जोडिन्छ। देखावटी खर्चबाट बच्नुहोस्।' },
    love: { en: 'Pride can clash with a partner. Warmth wins more than being right.', ne: 'अहङ्कारले जीवनसाथीसँग टकराव ल्याउन सक्छ। सही हुनुभन्दा न्यानोपनले जित्छ।' },
    do: { en: 'take the lead, ask for the role or credit you deserve, start a visible project', ne: 'नेतृत्व लिनुहोस्, योग्य पद वा श्रेय माग्नुहोस्, देखिने काम सुरु गर्नुहोस्' },
    avoid: { en: 'ego clashes with seniors or elders, stubbornness', ne: 'ठूलासँग अहङ्कारको झगडा, जिद्दी' },
  },
  moon: {
    label: { en: 'Feelings & home', ne: 'भावना र घर' },
    feel: { en: 'Sensitive and changeable. A strong need for family, comfort and belonging.', ne: 'संवेदनशील र मन बदलिरहने समय। परिवार, आराम र अपनत्वको तीव्र चाहना।' },
    career: { en: 'Suits caring, public-facing, food, hospitality and teaching work. Mood can affect focus.', ne: 'सेवा, जनसम्पर्क, खाना, आतिथ्य र शिक्षण कार्यमा राम्रो। मनस्थितिले ध्यान बिगार्न सक्छ।' },
    money: { en: 'Earnings go up and down with mood and public demand. Keep a cushion.', ne: 'आम्दानी मन र माग अनुसार चढउतार हुन्छ। जगेडा राख्नुहोस्।' },
    love: { en: 'Deep bonding and nurturing, but also over-sensitivity. Talk feelings out.', ne: 'गहिरो लगाव र हेरचाह, तर अति संवेदनशीलता पनि। भावना खुलेर बोल्नुहोस्।' },
    do: { en: 'family matters, home decisions, rest and routine, visiting loved ones', ne: 'पारिवारिक कुरा, घरका निर्णय, आराम र दिनचर्या, आफन्तकहाँ जाने' },
    avoid: { en: 'big irreversible decisions made in a low or anxious mood', ne: 'उदास वा चिन्तित मनले गरिने ठूला र फिर्ता नहुने निर्णय' },
  },
  mars: {
    label: { en: 'Energy & action', ne: 'शक्ति र कर्म' },
    feel: { en: 'High energy, courage and impatience. Anger sits close to the surface.', ne: 'शक्ति, साहस र हतार बढ्छ। रिस छिट्टै उठ्न सक्छ।' },
    career: { en: 'Strong for action: sales, engineering, sport, property, security and competitive goals.', ne: 'कर्ममा बलियो: बिक्री, इन्जिनियरिङ, खेल, जग्गा, सुरक्षा र प्रतिस्पर्धा।' },
    money: { en: 'Gains through effort and boldness. Beware impulsive spending and property disputes.', ne: 'मेहनत र साहसले लाभ। हतारमा खर्च र सम्पत्ति विवादबाट सावधान।' },
    love: { en: 'Passion and arguments both rise. Pause before reacting.', ne: 'चाहना र झगडा दुवै बढ्छ। प्रतिक्रिया दिनु अघि रोकिनुहोस्।' },
    do: { en: 'start hard tasks, exercise, finish what you delayed, compete', ne: 'कठिन काम सुरु, व्यायाम, पर्खिराखेको काम सक्ने, प्रतिस्पर्धा' },
    avoid: { en: 'rash words, risky bets, fights, over-driving yourself', ne: 'कडा बोली, जोखिमी दाउ, झगडा, आफूलाई अति थकाउने' },
  },
  mercury: {
    label: { en: 'Mind & communication', ne: 'बुद्धि र सञ्चार' },
    feel: { en: 'Curious, talkative and quick. The mind is busy and a little restless.', ne: 'जिज्ञासु, बोल्ने र फुर्तिलो। मन व्यस्त र अलि चञ्चल हुन्छ।' },
    career: { en: 'Excellent for study, writing, trade, accounts, tech, contracts and networking.', ne: 'अध्ययन, लेखन, व्यापार, हिसाब, प्रविधि, सम्झौता र सम्पर्क बढाउन उत्तम।' },
    money: { en: 'Gains through deals, skills and information. Read the terms before signing.', ne: 'सम्झौता, सीप र जानकारीबाट लाभ। सही गर्नु अघि सर्त पढ्नुहोस्।' },
    love: { en: 'Conversation heals. Misunderstandings come from half-said things.', ne: 'कुराकानीले घाउ निको पार्छ। अधुरो भनाइले गलतफहमी ल्याउँछ।' },
    do: { en: 'learn, pitch, negotiate, begin a course, handle paperwork', ne: 'सिक्ने, प्रस्ताव राख्ने, वार्ता, कोर्स सुरु, कागजी काम' },
    avoid: { en: 'overthinking, scattered energy, careless fine print', ne: 'अति सोच, छरिएको ऊर्जा, सानो अक्षरमा लापरबाही' },
  },
  jupiter: {
    label: { en: 'Growth & wisdom', ne: 'वृद्धि र विवेक' },
    feel: { en: 'Hopeful and generous, with a sense of being guided and supported.', ne: 'आशावादी र उदार, मार्गदर्शन र साथ पाएको अनुभूति।' },
    career: { en: 'Favours teaching, advising, law, finance, study and mentors. Good for bigger goals.', ne: 'शिक्षण, सल्लाह, कानुन, वित्त, अध्ययन र गुरुको साथ। ठूला लक्ष्यका लागि राम्रो।' },
    money: { en: 'Steady expansion and good advice. Do not overspend on optimism.', ne: 'स्थिर वृद्धि र राम्रो सल्लाह। आशामा धेरै खर्च नगर्नुहोस्।' },
    love: { en: 'Good for commitment, marriage talks, children and elders’ blessings.', ne: 'प्रतिबद्धता, विवाहको कुरा, सन्तान र ठूलाको आशीर्वादका लागि राम्रो।' },
    do: { en: 'study, begin something meaningful, find a mentor, make long-term plans', ne: 'अध्ययन, अर्थपूर्ण काम सुरु, गुरु खोज्ने, दीर्घकालीन योजना' },
    avoid: { en: 'complacency, overconfidence, excess', ne: 'आलस्य, अति आत्मविश्वास, अति गर्ने बानी' },
  },
  venus: {
    label: { en: 'Love & comfort', ne: 'प्रेम र सुख' },
    feel: { en: 'Warm and pleasure-seeking, drawn to beauty, harmony and company.', ne: 'न्यानो र सुखप्रिय, सुन्दरता, सद्भाव र साथतिर आकर्षण।' },
    career: { en: 'Good for creative work, design, fashion, hospitality, beauty and partnerships.', ne: 'सिर्जनात्मक काम, डिजाइन, फेसन, आतिथ्य, सौन्दर्य र साझेदारीमा राम्रो।' },
    money: { en: 'Comfort and income grow. Watch spending on luxuries.', ne: 'सुख र आम्दानी बढ्छ। विलासमा खर्चमा ध्यान दिनुहोस्।' },
    love: { en: 'Romance, partnership and social life are highlighted.', ne: 'प्रेम, साझेदारी र सामाजिक जीवन उज्यालो हुन्छ।' },
    do: { en: 'strengthen relationships, creative projects, home purchases, partnerships', ne: 'सम्बन्ध बलियो, सिर्जनात्मक काम, घरका सामान, साझेदारी' },
    avoid: { en: 'overindulgence, vanity spending, drifting from duties', ne: 'अति भोग, देखावटी खर्च, कर्तव्यबाट विचलन' },
  },
  saturn: {
    label: { en: 'Discipline & time', ne: 'अनुशासन र समय' },
    feel: { en: 'Serious, tired or pressured, with a sense of weight and responsibility. Slower, but it builds something lasting.', ne: 'गम्भीर, थकित वा दबाब महसुस हुन सक्छ; जिम्मेवारीको भार। ढिलो तर टिकाउ निर्माण हुन्छ।' },
    career: { en: 'Rewards patient, honest, structured work. Delays are common but effort compounds.', ne: 'धैर्य, इमानदारी र व्यवस्थित कामको फल मिल्छ। ढिलाइ आउँछ तर मेहनत जम्मा हुन्छ।' },
    money: { en: 'Slow and steady. Save, clear debt, avoid shortcuts.', ne: 'ढिलो तर स्थिर। बचत गर्नुहोस्, ऋण तिर्नुहोस्, छोटो बाटो नखोज्नुहोस्।' },
    love: { en: 'Relationships are tested for loyalty. Commitment deepens or fades honestly.', ne: 'सम्बन्धको इमानदारीको परीक्षा हुन्छ। प्रतिबद्धता गहिरिन्छ वा इमानदारीसाथ फिक्का हुन्छ।' },
    do: { en: 'build systems, finish long tasks, keep promises, take responsibility', ne: 'व्यवस्था बनाउने, लामो काम सक्ने, वचन पाल्ने, जिम्मेवारी लिने' },
    avoid: { en: 'shortcuts, pessimism, isolating yourself, blaming others', ne: 'छोटो बाटो, निराशा, एक्लिने, अरूलाई दोष दिने' },
  },
  rahu: {
    label: { en: 'Ambition & disruption', ne: 'महत्वाकाङ्क्षा र उथलपुथल' },
    feel: { en: 'Restless and hungry for more, drawn to the new, foreign or unusual. Confusion is possible too.', ne: 'बेचैन र धेरै चाहने, नयाँ, विदेशी वा असामान्यतिर आकर्षण। भ्रम पनि हुन सक्छ।' },
    career: { en: 'Sudden openings in technology, media and foreign links. Quick but unstable rises.', ne: 'प्रविधि, सञ्चार र विदेशसँग अचानक अवसर। छिटो तर अस्थिर उकालो।' },
    money: { en: 'Sudden gains and sudden losses. Verify everything and avoid get-rich-quick offers.', ne: 'अचानक लाभ र अचानक नोक्सान। सबै प्रमाणित गर्नुहोस्, छिटो धनी बन्ने प्रस्तावबाट टाढा रहनुहोस्।' },
    love: { en: 'Intense, unconventional attractions. Illusions are likely, so go slowly.', ne: 'तीव्र र अनौठो आकर्षण। भ्रम हुने सम्भावना छ, बिस्तारै अघि बढ्नुहोस्।' },
    do: { en: 'explore new fields, foreign opportunities, learn technology — with verification', ne: 'नयाँ क्षेत्र, विदेशी अवसर, प्रविधि सिक्ने — प्रमाणित गरेर' },
    avoid: { en: 'schemes, gambling, lying, signing blindly', ne: 'ठगी योजना, जुवा, झुट, नपढी सही गर्ने' },
  },
  ketu: {
    label: { en: 'Detachment & insight', ne: 'वैराग्य र अन्तर्दृष्टि' },
    feel: { en: 'Withdrawn and reflective, less interested in worldly things. Sudden endings can feel like release.', ne: 'अन्तर्मुखी र चिन्तनशील, सांसारिक कुरामा कम रुचि। अचानक अन्त्य मुक्तिजस्तो लाग्न सक्छ।' },
    career: { en: 'Good for research, spirituality, healing and behind-the-scenes work. Hard for ambition and visibility.', ne: 'अनुसन्धान, आध्यात्म, उपचार र पर्दापछिको काममा राम्रो। महत्वाकाङ्क्षा र प्रचारका लागि कठिन।' },
    money: { en: 'Less focus on gain, and losses through neglect. Keep things simple.', ne: 'कमाइतिर कम ध्यान, लापरबाहीले नोक्सान। कुरा सरल राख्नुहोस्।' },
    love: { en: 'Distance or letting go, and clarity about what is real.', ne: 'दूरी वा छोड्नुपर्ने अवस्था, र के साँचो हो भन्ने स्पष्टता।' },
    do: { en: 'reflect, simplify, practise, finish and release what is complete', ne: 'चिन्तन, सरलीकरण, साधना, सकिएको कुरा सक्ने र छोड्ने' },
    avoid: { en: 'big new ventures only for status, cutting off people who help you', ne: 'केवल प्रतिष्ठाका लागि ठूला नयाँ काम, सहयोगीसँग सम्बन्ध तोड्ने' },
  },
};

/** Personal-month number: the short-term flavour of the month. */
export const MONTH_THEMES = {
  1: { focus: { en: 'New beginnings', ne: 'नयाँ सुरुवात' }, do: { en: 'start, decide, take initiative', ne: 'सुरु गर्ने, निर्णय लिने, पहल गर्ने' }, avoid: { en: 'impatience, going it alone', ne: 'हतार, एक्लै जाने' } },
  2: { focus: { en: 'Patience & partnership', ne: 'धैर्य र साझेदारी' }, do: { en: 'cooperate, listen, wait for timing', ne: 'सहकार्य, सुन्ने, समयको पर्खाइ' }, avoid: { en: 'forcing outcomes, over-sensitivity', ne: 'जबरजस्ती नतिजा खोज्ने, अति संवेदनशीलता' } },
  3: { focus: { en: 'Expression & social life', ne: 'अभिव्यक्ति र सामाजिक जीवन' }, do: { en: 'speak up, create, network, celebrate', ne: 'बोल्ने, सिर्जना, सम्पर्क, उत्सव' }, avoid: { en: 'scattered energy, gossip', ne: 'छरिएको ऊर्जा, गफ' } },
  4: { focus: { en: 'Work & foundations', ne: 'काम र जग' }, do: { en: 'organise, do paperwork, build steady routines', ne: 'व्यवस्थित गर्ने, कागजी काम, स्थिर दिनचर्या' }, avoid: { en: 'rigidity, overwork', ne: 'कठोरता, अति काम' } },
  5: { focus: { en: 'Change & movement', ne: 'परिवर्तन र गति' }, do: { en: 'travel, adapt, try something new', ne: 'यात्रा, अनुकूलन, नयाँ प्रयास' }, avoid: { en: 'impulsiveness, restlessness', ne: 'आवेग, चञ्चलता' } },
  6: { focus: { en: 'Home & responsibility', ne: 'घर र जिम्मेवारी' }, do: { en: 'care for family, improve the home, honour commitments', ne: 'परिवारको हेरचाह, घर सुधार, प्रतिबद्धता पूरा' }, avoid: { en: 'over-giving, controlling others', ne: 'अति दिने, अरूलाई नियन्त्रण' } },
  7: { focus: { en: 'Reflection & learning', ne: 'चिन्तन र अध्ययन' }, do: { en: 'study, rest, practise, plan quietly', ne: 'अध्ययन, आराम, साधना, शान्तसँग योजना' }, avoid: { en: 'isolating, big public launches', ne: 'एक्लिने, ठूलो सार्वजनिक सुरुवात' } },
  8: { focus: { en: 'Power, money & results', ne: 'शक्ति, धन र परिणाम' }, do: { en: 'business, finance, negotiation, leadership', ne: 'व्यापार, वित्त, वार्ता, नेतृत्व' }, avoid: { en: 'greed, overwork, power struggles', ne: 'लोभ, अति काम, शक्ति संघर्ष' } },
  9: { focus: { en: 'Completion & release', ne: 'पूर्णता र त्याग' }, do: { en: 'finish, forgive, clear out, give', ne: 'सक्ने, क्षमा, सफा गर्ने, दान' }, avoid: { en: 'clinging to the past, starting big new things', ne: 'विगतमा टाँसिने, ठूला नयाँ काम सुरु' } },
};

/** Personal-year number: the theme of the whole year. */
export const YEAR_THEMES = {
  1: { en: 'A year of fresh starts: plant seeds and take the first step.', ne: 'नयाँ सुरुवातको वर्ष: बीउ रोप्ने र पहिलो पाइला चाल्ने।' },
  2: { en: 'A year of patience and partnership: relationships and waiting for timing matter most.', ne: 'धैर्य र साझेदारीको वर्ष: सम्बन्ध र समयको पर्खाइ सबैभन्दा महत्वपूर्ण।' },
  3: { en: 'A year of expression and growth: creativity, communication and social life open up.', ne: 'अभिव्यक्ति र विस्तारको वर्ष: सिर्जना, सञ्चार र सामाजिक जीवन खुल्छ।' },
  4: { en: 'A year of building: steady work, discipline and foundations pay off later.', ne: 'निर्माणको वर्ष: स्थिर मेहनत, अनुशासन र जगको फल पछि मिल्छ।' },
  5: { en: 'A year of change: movement, travel and new directions, so stay flexible.', ne: 'परिवर्तनको वर्ष: यात्रा, गति र नयाँ दिशा; लचिलो रहनुहोस्।' },
  6: { en: 'A year of home and heart: family, love and responsibility come forward.', ne: 'घर र मायाको वर्ष: परिवार, प्रेम र जिम्मेवारी अगाडि आउँछ।' },
  7: { en: 'A year of reflection: study, inner work and rest, so avoid forcing outer results.', ne: 'चिन्तनको वर्ष: अध्ययन, भित्री काम र आराम; बाहिरी नतिजा जबरजस्ती नखोज्नुहोस्।' },
  8: { en: 'A year of results: career, money and authority are in focus, and effort is tested.', ne: 'परिणामको वर्ष: करियर, धन र अधिकारमा ध्यान; मेहनतको परीक्षा।' },
  9: { en: 'A year of completion: close old chapters and prepare for the next cycle.', ne: 'पूर्णताको वर्ष: पुराना अध्याय बन्द गरी अर्को चक्रको तयारी।' },
};
