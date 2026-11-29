window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "6.1": {
  "tagline": "AI in daily life: Celia, the voice assistant pipeline, and the smart home that delivers convenience, comfort and security.",
  "glance": [
   {
    "icon": "globe",
    "title": "Ubiquitous AI",
    "text": "Six application areas in fixed order: voice assistants, smart homes, intelligent vehicles, intelligent recommendation, intelligent robots, AI4Science. Daily life first, cutting-edge fields last."
   },
   {
    "icon": "speaker",
    "title": "Celia",
    "text": "Huawei's assistant is powered by foundation models, offers natural dialogue-based interaction and aims to provide solutions for every scenario."
   },
   {
    "icon": "flow",
    "title": "The assistant pipeline",
    "text": "Wake word, speech recognition, language understanding, dialogue and action, then reply generation and text-to-speech. Speech at both ends, language in the middle."
   },
   {
    "icon": "home",
    "title": "Smart home technologies",
    "text": "IoT, algorithms and big data analytics connect devices into one automated and tailored intelligent ecosystem."
   },
   {
    "icon": "check",
    "title": "Three outcomes",
    "text": "Convenience, comfort and security: lights that follow you, sunshades in groups, cameras with AI 3D recognition that switch on when you leave."
   },
   {
    "icon": "lock",
    "title": "Privacy",
    "text": "Always-on microphones and cameras need consent, regulation and developer techniques; processing wake words and recognition locally minimises data."
   }
  ],
  "flow": {
   "title": "Voice assistant pipeline",
   "steps": [
    "Wake word",
    "Speech recognition (ASR)",
    "Understanding (NLU)",
    "Dialogue and action",
    "Reply and TTS"
   ]
  },
  "compare": {
   "title": "Smart home scenarios",
   "cols": [
    "Scenario",
    "What happens",
    "Outcome"
   ],
   "rows": [
    [
     "Awaken the entire house",
     "Lights fade in; temperature, humidity, air adjusted",
     "Convenience"
    ],
    [
     "Lighting up your way",
     "Corridor lights follow your path at night",
     "Convenience"
    ],
    [
     "Bask in the sunshine",
     "Sunshades controlled in groups for soft light",
     "Comfort"
    ],
    [
     "Rest assured at home and away",
     "Cameras switch on when you leave; AI 3D recognition",
     "Security"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "W-A-U-D-S",
    "text": "Wake word, ASR, Understanding, Dialogue and action, Speech output. Stages 2 and 5 are speech; 3 and 4 are NLP, and that is where foundation models make the difference.",
    "after": 2
   },
   {
    "type": "chunking",
    "title": "I-A-B builds the home",
    "text": "IoT gives connectivity, Algorithms give intelligence, Big data analytics learns from history. Together they make an automated and tailored intelligent ecosystem.",
    "after": 3
   },
   {
    "type": "rhyme",
    "title": "Convenient, comfy, covered",
    "text": "The smart home triple is convenience, comfort and security: lights for convenience, sunshades for comfort, cameras for security.",
    "after": 4
   },
   {
    "type": "chunking",
    "title": "Celia's three themes",
    "text": "Daily routines (tasks done anywhere), be fun be smart (shopping, videos, music hands-free), travel companion (translate a menu, plan the day, take photos). Linked to DeepSeek-R1 beta on February 5.",
    "after": 1
   }
  ],
  "naija": [
   {
    "icon": "chat",
    "title": "The hotel receptionist in Abuja",
    "text": "You walk up and say, \"Translate this menu and book a table for two at eight.\" The receptionist first notices you are speaking to her (<b>wake word</b>), hears the words (<b>ASR</b>), works out you want two things, translation and a booking with party of two at 20:00 (<b>NLU</b>, intents and slots), asks which restaurant, then calls the kitchen (<b>dialogue and action</b>), and finally answers you aloud (<b>NLG and TTS</b>). A foundation model makes Celia that flexible receptionist instead of a clerk who only accepts fixed forms.",
    "after": 2
   },
   {
    "icon": "home",
    "title": "Coming home to Lekki after traffic",
    "text": "A plain timer turns on your lights at 6 p.m. whether you are home or stuck on Third Mainland Bridge. A smart home has learned from 60 days of records that you usually arrive between 6:40 and 7:10, so it pre-cools the sitting room to 24 °C, but only fades the lights in from hallway to living room when the <b>door sensor</b> fires. That is <b>IoT</b> (sensors and devices), <b>algorithms</b> (scenes and control) and <b>big data analytics</b> (your history) working as one tailored ecosystem.",
    "after": 4
   },
   {
    "icon": "shield",
    "title": "The estate gate that knows a poster from a thief",
    "text": "Older estate cameras raised the alarm for a cat, a shadow or a Nollywood poster on the wall. With <b>AI 3D recognition</b>, cameras switch on automatically when you leave the front door and judge depth, so a real intruder trips the alarm while flat pictures and pets do not. That is the slide's \"Rest assured at home and away\" scenario: the <b>security</b> outcome. Keeping recognition on the home hub rather than the cloud is also a practical privacy measure.",
    "after": 6
   }
  ]
 },
 "6.2": {
  "tagline": "Huawei Qiankun and the intelligent car: sensors as the eye, the computing platform as the brain, and the HarmonyOS cockpit.",
  "glance": [
   {
    "icon": "target",
    "title": "Qiankun ADS 3.0",
    "text": "Reaches an identification rate of 99.9% for unusually shaped obstacles such as cones, water-weighted barriers, soil piles, stones and gravel."
   },
   {
    "icon": "check",
    "title": "Whitelisted obstacles",
    "text": "Humans and vehicles: well-defined classes with abundant data. A safe car must also detect anything occupying the road, whatever it is."
   },
   {
    "icon": "eye",
    "title": "Sensors are the eye",
    "text": "Laser radars (LiDAR), millimetre-wave radars and cameras. Their strengths complement each other and their failures are partly independent."
   },
   {
    "icon": "layers",
    "title": "Convergent perception",
    "text": "Merging multi-sensor data makes detection reliable, accurate and robust, with all-scenario, all-condition and all-weather protection."
   },
   {
    "icon": "chip",
    "title": "Computing platform is the brain",
    "text": "Takes in dozens of sensors in real time, is responsive in inference and decisions, and is stable and reliable for long drives, reducing fatigue."
   },
   {
    "icon": "speaker",
    "title": "HarmonyOS cockpit",
    "text": "Celia's voice and visual capabilities make travel smarter; the OS links people, audio systems and devices; hundreds of automotive applications."
   }
  ],
  "flow": {
   "title": "From sensors to steering",
   "steps": [
    "Sense",
    "Fuse",
    "Perceive",
    "Predict",
    "Plan",
    "Control"
   ]
  },
  "compare": {
   "title": "The three sensors",
   "cols": [
    "Sensor",
    "Best at",
    "Weakness"
   ],
   "rows": [
    [
     "Camera",
     "Colour, signs, lights, lane markings",
     "No direct depth; darkness, glare, fog"
    ],
    [
     "LiDAR (laser radar)",
     "Accurate distance and 3D shape",
     "Costly; dense fog, dust; no colour"
    ],
    [
     "Millimetre-wave radar",
     "Range and speed in any weather",
     "Low resolution; poor at shape"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "Three nines for odd shapes",
    "text": "Qiankun ADS 3.0: 99.9% identification rate for unusually shaped obstacles, not for people and cars. Whitelisted means humans and vehicles; unusual means cones, water barriers, soil piles, stones and gravel.",
    "after": 0
   },
   {
    "type": "rhyme",
    "title": "Camera sees what, LiDAR sees where, radar sees how fast",
    "text": "Camera gives what the object is; LiDAR gives where it is and its 3D shape; millimetre-wave radar gives distance and speed in any weather.",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "Eye takes in, brain thinks",
    "text": "Sensors are the eye: convergent perception, all-scenario, all-condition, all-weather. The computing platform is the brain: dozens of sensors in real time, responsive, stable and reliable. The exam swaps them.",
    "after": 4
   },
   {
    "type": "chunking",
    "title": "Three alls",
    "text": "Fusion gives all-scenario, all-condition and all-weather protection, and detection that is reliable, accurate and robust. Three alls, three adjectives.",
    "after": 2
   }
  ],
  "naija": [
   {
    "icon": "car",
    "title": "The night bus driver on Lagos-Ibadan",
    "text": "A good night driver uses his <b>eyes</b> for signs and brake lights, a <b>torch</b> to judge exactly how far that broken-down trailer is, and his <b>ears</b> for an okada closing fast in the rain. Those are camera, LiDAR and millimetre-wave radar. If his eyes miss an unlit obstacle 10% of the time and the torch misses 5%, and the failures are independent, he misses only 0.5% when he trusts either. That is <b>convergent perception</b>: merged sensors give reliable, accurate, robust, all-weather detection.",
    "after": 2
   },
   {
    "icon": "warning",
    "title": "The sand heap that is not on the list",
    "text": "A detector trained only on a <b>whitelist</b> knows people and cars, the well-labelled classes. But Nigerian roads also offer a heap of sand from a building site, a stray tyre, stones from a tipper and water-filled barriers at a checkpoint. None of these is a neat class, yet each can wreck a car. That is why Qiankun ADS 3.0 advertises a <b>99.9% identification rate for unusually shaped obstacles</b>: the system must ask \"is something occupying the road?\", not only \"which known class is this?\".",
    "after": 0
   },
   {
    "icon": "clock",
    "title": "Why 100 milliseconds matters at Kara bridge",
    "text": "At 108 km/h a car covers 30 metres every second. If the <b>brain</b>, the intelligent driving computing platform, takes 100 ms to perceive and plan, the car travels 3 m before reacting; at 50 ms it saves 1.5 m, the gap between a near miss and a crash behind a danfo that stops suddenly. That is what the slide means by <b>responsive</b>. The brain runs inference only; models are trained in data centres and deployed to the car within strict latency and power budgets.",
    "after": 3
   }
  ]
 },
 "6.3": {
  "tagline": "How AI decides what you see next, and why knowledge graphs make recommendations richer, more diverse and explainable.",
  "glance": [
   {
    "icon": "target",
    "title": "Intelligent recommendation",
    "text": "A recommender system service built on AI that integrates big data and gains insight through data analysis and filtering, making enterprises data-driven decision-makers."
   },
   {
    "icon": "users",
    "title": "Collaborative filtering",
    "text": "Recommends what similar users liked from the interaction matrix. Needs no item attributes, but suffers cold start, sparsity and poor explanations."
   },
   {
    "icon": "filter",
    "title": "Content-based filtering",
    "text": "Recommends items with attributes similar to those you liked. Works for new items and is easy to explain, but results stay narrow."
   },
   {
    "icon": "network",
    "title": "Knowledge graph",
    "text": "A knowledge base in recommender systems: a structured network of entity relationships stored as (head, relation, tail) triples."
   },
   {
    "icon": "link",
    "title": "Movie case",
    "text": "Liking Farewell My Concubine leads to Days of Being Wild (actor Leslie Cheung), The Last Emperor (historical genre) and Caught in the Web (director Chen Kaige)."
   },
   {
    "icon": "check",
    "title": "Benefits",
    "text": "More semantic links, diverse results, fewer recommendation limitations, deeper interest discovery, and explanations that build satisfaction, acceptance and trust."
   }
  ],
  "flow": {
   "title": "Building a knowledge graph recommender",
   "steps": [
    "Define schema",
    "Extract and link knowledge",
    "Connect user behaviour",
    "Generate and rank",
    "Evaluate and maintain"
   ]
  },
  "compare": {
   "title": "The movie knowledge graph",
   "cols": [
    "Relation",
    "Shared entity",
    "Recommended film"
   ],
   "rows": [
    [
     "Leading actor",
     "Leslie Cheung Kwok Wing",
     "Days of Being Wild"
    ],
    [
     "Genre",
     "Historical film",
     "The Last Emperor"
    ],
    [
     "Director",
     "Chen Kaige",
     "Caught in the Web"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "ADG: Actor, Director, Genre",
    "text": "Actor Leslie Cheung leads to Days of Being Wild; Director Chen Kaige leads to Caught in the Web; Genre historical film leads to The Last Emperor. Think \"A Delightful Gala\".",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "Same taste or same traits",
    "text": "Collaborative filtering: people like you liked it. Content-based: it resembles what you liked. Knowledge graphs add typed relations so items with no shared viewers still connect, easing cold start.",
    "after": 1
   },
   {
    "type": "chunking",
    "title": "Precision over k, recall over all",
    "text": "Precision@k divides hits in the top k by k. Recall@k divides the same hits by all relevant items. Ten recommended, four watched, eight relevant: 0.4 and 0.5.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "money",
    "title": "The Balogun fabric seller who knows your family",
    "text": "A sharp trader at Balogun market remembers you bought lace for your sister's wedding. She does not only say \"people like you also bought this\" (collaborative filtering). She knows the lace came from the same <b>supplier</b> as a new George wrapper, that it matches the <b>aso-ebi colour</b> of the next owambe, and that its <b>designer</b> just released a gele line. Those typed links are a <b>knowledge graph</b>: entities joined by relations, giving diverse suggestions and a reason you trust, \"same designer as the lace you liked\".",
    "after": 2
   },
   {
    "icon": "link",
    "title": "Nollywood night on your streaming app",
    "text": "You loved a film starring a particular Nollywood actress, directed by a famous director, in the epic genre. A knowledge graph walks three paths: <b>same actress</b> to her other film, <b>same director</b> to his next work, <b>same genre</b> to another epic. That is exactly the slide's case, where Farewell My Concubine leads through Leslie Cheung, Chen Kaige and historical film to three recommendations. Each comes with an explanation, which is why the slide says knowledge graphs improve satisfaction, acceptance and trust.",
    "after": 3
   }
  ]
 },
 "6.4": {
  "tagline": "Embodied AI in metal: humanoid robots, RT-2 vision-language-action models, RDT-1B diffusion and robots in mines.",
  "glance": [
   {
    "icon": "robot",
    "title": "Humanoid robots",
    "text": "Human-like forms and functions, including sensory perception and cognition; likely the most valuable carriers of embodied AI."
   },
   {
    "icon": "eye",
    "title": "RT-2 from DeepMind",
    "text": "Vision-language models trained on massive Internet data, directly incorporated into end-to-end robotic control: vision-language-action models (VLAs)."
   },
   {
    "icon": "code",
    "title": "Actions as tokens",
    "text": "RT-2 discretises robot actions into bins and outputs them as tokens, the same way the model outputs words."
   },
   {
    "icon": "bulb",
    "title": "What VLAs can do",
    "text": "Generalise to new objects, follow commands absent from robot training data such as placing an item on a number, and reason about smallest, largest, closest."
   },
   {
    "icon": "wave",
    "title": "RDT-1B",
    "text": "A diffusion foundation model for bimanual (two-arm) manipulation that handles mugs the robot has never observed by denoising noise into actions."
   },
   {
    "icon": "factory",
    "title": "Intelligent mining",
    "text": "Inspection robots in electromechanical chambers; machine vision and sound detection monitor belts over 20 km and catch safety violations."
   }
  ],
  "flow": {
   "title": "The embodied control loop",
   "steps": [
    "Perceive",
    "Understand instruction",
    "Decide action",
    "Act",
    "Learn from result"
   ]
  },
  "compare": {
   "title": "Conventional policy versus VLA",
   "cols": [
    "Property",
    "Conventional robot policy",
    "VLA (RT-2)"
   ],
   "rows": [
    [
     "Training data",
     "Robot demonstrations only",
     "Internet vision-language plus robot data"
    ],
    [
     "New objects",
     "Often fails",
     "Significantly better generalisation"
    ],
    [
     "Unseen instructions",
     "Not understood",
     "Interpreted (numbers, icons)"
    ],
    [
     "Reasoning",
     "None",
     "Smallest, largest, closest"
    ],
    [
     "Architecture",
     "Task-specific modules",
     "End-to-end"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "RT-2 turns actions into words; RDT-1B turns noise into motions",
    "text": "RT-2 represents actions as tokens; RDT-1B uses diffusion, denoising random noise into smooth two-arm action sequences. Both aim at unseen objects and instructions.",
    "after": 3
   },
   {
    "type": "acronym",
    "title": "VLA = See, Say, Do",
    "text": "Vision (camera image), Language (the instruction), Action (motor output) in one end-to-end network. RT-2 is from DeepMind.",
    "after": 1
   },
   {
    "type": "chunking",
    "title": "Three VLA powers: new, unseen, infer",
    "text": "New objects (better generalisation), unseen commands (put it on the number 3), inference (smallest, largest, closest). Web knowledge flows into control.",
    "after": 2
   },
   {
    "type": "visual",
    "title": "Two hands, one mug",
    "text": "Picture a robot holding a mug in one hand and pouring with the other: bimanual. RDT-1B's demo moves from a mug it has observed to mugs 1 and 2 it has never seen.",
    "after": 3
   }
  ],
  "naija": [
   {
    "icon": "home",
    "title": "The new house help from the village",
    "text": "A house help who has never seen your blender still knows what a cup, a sink and the number 3 on the cooker dial are, because she has lived in the world. Tell her \"put the smallest cup next to the kettle\" and she manages it. A robot trained only on demonstrations would not. <b>RT-2</b> gives a robot that worldly knowledge by building it from a vision-language model trained on Internet data: better generalisation to <b>new objects</b>, understanding of <b>unseen instructions</b>, and <b>basic inference</b> like smallest or closest.",
    "after": 2
   },
   {
    "icon": "robot",
    "title": "The suya man's two hands",
    "text": "Watch a suya man: one hand turns the stick while the other sprinkles yaji, and he can grip a skewer from the left or the right, either way is fine. A simple model averaging those two grips would aim at the empty middle. A <b>diffusion policy</b> commits to one valid option by refining random noise into a smooth motion, step by step, guided by what it sees and the instruction. That is <b>RDT-1B</b>, a diffusion foundation model for <b>bimanual manipulation</b>.",
    "after": 3
   }
  ]
 },
 "6.5": {
  "tagline": "AI as a scientist's tool: Nobel prizes, neural wave functions, new crystals, molecular dynamics, weather and drugs.",
  "glance": [
   {
    "icon": "book",
    "title": "2024 Nobel Prizes",
    "text": "Physics (October 8): Hopfield and Hinton for neural network foundations. Chemistry (October 9): Baker for protein design, Hassabis and Jumper for AlphaFold2."
   },
   {
    "icon": "atom",
    "title": "FermiNet and LapNet",
    "text": "FermiNet (DeepMind) makes the network the wave function, capturing 97% of energy for 30-electron bicyclobutane. LapNet's forward Laplacian speeds up NN-VMC."
   },
   {
    "icon": "grid",
    "title": "GNoME",
    "text": "DeepMind's graph neural network found 2.2 million new crystals, 380,000 stable, for next-generation batteries and superconductors."
   },
   {
    "icon": "flask",
    "title": "MatterGen and DeePMD-kit",
    "text": "MatterGen (Microsoft) generates crystals by diffusion under property constraints. DeePMD-kit (DP Technology) runs huge molecular dynamics with first-principles precision."
   },
   {
    "icon": "cloud",
    "title": "Weather model",
    "text": "A 10-day forecast on 1 device in 10 seconds instead of 3,000 servers for 5 hours: 10,000x faster and 20% more accurate."
   },
   {
    "icon": "hospital",
    "title": "Drug molecule model",
    "text": "Learned about 1.7 billion compounds from ZINC, DrugSpaceX and UniChem, generated 100 million novel ones, and cut lead discovery from years to one month."
   }
  ],
  "flow": {
   "title": "Drug molecule model workflow",
   "steps": [
    "Drug targets",
    "Hit candidate library",
    "Lead candidate library",
    "Screening result library"
   ]
  },
  "compare": {
   "title": "AI4Science tools",
   "cols": [
    "Tool",
    "Developer",
    "Method",
    "Key fact"
   ],
   "rows": [
    [
     "FermiNet",
     "DeepMind",
     "Neural wave function",
     "97% energy, 30 electrons, bicyclobutane"
    ],
    [
     "LapNet",
     "Peking University and ByteDance",
     "Forward Laplacian for NN-VMC",
     "Significant speed-up, larger systems"
    ],
    [
     "GNoME",
     "DeepMind",
     "Graph neural network",
     "2.2M crystals, 380,000 stable"
    ],
    [
     "MatterGen",
     "Microsoft Research",
     "Diffusion generation",
     "Multiple property constraints"
    ],
    [
     "DeePMD-kit",
     "DP Technology",
     "First principles + ML + HPC",
     "Precision and scale together"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "Physics on the 8th, Chemistry on the 9th",
    "text": "October 8, 2024: Physics to Hopfield and Hinton, the builders of neural networks. October 9: Chemistry to Baker (designs proteins) and Hassabis and Jumper (predict them with AlphaFold2).",
    "after": 0
   },
   {
    "type": "contrast",
    "title": "GNoME screens, MatterGen generates",
    "text": "GNoME is a predictive graph neural network (is this crystal stable?). MatterGen is a generative diffusion model (make me a crystal with these properties).",
    "after": 4
   },
   {
    "type": "number",
    "title": "2.2 million and 380,000",
    "text": "GNoME discovered 2.2 million new crystals; 380,000 are stable and expected to be synthesisable, about one in six. Target uses: batteries and superconductors.",
    "after": 3
   },
   {
    "type": "number",
    "title": "97, 30, bicyclobutane",
    "text": "FermiNet still captures 97% of the relevant energy in a 30-electron molecule, bicyclobutane. LapNet is the one from Peking University and ByteDance.",
    "after": 1
   }
  ],
  "naija": [
   {
    "icon": "factory",
    "title": "Screening candidates at a refinery lab",
    "text": "An NNPC research lab wants a new catalyst. Testing every possible crystal in the lab would take centuries. <b>GNoME</b> acts like a quick screening officer: a graph neural network treats atoms as nodes and bonds as edges, passes messages between neighbours, and predicts whether a structure is stable. It flagged 2.2 million new crystals and 380,000 stable ones. <b>MatterGen</b> is the designer instead: you state the properties you want, and diffusion denoises a random structure into a matching crystal.",
    "after": 4
   },
   {
    "icon": "scale",
    "title": "Fast tailor or careful tailor",
    "text": "In molecular dynamics you once chose between a <b>roadside tailor</b> who is fast but imprecise (empirical force fields) and a <b>master tailor</b> who is precise but sews one outfit a month (first-principles calculation). <b>DeePMD-kit</b> trains a neural network on the master's limited work so it sews with his precision at roadside speed, then high-performance computing scales it to ultra-large systems. That is how it resolves the <b>contradiction between precision and computing volume</b> by combining first principles, machine learning and HPC.",
    "after": 5
   },
   {
    "icon": "hospital",
    "title": "From years to one month at the pharma lab",
    "text": "A Nigerian pharmaceutical team searching for an antimalarial lead compound would once spend years on manual experiments. A drug molecule model that has learned about <b>1.7 billion compounds</b> from ZINC, DrugSpaceX and UniChem encodes molecules as vectors and decodes new ones, generating <b>100 million novel compounds</b>. It matches protein targets, predicts properties and optimises structures, moving from hit to lead to screening libraries. The lead compound discovery cycle shrinks from <b>years to about one month</b>.",
    "after": 7
   }
  ]
 }
});
