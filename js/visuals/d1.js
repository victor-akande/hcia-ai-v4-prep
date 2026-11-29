window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "1.1": {
  "tagline": "What AI is, who defined it, how AI, ML and DL nest, and the schools, elements and types you must not mix up.",
  "glance": [
   {
    "icon": "book",
    "title": "Three founding statements",
    "text": "Turing asked \"Can machines think?\" in 1950; McCarthy coined \"artificial intelligence\" in 1956; Minsky defined AI by tasks that need human intelligence."
   },
   {
    "icon": "brain",
    "title": "Gardner's eight intelligences",
    "text": "Intelligence is multi-dimensional: linguistic, logical, spatial, bodily, musical, inter-personal, intra-personal and naturalist. No AI covers all eight like a person."
   },
   {
    "icon": "layers",
    "title": "AI > ML > DL",
    "text": "AI is the area of research, ML is the way to implement it, and DL, born from neural network research, is the current mainstream."
   },
   {
    "icon": "network",
    "title": "Three schools of thought",
    "text": "Symbolism reasons over symbols with logic, connectionism builds from neurons, and behaviorism learns through perception and action in an environment."
   },
   {
    "icon": "gear",
    "title": "Three elements",
    "text": "Computing power is the engine, data is the fuel and powerhouse, and algorithms are the brain and command center of AI systems."
   },
   {
    "icon": "robot",
    "title": "Strong versus weak AI",
    "text": "Strong AI would be self-aware with its own values and worldview. Every deployed system today, including large language models, is weak AI."
   }
  ],
  "flow": {
   "title": "The AI industry ecosystem, bottom up",
   "steps": [
    "Chips and infrastructure",
    "Frameworks and platforms",
    "Technologies and models",
    "Industry applications"
   ]
  },
  "compare": {
   "title": "The three schools of AI",
   "cols": [
    "School",
    "Also called",
    "Origin",
    "Primitive of intelligence"
   ],
   "rows": [
    [
     "Symbolism",
     "Logicism, Psychologism, Computerism",
     "Mathematical logic",
     "Symbols and inference"
    ],
    [
     "Connectionism",
     "Bionicsism, Physiologism",
     "Bionics, brain models",
     "Neurons and connections"
    ],
    [
     "Behaviorism",
     "Evolutionism, Cyberneticsism",
     "Cybernetics (control theory)",
     "Perception and action"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "T-50, Mc-56",
    "text": "Turing 1950 asks the question; McCarthy 1956 names the field. Time order is T-M-M: Turing, McCarthy, then Minsky's task definition. If an option gives Turing 1956, it is wrong.",
    "after": 0
   },
   {
    "type": "contrast",
    "title": "Inter is between, intra is within",
    "text": "Inter-personal pairs with Social (between people, like the Internet between computers). Intra-personal pairs with Introspective (within yourself). Emotional and Creative are not on Gardner's list of eight.",
    "after": 1
   },
   {
    "type": "chunking",
    "title": "Logic, Body, Evolve",
    "text": "Symbolism thinks with Logic (LPC: Logicism, Psychologism, Computerism). Connectionism thinks with the Body's neurons (Bionics, Physiology). Behaviorism Evolves through Control (Evolutionism, Cybernetics).",
    "after": 4
   },
   {
    "type": "visual",
    "title": "The car of AI",
    "text": "Picture a car: computing power is the engine, data is the fuel in the tank, the algorithm is the driver's brain giving commands. The exam swaps these metaphors; the car keeps them in place.",
    "after": 5
   }
  ],
  "naija": [
   {
    "icon": "home",
    "title": "Agbada inside agbada inside agbada",
    "text": "Think of an owambe outfit: the big <b>agbada</b> on the outside, the <b>buba</b> under it, and the <b>sokoto</b> underneath. AI is the agbada, the whole field of research. Machine learning is the buba, one way of wearing it, by learning from data. Deep learning is the inner layer, the current mainstream from neural networks. Every DL system is ML and AI, but a 1980s loan system of 400 hand-written IF-THEN rules is agbada without buba: <b>AI but not ML</b>. That nesting is what the exam tests.",
    "after": 3
   },
   {
    "icon": "money",
    "title": "Generator, diesel and the operator",
    "text": "When NEPA takes light, your shop runs on three things. The <b>generator</b> is computing power, the engine. The <b>diesel</b> is data, the fuel; no diesel, no light, however big the generator. The <b>operator</b> who knows when to start, load and service it is the algorithm, the brain and command center. Deep learning exploded after about 2012 because the diesel (big labelled datasets) and bigger generators (GPUs) finally arrived for algorithms that already existed. Remember: <b>engine, fuel, brain</b>.",
    "after": 5
   },
   {
    "icon": "chat",
    "title": "The fluent customer-care agent",
    "text": "A bank chatbot answers your BVN question in perfect English at 2 a.m. and even jokes with you. Is it strong AI? No. It has no self-awareness, no values of its own, no instinct to survive if the bank switches it off. It only <i>appears</i> intelligent, which is the definition of <b>weak AI</b>. Strong AI would think independently with its own worldview, and it remains theoretical. On the exam, high capability never makes a system strong AI; only self-awareness would.",
    "after": 7
   }
  ]
 },
 "1.2": {
  "tagline": "Teaching machines to read and to see: the core tasks of natural language processing and computer vision.",
  "glance": [
   {
    "icon": "chat",
    "title": "NLP in one line",
    "text": "Natural language processing lets computers understand (NLU) and generate (NLG) human language. It grew from rules, to ML and DL, to large language models."
   },
   {
    "icon": "filter",
    "title": "Text classification",
    "text": "Input: an article plus a fixed category set. Output: one predicted category. Sentiment analysis of product reviews is the classic example."
   },
   {
    "icon": "key",
    "title": "Sequence labeling",
    "text": "One label per token, same length as the input. POS tagging and NER: Huawei is ORG, Shenzhen and China are LOC, other words are O."
   },
   {
    "icon": "link",
    "title": "Knowledge graphs",
    "text": "Entities and relationships stored as a graph of triples. NLP builds them: NER finds the nodes and relation extraction finds the edges."
   },
   {
    "icon": "eye",
    "title": "Computer vision",
    "text": "Simulates human vision: classification, object detection (what and where), segmentation, tracking across frames, OCR and image generation."
   },
   {
    "icon": "grid",
    "title": "Granularity ladder",
    "text": "Classification gives one label per image, detection a label plus box per object, semantic segmentation a label for every single pixel."
   }
  ],
  "flow": {
   "title": "Three stages of NLP",
   "steps": [
    "Rules and linguistic theories",
    "Machine and deep learning",
    "Large language models"
   ]
  },
  "compare": {
   "title": "CV tasks by output",
   "cols": [
    "Task",
    "Output"
   ],
   "rows": [
    [
     "Image classification",
     "One label per image"
    ],
    [
     "Object detection",
     "Label plus bounding box per object"
    ],
    [
     "Semantic segmentation",
     "Label per pixel"
    ],
    [
     "Object tracking",
     "Trajectory per object across frames"
    ],
    [
     "OCR",
     "Editable characters from an image"
    ],
    [
     "Image generation",
     "Super resolution, style migration, inpainting"
    ]
   ]
  },
  "hooks": [
   {
    "type": "contrast",
    "title": "One label or many labels",
    "text": "Text classification gives one label for the whole text; sequence labeling gives a label for every word. If a question says \"a label for every word\", answer sequence labeling.",
    "after": 4
   },
   {
    "type": "rhyme",
    "title": "Graph is for words, not for frames",
    "text": "A knowledge graph is built by NLP, so it is the wrong option in any list of computer vision applications. Semantic segmentation, intelligent driving and video analysis are the CV ones.",
    "after": 5
   },
   {
    "type": "acronym",
    "title": "SSI = Super, Style, Inpaint",
    "text": "Image generation has three sub-tasks: Super resolution (low to high resolution), Style migration (apply one image's style to another) and Inpainting (repair damaged photos and video).",
    "after": 7
   },
   {
    "type": "chunking",
    "title": "Detect one frame, track many",
    "text": "Detection answers what and where in a single frame. Tracking links those detections across frames to get a trajectory. Segmentation methods: connected component, motion and object.",
    "after": 7
   }
  ],
  "naija": [
   {
    "icon": "bank",
    "title": "The bank's complaint desk",
    "text": "A Lagos bank receives 10,000 complaint emails a day and must route each to one of five fixed desks: card, loan, transfer, fraud, other. That is <b>text classification</b>: the input is one email plus the <b>fixed category set</b>, the output is one predicted label. Because the categories are fixed in advance, it is supervised. If the model routes 9,200 correctly, accuracy is 92%. A reviewer's \"I was not happy\" landing in negative is sentiment analysis, the most common form.",
    "after": 3
   },
   {
    "icon": "users",
    "title": "The NIN enrolment officer",
    "text": "At a NIN centre, the officer reads your form word by word and tags each part: this word is a <b>name</b>, this is a <b>location</b> (Ikeja, Lagos), this is an <b>organisation</b> (your employer), and the rest are ordinary words. That is <b>named entity recognition</b>, a sequence labeling task: one tag per token, output as long as the input. In the course example, Huawei is ORG, Shenzhen and China are LOC, and everything else is O, outside any entity.",
    "after": 4
   },
   {
    "icon": "car",
    "title": "The LASTMA camera at Ojota",
    "text": "One traffic camera frame can be read four ways. <b>Classification</b>: one label for the whole frame, \"traffic jam\". <b>Detection</b>: nine boxes, each labelled \"car\", answering what and where. <b>Semantic segmentation</b>: every one of the 1920 x 1080 = 2,073,600 pixels labelled road, bus, keke or pedestrian. <b>Tracking</b>: following that danfo from frame to frame to see it beat the red light. <b>OCR</b> then reads its plate number into editable text. Same picture, different output granularity.",
    "after": 7
   }
  ]
 },
 "1.3": {
  "tagline": "Why bigger models behave differently: scaling laws, the Transformer, model sizes, emergence, ICL and chain-of-thought.",
  "glance": [
   {
    "icon": "stack",
    "title": "What makes it large",
    "text": "Large-scale data, large-scale model and large-scale compute. A foundation model is trained once on general data, then adapted to many tasks."
   },
   {
    "icon": "trend",
    "title": "Scaling law",
    "text": "Model size up exponentially gives performance up linearly. Each extra step of improvement needs a multiplicative jump in parameters."
   },
   {
    "icon": "scale",
    "title": "Chinchilla law",
    "text": "Model size and training tokens should scale at equal rates. Double the parameters, double the data; about 20 tokens per parameter."
   },
   {
    "icon": "clock",
    "title": "Where it came from",
    "text": "Seq2Seq in 2014 did end-to-end translation on RNNs. Google's Transformer in 2017 replaced recurrence with attention and became the origin of foundation models."
   },
   {
    "icon": "bulb",
    "title": "Emergence, ICL and CoT",
    "text": "Past a certain scale, abilities appear suddenly. In-context learning and chain-of-thought are the two task types considered emergent."
   },
   {
    "icon": "layers",
    "title": "Pre-train, then adapt",
    "text": "Pre-training gives a general foundation model; fine-tuning on quality industry data gives industry- and scenario-specific models at far lower cost."
   }
  ],
  "flow": {
   "title": "How a foundation model is made",
   "steps": [
    "Massive general data",
    "Pre-training",
    "General foundation model",
    "Industry fine-tuning",
    "Scenario-specific model"
   ]
  },
  "compare": {
   "title": "Model sizes on the slides",
   "cols": [
    "Model",
    "Parameters",
    "Training tokens"
   ],
   "rows": [
    [
     "VGG16",
     "138M",
     "Not applicable"
    ],
    [
     "ResNet152",
     "60.19M",
     "Not applicable"
    ],
    [
     "GPT-3",
     "175B",
     "3000B (slide)"
    ],
    [
     "GPT-4",
     "About 1.76T (estimated)",
     "13T"
    ],
    [
     "LLaMA 3",
     "8-70B",
     "15T"
    ],
    [
     "PaLM 2",
     "340B",
     "3.6T"
    ],
    [
     "T5",
     "11B",
     "34B"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "Size goes exponential, score goes linear",
    "text": "Scaling law: grow the model tenfold, gain a fixed step of performance. Chinchilla: grow the model, grow the tokens at the same rate. Emergence: not a slope but a sudden jump.",
    "after": 1
   },
   {
    "type": "number",
    "title": "14 recurs, 17 attends",
    "text": "2014 Seq2Seq is built on RNNs (recurrence); 2017 Google Transformer, \"Attention Is All You Need\". Three years separate recurrence from attention.",
    "after": 2
   },
   {
    "type": "number",
    "title": "VGG 138 million, GPT-3 175 billion",
    "text": "VGG16 has 138M parameters, ResNet152 60.19M; GPT-3 has 175B, about 1,270 times VGG16. LLaMA 3 kept 8-70B but trained on 15T tokens, the Chinchilla idea in practice.",
    "after": 3
   },
   {
    "type": "story",
    "title": "27 apples wrong, 9 apples right",
    "text": "Standard prompting answers the cafeteria question with 27 and fails. Chain-of-thought shows the steps (23 minus 20 is 3, plus 6 is 9) and gets 9. CoT adds intermediate steps; ICL gives only input-output pairs.",
    "after": 7
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "WAEC preparation and the Chinchilla rule",
    "text": "Imagine two students preparing for WAEC. One has a huge brain but reads only one past-question booklet; the other has an average brain and reads twenty. Neither is well prepared. Chinchilla says brain size and reading must grow <b>together</b>: double the parameters, double the training tokens, about 20 tokens per parameter. A 70B model needs about 1.4T tokens. Many early large models were the first student, big but <b>under-trained</b>. The exam phrase is \"model size and training tokens scale at equal rates\".",
    "after": 1
   },
   {
    "icon": "hospital",
    "title": "The house officer and the specialist",
    "text": "A medical school spends years giving every graduate broad general knowledge; that is <b>pre-training</b>, expensive and done by few institutions. A teaching hospital then trains a house officer for a few months in paediatrics using its own case notes; that is <b>fine-tuning on quality industry data</b>, cheap by comparison. The result is a scenario-specific specialist. This is why a Nigerian hospital does not pre-train its own model: it adapts an existing foundation model with its clinical records.",
    "after": 5
   },
   {
    "icon": "money",
    "title": "The POS agent who shows her working",
    "text": "Ask a POS agent \"I withdrew 23,000, paid back 20,000, then collected 6,000; how much do I have?\" If she just blurts a number, she may say 27,000. If she writes it out on her notebook (23 minus 20 is 3, plus 6 is 9), she arrives at 9,000. That written working is <b>chain-of-thought</b>: intermediate steps in the prompt that make complex reasoning reliable. Giving her only a few past question-and-answer pairs, without steps, would be <b>in-context learning</b>.",
    "after": 7
   }
  ]
 },
 "1.4": {
  "tagline": "The DeepSeek story: who built it, what each release did, why it spread so fast and how it changed AI.",
  "glance": [
   {
    "icon": "users",
    "title": "Founder and parent firm",
    "text": "DeepSeek was launched by Liang Wenfeng, co-founder of the quantitative investment firm High-Flyer, and founded in July 2023."
   },
   {
    "icon": "chip",
    "title": "DeepSeek-V3",
    "text": "671 billion parameters, trained in 55 days at one-tenth the cost of similar models, beating Llama 3.1 and Qwen 2.5 and rivaling GPT-4o."
   },
   {
    "icon": "brain",
    "title": "DeepSeek-R1",
    "text": "January 2025 reasoning model on par with OpenAI o1, trained with large-scale reinforcement learning, and supporting model distillation."
   },
   {
    "icon": "rocket",
    "title": "Viral growth",
    "text": "Top download in 140 markets by January 31, 2025; 110 million downloads and nearly 97 million weekly active users by February 9; 2,700% weekly growth."
   },
   {
    "icon": "money",
    "title": "Why it is cheap",
    "text": "Mixture-of-experts activates about 37B of 671B parameters per token, plus attention compression and FP8 training, so API prices can be low."
   },
   {
    "icon": "factory",
    "title": "Industry adoption",
    "text": "Huawei Celia linked R1 beta on February 5; Geely and Dongfeng integrated on February 7; Henan Yunfei used it for plant protection."
   }
  ],
  "flow": {
   "title": "DeepSeek release timeline",
   "steps": [
    "07/2023 Founded",
    "11/2023 Coder, LLM Chat",
    "05/2024 V2",
    "11/2024 R1-Lite-Preview",
    "12/2024 V3",
    "01/2025 R1"
   ]
  },
  "compare": {
   "title": "DeepSeek releases",
   "cols": [
    "Release",
    "Date",
    "Key fact"
   ],
   "rows": [
    [
     "DeepSeek LLM Chat",
     "11/2023",
     "67 billion parameters"
    ],
    [
     "DeepSeek-V2",
     "05/2024",
     "Seventh in University of Waterloo ranking"
    ],
    [
     "R1-Lite-Preview",
     "11/2024",
     "Claimed to exceed OpenAI o1 in reasoning"
    ],
    [
     "DeepSeek-V3",
     "12/2024",
     "671B, 55 days, one-tenth cost"
    ],
    [
     "DeepSeek-R1",
     "01/2025",
     "On par with o1, supports distillation"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "671, 55, one-tenth",
    "text": "V3 in three numbers: 671 billion parameters, 55 days of training, one-tenth the cost. Then add its rivals: beats Llama 3.1 and Qwen 2.5, rivals GPT-4o.",
    "after": 0
   },
   {
    "type": "contrast",
    "title": "V talks, R thinks",
    "text": "The V series (V2, V3) are general chat models that answer directly. The R series (R1-Lite-Preview, R1) are reasoning models that think in long chains of thought first, competing with o1.",
    "after": 0
   },
   {
    "type": "number",
    "title": "140, 110, 97, 2,700",
    "text": "140 markets topped (January 31, 2025); 110 million downloads and about 97 million weekly active users (February 9); 2,700% week-on-week growth, from 2.26 million to 63 million.",
    "after": 1
   },
   {
    "type": "number",
    "title": "Huawei on the 5th, cars on the 7th",
    "text": "February 5: Huawei Celia links DeepSeek-R1 beta. February 7: Geely's Xingrui model and Dongfeng's whole passenger lineup (MHERO, eπ, Aeolus, Nammi). The farm case is Henan Yunfei.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "The big firm with specialist partners",
    "text": "A big Lagos law firm has 671 lawyers on its books, but a land-dispute client is attended to by only the handful of property specialists, about 37 of them. The firm keeps all 671 on payroll (storage), but each case only costs the time of the few who work it (compute). That is <b>mixture-of-experts</b>: only about 37B of DeepSeek-V3's 671B parameters, roughly 5.5%, activate per token. It is a key reason for the <b>one-tenth training cost</b> and low API prices.",
    "after": 2
   },
   {
    "icon": "book",
    "title": "The JAMB lesson-teacher and the student",
    "text": "A brilliant lesson-teacher solves hundreds of JAMB maths questions, writing out every step. A younger student studies those worked solutions and learns to reason almost as well, though his brain is far smaller. That is <b>model distillation</b>: the large teacher (DeepSeek-R1) generates answers with reasoning traces, and a small student model is trained to reproduce them. A distilled 7B student needs about 14 GB, small enough for one workstation, while the 671B teacher needs a multi-accelerator server.",
    "after": 5
   },
   {
    "icon": "bank",
    "title": "Why the bank chose open weights",
    "text": "A Nigerian bank's compliance team will not send customer BVN records to a foreign API. A <b>closed model</b> such as GPT-4o can only be used through the vendor's API. DeepSeek's <b>open weights</b> can be downloaded, inspected, deployed on the bank's own servers and fine-tuned on its own data, which keeps data in-house and satisfies regulators. That is why open source is listed as a main driver of DeepSeek's popularity and its rapid enterprise adoption.",
    "after": 5
   }
  ]
 },
 "1.5": {
  "tagline": "AI at work: from expert systems to generative AI, with mining, nature, science and government cases.",
  "glance": [
   {
    "icon": "clock",
    "title": "Three capability stages",
    "text": "Human rules plus machine execution (from 1956), perception and understanding (big data plus deep learning), then cognition, generation and creation (foundation models)."
   },
   {
    "icon": "chat",
    "title": "ChatGPT",
    "text": "OpenAI's dialogue system reached over 100 million active users in two months, the fastest-growing consumer app of its time; now GPT-4o."
   },
   {
    "icon": "factory",
    "title": "Intelligent mining",
    "text": "Inspection robots for electromechanical chambers; AI video and sound detection underground, including belt tear and deviation monitoring on belts over 20 km."
   },
   {
    "icon": "speaker",
    "title": "Nature Guardian",
    "text": "RFCx solar acoustic devices with Huawei Cloud protect Darwin's foxes in Chile's Nahuelbuta Mountains; each covers 3 km² around the clock."
   },
   {
    "icon": "atom",
    "title": "AI4Science",
    "text": "Four universal models: life, materials, fluids and electromagnetism. The weather model runs on 1 device in 10 seconds versus 3,000 servers for 5 hours."
   },
   {
    "icon": "shield",
    "title": "Government model",
    "text": "100 billion parameters, hybrid architecture, pre-trained on government service knowledge, with five major skills for sensing, recognition, processing and decision-making."
   }
  ],
  "flow": {
   "title": "From rules to AGI",
   "steps": [
    "1956 rules and execution",
    "Perception and understanding",
    "Generation and creation",
    "Multi-model systems (5-10 years)",
    "AGI (10+ years)"
   ]
  },
  "compare": {
   "title": "AI4Science headline figures",
   "cols": [
    "Case",
    "Before",
    "With AI"
   ],
   "rows": [
    [
     "10-day weather forecast",
     "3,000 servers, 5 hours",
     "1 device, 10 seconds"
    ],
    [
     "Forecast quality",
     "Traditional NWP",
     "20% more accurate, 10,000x faster"
    ],
    [
     "Drug lead discovery",
     "Years",
     "About one month"
    ],
    [
     "Drug compounds",
     "Manual experiments",
     "1.7 billion learned, 100 million novel"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "100 trillion meets 100 trillion",
    "text": "The AGI comparison point: 100 trillion parameters versus 100 trillion synapses in the human brain. AGI is placed 10+ years out; multi-model collaboration systems 5-10 years out.",
    "after": 0
   },
   {
    "type": "chunking",
    "title": "Behaviour versus operation",
    "text": "Mining violations come in two piles. Behaviour: no helmet, smoking, passing under equipment, walking in laneways, sitting on belts. Operational: errors during gas drainage and water inspection and drainage.",
    "after": 2
   },
   {
    "type": "number",
    "title": "3,000 for 5, 1 for 10",
    "text": "Traditional weather prediction: 3,000 servers for 5 hours. AI weather model: 1 device for 10 seconds. Results: 20% more accurate, 10,000x faster, about 80 typhoons a year worldwide.",
    "after": 4
   },
   {
    "type": "acronym",
    "title": "LMFE = Life, Materials, Fluids, Electromagnetism",
    "text": "The four universal AI4Science models. Read LMFE as \"Let Me Find Everything\": life, materials, fluids, electromagnetism, unified under one universal AI4Science model.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "factory",
    "title": "The night watchman who never sleeps",
    "text": "At a refinery substation, a technician used to walk round on a schedule, so a fault at 2 a.m. could wait until morning. Replace him with an <b>automatic inspection robot</b> and you get unattended, 24-hour monitoring of the electromechanical chamber. On a 20 km conveyor, AI <b>video surveillance</b> spots a worker without a helmet or a belt drifting off line, and <b>sound detection</b> hears a pump that is grinding wrongly. This is the mining case: robots and machine vision taking hazardous, repetitive inspection.",
    "after": 2
   },
   {
    "icon": "shield",
    "title": "Forest guards in Omo reserve",
    "text": "Picture solar boxes with microphones hung on trees in a forest reserve, each listening over 3 km² day and night. They send sound over wireless networks to the cloud, where a model recognises bird and animal calls, a <b>gunshot</b> or a <b>chainsaw</b>. When a threat is heard, rangers get a real-time alarm on their phones. That is <b>Nature Guardian</b> from RFCx with Huawei Cloud, protecting Darwin's foxes in Chile's Nahuelbuta Mountains. A 60 km² reserve needs at least 20 devices.",
    "after": 3
   },
   {
    "icon": "cloud",
    "title": "NiMet with one laptop",
    "text": "Traditional numerical weather prediction is like solving every physics equation by hand in a huge office of 3,000 clerks for 5 hours. An AI weather model has studied decades of past weather, so it just recognises the pattern: <b>1 device, 10 seconds</b> for a 10-day forecast. It is <b>20% more accurate</b> and <b>10,000x faster</b>, using a 3D weather model and hierarchical temporal aggregation. For a country that plans planting and flights around the rains, that speed is the whole point.",
    "after": 4
   }
  ]
 },
 "1.6": {
  "tagline": "The hard questions about AI: fake media, ethics, jobs, privacy, ownership, and the market and technology ahead.",
  "glance": [
   {
    "icon": "eye",
    "title": "Seeing is no longer believing",
    "text": "GANs and multimodal models fake media. Lyrebird imitates a voice from several minutes of samples; Deepfake generates videos with fake faces."
   },
   {
    "icon": "scale",
    "title": "Four ethical concerns",
    "text": "Discrimination and stigmatisation, autonomous decision-making that cannot be traced back, decisions that cannot be explained, and harm to dignity, mind and body."
   },
   {
    "icon": "users",
    "title": "Jobs",
    "text": "AI may replace repetitive and hazardous work, as the steam engine replaced horses, while creating new jobs in data, models, AI operations and governance."
   },
   {
    "icon": "lock",
    "title": "Privacy at three levels",
    "text": "Users give or refuse consent; society writes privacy clauses, rules and supervision; developers use confidential computing, model privacy protection, federated or adversarial learning."
   },
   {
    "icon": "chart",
    "title": "Growing market",
    "text": "Global AI market USD 638.2 billion in 2024; AI IT investment from 128.8 billion (2022) to 423.6 billion (2027), about 26.9% CAGR."
   },
   {
    "icon": "robot",
    "title": "AGI and embodied AI",
    "text": "AGI can implement any intelligent human activity across domains and modalities. Embodied AI implants AI in physical objects that perceive and act."
   }
  ],
  "compare": {
   "title": "Three concepts not to confuse",
   "cols": [
    "Concept",
    "Defining feature"
   ],
   "rows": [
    [
     "Strong AI",
     "Self-awareness, own values and worldview"
    ],
    [
     "AGI",
     "Breadth: any intelligent human activity, cross-domain"
    ],
    [
     "Embodied AI",
     "A physical body that perceives and acts"
    ]
   ]
  },
  "hooks": [
   {
    "type": "contrast",
    "title": "Lyre sings, Deep fakes faces",
    "text": "Lyrebird is named after a bird that mimics sounds, so it imitates voices. Deepfake makes fake face videos. Exam distractors swap them; the bird keeps the voice.",
    "after": 1
   },
   {
    "type": "chunking",
    "title": "Users consent, Society supervises, Developers deploy tech",
    "text": "U-S-D: Users give or refuse consent; Society makes privacy clauses, industry rules and supervision; Developers use confidential computing, model privacy protection, federated learning or adversarial learning.",
    "after": 4
   },
   {
    "type": "number",
    "title": "538 to 638, 128.8 to 423.6",
    "text": "Global AI market: USD 538.1B (2023) to 638.2B (2024). AI IT investment: 128.8B (2022) to 423.6B (2027), CAGR 26.9%. China foundation model solutions: CNY 1.38B to 21.1B by 2028 at 56.2%.",
    "after": 6
   },
   {
    "type": "number",
    "title": "R&D 20.7, production 34.8",
    "text": "AI reconstruction speeds factory R&D by 20.7% and production efficiency by 34.8%. Work shifts from \"a group of people work together\" to \"a few people control a group of machines\".",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "phone",
    "title": "The cloned voice note from 'Oga'",
    "text": "A finance officer receives a WhatsApp voice note in her MD's exact voice: \"Transfer 4 million to this account now.\" A tool like <b>Lyrebird</b> can imitate a voice from several minutes of recordings, and <b>Deepfake</b> can put a face on a video call. A GAN made them convincing: a generator fakes, a discriminator judges, and each round the fake improves. The defence is verification through an independent channel, plus detection models and watermarking. On the exam: Lyrebird is voice, Deepfake is face.",
    "after": 1
   },
   {
    "icon": "bank",
    "title": "The loan app that says no",
    "text": "A fintech's model rejects applicants from certain areas because past loan officers did. That is <b>discrimination</b> entering through biased training data. When a customer asks why, nobody can say: that is the <b>lack of explainability</b>. When the system auto-blocks accounts with no human to appeal to and no way to trace the decision, that is the <b>autonomous decision-making</b> concern: results cannot be traced back or corrected. The remedies are explainable AI and keeping a human in the loop for high-stakes decisions.",
    "after": 2
   },
   {
    "icon": "hospital",
    "title": "Hospitals that learn without sharing files",
    "text": "Five teaching hospitals want a model that reads chest X-rays, but none will release patient files. With <b>federated learning</b>, each hospital trains the model on its own server, and only the model updates travel to a central point; raw data never leaves. That is a <b>developer-level</b> privacy measure. The patient signing a consent form is the <b>user level</b>, and the Nigeria Data Protection Act 2023 with its regulator is the <b>society level</b>. Match each measure to its level on the exam.",
    "after": 4
   }
  ]
 }
});
