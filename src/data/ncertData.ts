import { DrugCategory, OrganSystem, PathwayStage, PreventionStrategy, QuizQuestion, GlossaryTerm, Badge } from '../types';

export const DRUG_CATEGORIES: DrugCategory[] = [
  {
    id: 'opioids',
    name: 'Opioids',
    chemicalName: 'Diacetylmorphine (Heroin)',
    botanicalSource: 'Opium Poppy',
    sourcePlantLatin: 'Papaver somniferum',
    commonNames: ['Smack', 'Heroin', 'Morphine'],
    intakeMethods: ['Snorting', 'Injection', 'Oral Ingestion (Morphine)'],
    targetReceptors: 'Specific Opioid Receptors in Central Nervous System (CNS) and Gastrointestinal (GI) Tract',
    primaryNCERTEffects: [
      'Depressant action: Slows down overall body functions',
      'Effective sedative and painkiller (Morphine is used for post-surgery patients)',
      'High potential for severe psychological and physical dependence',
      'Triggers receptor tolerance, leading to higher dosage requirements'
    ],
    dependenceRisk: 'Very High',
    withdrawalSymptoms: ['Severe anxiety', 'Shakiness and muscle tremors', 'Nausea and vomiting', 'Profuse sweating'],
    colorTheme: {
      primary: '#10B981',
      border: 'border-emerald-500/40',
      glow: 'shadow-emerald-500/20',
      bgGlass: 'bg-emerald-950/20',
      badgeBg: 'bg-emerald-500/10',
      badgeText: 'text-emerald-400'
    },
    ncertText: 'Morphine is a very effective sedative and painkiller, and is extremely useful in patients who have undergone surgery. Heroin, commonly called smack, is chemically diacetylmorphine which is a white, odorless, bitter crystalline compound. It is obtained by acetylation of morphine. Heroin is taken by snorting and injection. Opioids are drugs which bind to specific opioid receptors present in our central nervous system and gastrointestinal tract.',
    plantDetails: {
      habitat: 'Cultivated in temperate and subtropical regions',
      partUsed: 'Latex of unripened capsule fruit',
      derivationMethod: 'Extraction of morphine latex followed by chemical acetylation to form diacetylmorphine'
    }
  },
  {
    id: 'cannabinoids',
    name: 'Cannabinoids',
    chemicalName: 'Tetrahydrocannabinols (THC) & Natural Cannabinoids',
    botanicalSource: 'Indian Hemp Plant',
    sourcePlantLatin: 'Cannabis sativa',
    commonNames: ['Marijuana', 'Hashish', 'Charas', 'Ganja'],
    intakeMethods: ['Inhalation (Smoking)', 'Oral Ingestion'],
    targetReceptors: 'Cannabinoid Receptors present principally in the Brain',
    primaryNCERTEffects: [
      'Produces major effects on the Cardiovascular system (increased heart rate)',
      'Alters perception, mood, and cognitive orientation',
      'Behavioral effects and altered state of awareness',
      'Abused by sports persons to alter athletic performance'
    ],
    dependenceRisk: 'Moderate to High',
    withdrawalSymptoms: ['Insomnia and sleep disturbances', 'Restlessness', 'Loss of appetite', 'Mild anxiety'],
    colorTheme: {
      primary: '#8B5CF6',
      border: 'border-purple-500/40',
      glow: 'shadow-purple-500/20',
      bgGlass: 'bg-purple-950/20',
      badgeBg: 'bg-purple-500/10',
      badgeText: 'text-purple-400'
    },
    ncertText: 'Natural cannabinoids are obtained from the inflorescences of the plant Cannabis sativa. The flower tops, leaves and the resin of Cannabis sativa are used in various combinations to produce marijuana, hashish, charas and ganja. Generally taken by inhalation and oral ingestion, these are known for their effects on cardiovascular system of the body. These days cannabinoids are also being abused by some sportspersons.',
    plantDetails: {
      habitat: 'Tropical and warm temperate regions',
      partUsed: 'Inflorescences, flower tops, leaves, and resinous secretions',
      derivationMethod: 'Combination of dried flower tops, leaves, and extracted resins'
    }
  },
  {
    id: 'cocaine',
    name: 'Cocaine (Coca Alkaloid)',
    chemicalName: 'Erythroxylum Alkaloid',
    botanicalSource: 'Coca Plant',
    sourcePlantLatin: 'Erythroxylum coca',
    commonNames: ['Coke', 'Crack'],
    intakeMethods: ['Snorting'],
    targetReceptors: 'Interferes with the transport of the Neuro-transmitter Dopamine in the Central Nervous System',
    primaryNCERTEffects: [
      'Potent stimulating action on Central Nervous System (CNS)',
      'Produces a sense of euphoria and increased energy',
      'Increased alertness and excitement',
      'Excessive dosage causes potent hallucinations (alongside Datura and Atropa belladonna)'
    ],
    dependenceRisk: 'High',
    withdrawalSymptoms: ['Severe fatigue', 'Depressive mood', 'Agitation and restlessness', 'Intense psychological cravings'],
    colorTheme: {
      primary: '#F59E0B',
      border: 'border-amber-500/40',
      glow: 'shadow-amber-500/20',
      bgGlass: 'bg-amber-950/20',
      badgeBg: 'bg-amber-500/10',
      badgeText: 'text-amber-400'
    },
    ncertText: 'Cocaine is obtained from coca plant Erythroxylum coca, native to South America. It interferes with the transport of the neuro-transmitter dopamine. Cocaine, commonly called coke or crack, is usually snorted. It has a potent stimulating action on central nervous system, producing a sense of euphoria and increased energy. Excessive dosage of cocaine causes hallucinations. Other well-known plants with hallucinogenic properties are Atropa belladonna and Datura.',
    plantDetails: {
      habitat: 'Native to Andean region of South America',
      partUsed: 'Leaves of Erythroxylum coca',
      derivationMethod: 'Alkaloid extraction from leaves'
    }
  },
  {
    id: 'tobacco',
    name: 'Tobacco',
    chemicalName: 'Nicotine (Alkaloid)',
    botanicalSource: 'Tobacco Plant',
    sourcePlantLatin: 'Nicotiana tabacum',
    commonNames: ['Cigarettes', 'Cigars', 'Bidi', 'Snuff', 'Chewing Tobacco'],
    intakeMethods: ['Smoking', 'Chewing', 'Snuffing'],
    targetReceptors: 'Nicotinic Receptors on Adrenal Glands',
    primaryNCERTEffects: [
      'Stimulates Adrenal Gland to release Adrenaline and Nor-adrenaline into blood',
      'Raises blood pressure and increases heart rate',
      'Increases Carbon Monoxide (CO) content in blood, reducing haembound oxygen concentration',
      'Increases incidence of cancers of lung, urinary bladder, throat, bronchitis, emphysema & coronary heart disease'
    ],
    dependenceRisk: 'High',
    withdrawalSymptoms: ['Irritability and restlessness', 'Intense nicotine cravings', 'Concentration difficulty', 'Anxiety'],
    colorTheme: {
      primary: '#EF4444',
      border: 'border-rose-500/40',
      glow: 'shadow-rose-500/20',
      bgGlass: 'bg-rose-950/20',
      badgeBg: 'bg-rose-500/10',
      badgeText: 'text-rose-400'
    },
    ncertText: 'Tobacco has been used by human beings for more than 400 years. It is smoked, chewed or used as a snuff. Tobacco contains a large number of chemical substances including nicotine, an alkaloid. Nicotine stimulates adrenal gland to release adrenaline and nor-adrenaline into blood circulation, both of which raise blood pressure and increase heart rate. Smoking is associated with increased incidence of cancer of lungs, urinary bladder and throat, bronchitis, emphysema, coronary heart disease, gastric ulcer, etc.',
    plantDetails: {
      habitat: 'Cultivated worldwide in warm agricultural zones',
      partUsed: 'Cured leaves of Nicotiana tabacum',
      derivationMethod: 'Drying, curing, and processing leaves for smoking/chewing'
    }
  },
  {
    id: 'alcohol',
    name: 'Alcohol (Ethyl Alcohol)',
    chemicalName: 'Ethanol (C2H5OH)',
    botanicalSource: 'Fermented Grains / Sugars',
    sourcePlantLatin: 'Fermented Plant Juices / Cereals',
    commonNames: ['Liquor', 'Spirits', 'Beer', 'Wine'],
    intakeMethods: ['Oral Ingestion'],
    targetReceptors: 'Central Nervous System Receptors & Metabolic Enzymes in Liver',
    primaryNCERTEffects: [
      'Depresses Central Nervous System, impairing judgment, coordination & self-control',
      'Chronic intake causes severe liver damage (Cirrhosis) and fatty liver syndrome',
      'Leads to financial ruin, domestic violence, vandalism, and social stigma',
      'Abrupt discontinuation triggers characteristic withdrawal syndrome'
    ],
    dependenceRisk: 'Very High',
    withdrawalSymptoms: ['Anxiety and nervousness', 'Shakiness and tremors', 'Nausea and sweating', 'Severe insomnia & disorientation'],
    colorTheme: {
      primary: '#06B6D4',
      border: 'border-cyan-500/40',
      glow: 'shadow-cyan-500/20',
      bgGlass: 'bg-cyan-950/20',
      badgeBg: 'bg-cyan-500/10',
      badgeText: 'text-cyan-400'
    },
    ncertText: 'Chronic use of alcohol causes damage to central nervous system and liver (cirrhosis). Alcohol affects judgment, self-control, emotional stability and physical coordination. The addict becomes a cause of mental and financial distress to his entire family and society. Abrupt discontinuation of alcohol leads to withdrawal syndrome.',
    plantDetails: {
      habitat: 'Derived from agricultural crops (barley, grapes, sugarcane)',
      partUsed: 'Plant sugars, starches, and fruit juices',
      derivationMethod: 'Yeast fermentation of plant carbohydrates followed by distillation'
    }
  }
];

export const ORGAN_SYSTEMS: OrganSystem[] = [
  {
    id: 'cns',
    name: 'Central Nervous System (CNS)',
    description: 'Comprises the brain and spinal cord. Regulates body functions, alertness, mood, motor coordination, and pain perception.',
    affectedBy: ['opioids', 'cocaine', 'alcohol'],
    anatomicalNotes: {
      opioids: 'Opioid receptors in the CNS bind heroin/morphine, producing a depressant action and slowing down essential body functions.',
      cannabinoids: 'Affects brain perception and cognitive processing.',
      cocaine: 'Interferes with dopamine transport, generating hyper-stimulation, euphoria, and increased energy.',
      tobacco: 'Nicotine acts on brain nicotinic receptors, inducing psychological reliance.',
      alcohol: 'Depresses central nervous system function, impairing judgment, motor coordination, and self-control.'
    },
    coordinates: { cx: 200, cy: 110, r: 35 },
    glowColor: '#10B981'
  },
  {
    id: 'brain',
    name: 'Brain & Neuro-receptors',
    description: 'Primary center for cognitive awareness, emotion, dopamine transport pathways, and cannabinoid receptors.',
    affectedBy: ['cannabinoids', 'cocaine', 'opioids', 'alcohol'],
    anatomicalNotes: {
      opioids: 'Depresses neural pain pathways and slows respiratory response centers.',
      cannabinoids: 'Cannabinoid receptors are located principally in the brain, altering perception and cognitive behavior.',
      cocaine: 'Blocks dopamine reuptake transporters in synaptic clefts, causing continuous dopamine stimulation.',
      tobacco: 'Triggers reward pathways via rapid nicotine transport.',
      alcohol: 'Causes long-term structural brain damage and cognitive degradation.'
    },
    coordinates: { cx: 200, cy: 80, r: 28 },
    glowColor: '#8B5CF6'
  },
  {
    id: 'cardiovascular',
    name: 'Cardiovascular System',
    description: 'Heart and blood vessel network responsible for circulation, oxygen transport, and blood pressure maintenance.',
    affectedBy: ['cannabinoids', 'tobacco', 'cocaine'],
    anatomicalNotes: {
      opioids: 'Causes mild bradycardia and blood pressure suppression.',
      cannabinoids: 'Known for marked effects on the cardiovascular system, including elevated heart rate.',
      cocaine: 'Causes sharp spikes in heart rate and dangerous arterial vasoconstriction.',
      tobacco: 'Nicotine-induced adrenaline release raises blood pressure and increases heart rate. Carbon monoxide reduces haembound oxygen.',
      alcohol: 'Increases risk of cardiomyopathy and blood pressure dysregulation.'
    },
    coordinates: { cx: 215, cy: 210, r: 30 },
    glowColor: '#EF4444'
  },
  {
    id: 'gi_tract',
    name: 'Gastrointestinal (GI) Tract',
    description: 'Stomach, intestines, and digestive tract containing specialized cell surface receptors.',
    affectedBy: ['opioids', 'tobacco', 'alcohol'],
    anatomicalNotes: {
      opioids: 'Opioid receptors line the GI tract; binding slows intestinal motility and causes severe constipation.',
      cannabinoids: 'Alters appetite regulating signals.',
      cocaine: 'Reduces blood flow to digestive organs.',
      tobacco: 'Associated with increased incidence of gastric ulcers.',
      alcohol: 'Irritates stomach lining, contributing to gastritis and peptic ulceration.'
    },
    coordinates: { cx: 200, cy: 290, r: 32 },
    glowColor: '#F59E0B'
  },
  {
    id: 'adrenal',
    name: 'Adrenal Glands',
    description: 'Endocrine glands situated atop the kidneys that secrete emergency fight-or-flight hormones.',
    affectedBy: ['tobacco'],
    anatomicalNotes: {
      opioids: 'Indirectly depresses stress hormone axes.',
      cannabinoids: 'Minimal direct action reported in NCERT.',
      cocaine: 'Triggers sympathetic fight-or-flight discharge.',
      tobacco: 'Nicotine directly stimulates adrenal glands to release adrenaline and nor-adrenaline into blood circulation.',
      alcohol: 'Disrupts hormonal homeostasis during withdrawal.'
    },
    coordinates: { cx: 200, cy: 260, r: 22 },
    glowColor: '#EC4899'
  },
  {
    id: 'liver',
    name: 'Liver',
    description: 'Vital metabolic organ responsible for detoxification, glycogen storage, and biochemical synthesis.',
    affectedBy: ['alcohol'],
    anatomicalNotes: {
      opioids: 'Metabolized by liver enzymes.',
      cannabinoids: 'Hepatic metabolism of THC compounds.',
      cocaine: 'Hepatotoxicity at high toxic dosages.',
      tobacco: 'Increases metabolic toxin load.',
      alcohol: 'Chronic alcohol abuse causes severe liver damage, starting with fatty liver and progressing to irreversible Liver Cirrhosis.'
    },
    coordinates: { cx: 175, cy: 250, r: 25 },
    glowColor: '#06B6D4'
  },
  {
    id: 'lungs',
    name: 'Lungs & Respiratory System',
    description: 'Pulmonary alveoli and airways facilitating gas exchange between blood and atmospheric air.',
    affectedBy: ['tobacco', 'opioids'],
    anatomicalNotes: {
      opioids: 'Severe overdose depresses respiratory centers in brain, causing respiratory failure.',
      cannabinoids: 'Inhalation of burning plant matter damages bronchial linings.',
      cocaine: 'Snorting damages nasal mucosa and upper respiratory passages.',
      tobacco: 'Smoking causes lung cancer, throat cancer, chronic bronchitis, and alveolar wall breakdown (Emphysema). Reduces oxygen capacity.',
      alcohol: 'Inspiration risks during severe alcohol-induced coma.'
    },
    coordinates: { cx: 200, cy: 180, r: 35 },
    glowColor: '#3B82F6'
  }
];

export const PATHWAY_STAGES: PathwayStage[] = [
  {
    id: 1,
    title: 'Stage 1: First Use (Initiation)',
    subtitle: 'Curiosity, Peer Pressure & Experimentation',
    ncertDescription: 'The initial exposure to drugs or alcohol often stems from curiosity, need for adventure and excitement, peer pressure, or an attempt to escape academic and emotional stress.',
    keyMechanisms: [
      'Motivated by curiosity, thrill-seeking, or desire to experiment',
      'Social pressure from peers or desire to fit into peer groups',
      'Unfounded perception that taking drugs reduces stress or boosts performance',
      'Initial perception of personal control over usage'
    ],
    physiologicalChanges: 'Receptors receive initial chemical stimulation. No structural receptor modification has occurred yet.',
    iconName: 'Sparkles',
    badgeTitle: 'Pathologist Explorer'
  },
  {
    id: 2,
    title: 'Stage 2: Repeated Use (Habituation)',
    subtitle: 'Psychological Attachment & Receptor Tolerance',
    ncertDescription: 'Driven by psychological attachment to perceived effects like euphoria and a temporary feeling of well-being, the individual takes substances even when not needed.',
    keyMechanisms: [
      'Psychological attachment to euphoria and temporary well-being',
      'Tolerance level of body receptors gradually increases',
      'Receptors respond only to higher, intensified doses of drugs/alcohol',
      'Inherent drive to repeat usage despite understanding potential harm'
    ],
    physiologicalChanges: 'Cell surface receptors up-regulate tolerance levels, requiring progressively larger doses to produce the same physiological response.',
    iconName: 'Repeat',
    badgeTitle: 'Tolerance Tracker'
  },
  {
    id: 3,
    title: 'Stage 3: Dependence (Physical Reliance)',
    subtitle: 'Manifestation of Withdrawal Syndrome',
    ncertDescription: 'Dependence is the tendency of the body to manifest a characteristic and unpleasant withdrawal syndrome if regular dose of drugs/alcohol is abruptly discontinued.',
    keyMechanisms: [
      'Body becomes physically reliant on the continuous presence of the chemical',
      'Abrupt cessation triggers severe withdrawal symptoms: anxiety, shakiness, nausea, sweating',
      'Withdrawal symptoms are relieved only when regular drug intake is resumed',
      'Individual loses voluntary control over drug-seeking behavior'
    ],
    physiologicalChanges: 'Biochemical homeostatic balance is disrupted; normal physiological functioning requires constant presence of the drug.',
    iconName: 'AlertTriangle',
    badgeTitle: 'Dependence Specialist'
  },
  {
    id: 4,
    title: 'Stage 4: Addiction & Severe Consequences',
    subtitle: 'Compulsive Abuse & Systemic Impairment',
    ncertDescription: 'Addiction involves compulsive drug-seeking and usage despite devastating personal, social, family, and health consequences.',
    keyMechanisms: [
      'Compulsive drug intake regardless of medical, financial, or legal damage',
      'High risk of intravenous infections (HIV, Hepatitis B) from sharing unsterile needles',
      'Chronic organ damage: Liver Cirrhosis, CNS deterioration, respiratory failure',
      'Social isolation, domestic violence, vandalism, and emotional distress to family'
    ],
    physiologicalChanges: 'Structural damage to CNS and target organs; severe respiratory failure, heart failure, or cerebral hemorrhage risk upon overdose.',
    iconName: 'ShieldAlert',
    badgeTitle: 'Pathway Master'
  }
];

export const PREVENTION_STRATEGIES: PreventionStrategy[] = [
  {
    id: 'peer_pressure',
    title: '1. Avoid Undue Peer Pressure',
    subtitle: 'Respecting Individuality & Personal Limits',
    category: 'Peer Pressure',
    description: 'Every child has his/her own choice and personality, which should be respected and nurtured. A child should not be pushed unduly to perform beyond his/her threshold limits, whether in academics, sports, or other activities.',
    interactiveContent: {
      type: 'scenario',
      prompt: 'Scenario: At a social gathering, peers pressurize a student to try an unknown substance to "prove" courage and relieve exam stress. What is the NCERT-guided response?',
      choices: [
        {
          optionText: 'Firmly decline, state personal boundaries, and walk away or seek a trusted friend.',
          outcome: 'CORRECT (NCERT Strategy): Refusing undue peer pressure preserves personal autonomy and prevents initial experimentation.',
          isPositive: true
        },
        {
          optionText: 'Try a small dose just once to avoid feeling left out by friends.',
          outcome: 'INCORRECT: First use often leads to repeated use and receptor tolerance as described in NCERT Section 7.5.',
          isPositive: false
        }
      ]
    },
    ncertQuote: 'Every child has his/her own choice and personality, which should be respected and nurtured. A child should not be pushed unduly to perform beyond his/her threshold limits.'
  },
  {
    id: 'seeking_help',
    title: '2. Seeking Help from Parents and Peers',
    subtitle: 'Building a Trusted Support Network',
    category: 'Support Network',
    description: 'Help from parents and peers should be sought immediately so that one can guide appropriately. Help may even be sought from close and trusted friends. Getting proper advice to sort out problems helps vent feelings of anxiety and guilt.',
    interactiveContent: {
      type: 'network',
      prompt: 'Explore the 4 Pillars of Support:',
      nodes: [
        { role: 'Parents', description: 'Provide unconditional support, moral guidance, and calm understanding without judgment.', action: 'Share worries and academic stress early.' },
        { role: 'Teachers', description: 'Identify early behavioral changes and offer empathetic academic/personal guidance.', action: 'Discuss school stress and peer issues.' },
        { role: 'Trusted Peers', description: 'Close friends who listen without encouraging risky behaviors.', action: 'Vent feelings of anxiety and guilt.' },
        { role: 'Counsellors', description: 'Trained professionals providing objective psychological support.', action: 'Develop coping strategies.' }
      ]
    },
    ncertQuote: 'Help from parents and peers should be sought immediately so that one can guide appropriately. Getting proper advice to sort out problems helps vent feelings of anxiety and guilt.'
  },
  {
    id: 'education_counselling',
    title: '3. Education and Counselling',
    subtitle: 'Channelling Energy into Healthy Pursuits',
    category: 'Education & Lifestyle',
    description: 'Educating and counselling to face problems and stresses, and to accept disappointments and failures as part of life. It is important to channelize the child’s energy into healthy pursuits like sports, reading, music, yoga and other hobbies.',
    interactiveContent: {
      type: 'activities',
      prompt: 'Select Healthy Pursuits recommended in NCERT Section 7.5 to channel youth energy:',
      activities: [
        { title: 'Sports & Athletics', benefit: 'Builds physical stamina, teamwork, and natural endorphin release.', category: 'Physical' },
        { title: 'Yoga & Meditation', benefit: 'Promotes mental tranquility, stress reduction, and emotional balance.', category: 'Mindfulness' },
        { title: 'Music & Arts', benefit: 'Provides creative expression and emotional venting.', category: 'Creative' },
        { title: 'Reading & Hobbies', benefit: 'Stimulates cognitive growth and constructive leisure engagement.', category: 'Intellectual' }
      ]
    },
    ncertQuote: 'Educating and counselling to face problems and stresses, and to accept failures as part of life... channelize child’s energy into sports, reading, music, yoga and other hobbies.'
  },
  {
    id: 'danger_signs',
    title: '4. Looking for Danger Signs',
    subtitle: 'Early Identification by Parents & Teachers',
    category: 'Danger Signs',
    description: 'Alert parents and teachers must look for and identify warning signs in adolescents. Timely identification enables appropriate preventive and remedial measures.',
    interactiveContent: {
      type: 'scanner',
      prompt: 'NCERT Warning Signs Scanner (Identify key indicators described in Section 7.5):',
      dangerSigns: [
        { sign: 'Drop in Academic Performance', area: 'Academic', resolution: 'Sudden, unexplained decline in grades or missing classes.' },
        { sign: 'Unexplained Absence', area: 'Behavioral', resolution: 'Repeated truancy from school or college.' },
        { sign: 'Lack of Personal Hygiene', area: 'Personal', resolution: 'Neglect of cleanliness, grooming, and appearance.' },
        { sign: 'Withdrawal & Isolation', area: 'Psychological', resolution: 'Solitude, depression, fatigue, and loss of interest in hobbies.' },
        { sign: 'Aggressive & Rebellious Behavior', area: 'Social', resolution: 'Deteriorating relationships with family and friends.' }
      ]
    },
    ncertQuote: 'Alert parents and teachers need to look for and identify warning signs... Those who spot sign must not hesitate to bring this to notice of parents or teachers.'
  },
  {
    id: 'medical_help',
    title: '5. Seeking Professional and Medical Help',
    subtitle: 'Rehabilitation & De-Addiction Programs',
    category: 'Medical Help',
    description: 'A lot of help is available in the form of highly qualified psychologists, psychiatrists, and de-addiction and rehabilitation programs to help individuals who have unfortunately got into the quagmire of drug/alcohol abuse.',
    interactiveContent: {
      type: 'scenario',
      prompt: 'What is the goal of professional medical help according to NCERT?',
      choices: [
        {
          optionText: 'With sufficient willpower and professional medical support, the affected individual can get completely cured and lead a normal, healthy life.',
          outcome: 'CORRECT (NCERT standard): Professional rehabilitation and medical guidance enable complete recovery and reintegration.',
          isPositive: true
        },
        {
          optionText: 'Addiction is impossible to treat and medical help only offers temporary isolation.',
          outcome: 'INCORRECT: NCERT explicitly states that with proper medical help and strong willpower, individuals can be completely cured.',
          isPositive: false
        }
      ]
    },
    ncertQuote: 'With proper guidance and help, individuals can get completely cured and lead a normal and healthy life.'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    type: 'mcq',
    question: 'According to NCERT Class 12, what is the chemical name of Heroin (Smack)?',
    options: ['Diacetylmorphine', 'Tetrahydrocannabinol', 'Erythroxylum alkaloid', 'Nicotine sulfate'],
    correctAnswer: 0,
    explanation: 'Heroin (smack) is chemically diacetylmorphine, a white, odorless, bitter crystalline compound obtained by acetylation of morphine.',
    ncertRef: 'Section 7.5 - Opioids (Page 158)'
  },
  {
    id: 'q2',
    type: 'mcq',
    question: 'Which plant serves as the natural source of Opioids (Morphine)?',
    options: ['Cannabis sativa', 'Papaver somniferum', 'Erythroxylum coca', 'Atropa belladonna'],
    correctAnswer: 1,
    explanation: 'Morphine is extracted from the latex of the opium poppy plant, Papaver somniferum.',
    ncertRef: 'Section 7.5 - Opioids (Page 158)'
  },
  {
    id: 'q3',
    type: 'mcq',
    question: 'Cannabinoids interact with receptors present principally in which part of the human body?',
    options: ['Gastrointestinal Tract', 'Brain', 'Adrenal Glands', 'Liver'],
    correctAnswer: 1,
    explanation: 'Cannabinoids bind to specific cannabinoid receptors present principally in the human brain.',
    ncertRef: 'Section 7.5 - Cannabinoids (Page 159)'
  },
  {
    id: 'q4',
    type: 'mcq',
    question: 'Cocaine interferes with the transport of which key neuro-transmitter in the central nervous system?',
    options: ['Serotonin', 'Acetylcholine', 'Dopamine', 'Adrenaline'],
    correctAnswer: 2,
    explanation: 'Cocaine (obtained from Erythroxylum coca) interferes with the transport of the neuro-transmitter dopamine.',
    ncertRef: 'Section 7.5 - Cocaine (Page 159)'
  },
  {
    id: 'q5',
    type: 'mcq',
    question: 'Nicotine in tobacco stimulates which endocrine gland to release adrenaline and nor-adrenaline?',
    options: ['Pituitary Gland', 'Thyroid Gland', 'Adrenal Gland', 'Pancreas'],
    correctAnswer: 2,
    explanation: 'Nicotine stimulates the adrenal gland to release adrenaline and nor-adrenaline into blood circulation, raising blood pressure and heart rate.',
    ncertRef: 'Section 7.5 - Tobacco (Page 159)'
  },
  {
    id: 'q6',
    type: 'matching',
    question: 'Match each substance to its correct Botanical Source Plant:',
    matchingPairs: [
      { left: 'Opioids / Morphine', right: 'Papaver somniferum' },
      { left: 'Cannabinoids (Ganja/Charas)', right: 'Cannabis sativa' },
      { left: 'Cocaine / Coke', right: 'Erythroxylum coca' },
      { left: 'Tobacco / Nicotine', right: 'Nicotiana tabacum' }
    ],
    correctAnswer: {
      'Opioids / Morphine': 'Papaver somniferum',
      'Cannabinoids (Ganja/Charas)': 'Cannabis sativa',
      'Cocaine / Coke': 'Erythroxylum coca',
      'Tobacco / Nicotine': 'Nicotiana tabacum'
    },
    explanation: 'Correct botanical sources as defined in NCERT 7.5.',
    ncertRef: 'Section 7.5 - Drug Sources'
  },
  {
    id: 'q7',
    type: 'mcq',
    question: 'Which of the following is defined by NCERT as the tendency of the body to manifest unpleasant withdrawal symptoms if regular doses are abruptly discontinued?',
    options: ['Receptor Tolerance', 'Dependence', 'Hallucination', 'Sedation'],
    correctAnswer: 1,
    explanation: 'Dependence is the tendency of the body to manifest a characteristic and unpleasant withdrawal syndrome if regular dose of drugs/alcohol is abruptly discontinued.',
    ncertRef: 'Section 7.5 - Addiction and Dependence (Page 160)'
  }
];

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    id: 'g1',
    term: 'Papaver somniferum',
    category: 'Botanical',
    definition: 'The opium poppy plant, from whose unripened capsule latex morphine and opioids are harvested.',
    ncertContext: 'Source plant for morphine and heroin (diacetylmorphine).',
    relatedSubstances: ['opioids']
  },
  {
    id: 'g2',
    term: 'Diacetylmorphine',
    category: 'Chemical',
    definition: 'White, odorless, bitter crystalline compound produced by acetylation of morphine; commonly known as heroin or smack.',
    ncertContext: 'The active chemical substance in Heroin.',
    relatedSubstances: ['opioids']
  },
  {
    id: 'g3',
    term: 'Cannabis sativa',
    category: 'Botanical',
    definition: 'Hemp plant whose inflorescences, leaves, and resin are processed to produce marijuana, hashish, charas, and ganja.',
    ncertContext: 'Source plant of natural cannabinoids.',
    relatedSubstances: ['cannabinoids']
  },
  {
    id: 'g4',
    term: 'Erythroxylum coca',
    category: 'Botanical',
    definition: 'Plant native to South America, source of coca alkaloid (cocaine).',
    ncertContext: 'Produces cocaine which interferes with dopamine transport.',
    relatedSubstances: ['cocaine']
  },
  {
    id: 'g5',
    term: 'Dopamine',
    category: 'Physiological',
    definition: 'Neuro-transmitter in the CNS responsible for reward mechanisms, movement, and mood regulation.',
    ncertContext: 'Transport of dopamine is blocked by cocaine, producing euphoria and CNS stimulation.',
    relatedSubstances: ['cocaine']
  },
  {
    id: 'g6',
    term: 'Withdrawal Syndrome',
    category: 'Psychological',
    definition: 'Unpleasant physiological reactions (anxiety, shakiness, nausea, sweating) occurring when regular drug use is abruptly discontinued.',
    ncertContext: 'The hallmark characteristic of physical dependence.',
    relatedSubstances: ['opioids', 'alcohol', 'tobacco', 'cocaine']
  },
  {
    id: 'g7',
    term: 'Cirrhosis',
    category: 'Medical',
    definition: 'Irreversible liver disease characterized by replacement of healthy liver tissue with scar tissue, caused by chronic alcohol abuse.',
    ncertContext: 'Long-term pathology of chronic alcohol abuse.',
    relatedSubstances: ['alcohol']
  },
  {
    id: 'g8',
    term: 'Emphysema',
    category: 'Medical',
    definition: 'Chronic lung disease involving breakdown of alveolar walls, leading to reduced surface area for gas exchange.',
    ncertContext: 'Direct health hazard associated with tobacco smoking.',
    relatedSubstances: ['tobacco']
  }
];

export const ACHIEVEMENT_BADGES: Badge[] = [
  {
    id: 'b1',
    title: 'Botanist Scholar',
    description: 'Explored all drug categories and plant sources in Module 1.',
    icon: 'Leaf',
    unlocked: false
  },
  {
    id: 'b2',
    title: 'Anatomy Master',
    description: 'Simulated effects on all human body systems in Module 2.',
    icon: 'Activity',
    unlocked: false
  },
  {
    id: 'b3',
    title: 'Pathway Analyst',
    description: 'Analyzed all 4 stages of the Addiction Pathway in Module 3.',
    icon: 'TrendingUp',
    unlocked: false
  },
  {
    id: 'b4',
    title: 'Prevention Champion',
    description: 'Completed all 5 interactive prevention strategies in Module 5.',
    icon: 'ShieldCheck',
    unlocked: false
  },
  {
    id: 'b5',
    title: 'Master Biologist',
    description: 'Scored 100% in the Knowledge Challenge Quiz.',
    icon: 'Award',
    unlocked: false
  }
];
