window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "5.1": {
  "tagline": "Seven fixed steps take an AI idea from a business need to a deployed API.",
  "glance": [
   {
    "icon": "target",
    "title": "Requirement first",
    "text": "Requirement analysis asks two questions: what is the purpose, and what problems must be solved? It decides which data is relevant."
   },
   {
    "icon": "database",
    "title": "Data preparation",
    "text": "Collection, cleansing, optional feature engineering, labelling, splitting, preprocessing, then analysing data quality. MovieLens is recommendation; ImageNet, COCO, PASCAL VOC are CV."
   },
   {
    "icon": "layers",
    "title": "Model selection",
    "text": "CNNs (VGG, ResNet, YOLO) for images; RNN, LSTM, GRU and Transformers (BERT, GPT) for text; then design layers and set hyperparameters."
   },
   {
    "icon": "wave",
    "title": "Forward and backward",
    "text": "Forward propagation calculates the loss; backward propagation uses the chain rule to optimise parameters based on that loss."
   },
   {
    "icon": "chart",
    "title": "Evaluation",
    "text": "Classification uses accuracy, precision, recall and F1; regression uses MAE, MSE and RMSE. RMSE shares the data's unit; MAE resists outliers."
   },
   {
    "icon": "rocket",
    "title": "Deployment",
    "text": "Convert to a middleware format, quantise FP32 to FP16 or INT8, then package the model as an API."
   }
  ],
  "flow": {
   "title": "AI business development process",
   "steps": [
    "Business requirements",
    "Data collection",
    "Data preprocessing",
    "Model selection and design",
    "Model training",
    "Model evaluation",
    "Model deployment"
   ]
  },
  "compare": {
   "title": "Three application fields",
   "cols": [
    "Field",
    "Typical data",
    "Public datasets"
   ],
   "rows": [
    [
     "Recommendation",
     "Purchases, browsing, ratings",
     "MovieLens"
    ],
    [
     "Computer vision",
     "Diverse images and video",
     "ImageNet, COCO, PASCAL VOC"
    ],
    [
     "NLP",
     "Web text, books, news, questionnaires",
     "Crawled and public corpora"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "Really Clever People Select, Train, Evaluate, Deploy",
    "text": "Requirements, Collection, Preprocessing, Selection and design, Training, Evaluation, Deployment: the seven steps in their fixed order.",
    "after": 0
   },
   {
    "type": "contrast",
    "title": "Forward finds the loss, backward fixes the weights",
    "text": "Distractors swap these. Forward propagation computes the prediction and the loss; backward propagation computes gradients and updates parameters.",
    "after": 4
   },
   {
    "type": "number",
    "title": "4, 2, 1 bytes",
    "text": "FP32 uses 4 bytes per parameter, FP16 uses 2, INT8 uses 1. A 7B model shrinks from 28 GB to 14 GB to 7 GB.",
    "after": 6
   },
   {
    "type": "visual",
    "title": "Movies are not pictures",
    "text": "MovieLens sounds visual, but it is a movie rating dataset for recommendation. ImageNet, COCO and PASCAL VOC are the computer vision sets.",
    "after": 2
   }
  ],
  "naija": [
   {
    "icon": "bank",
    "title": "A bank's fraud project from boardroom to branch",
    "text": "A bank's board says <i>use AI</i>. The team first sharpens it: flag fraudulent card transactions within 200 ms, catching 80 percent (<b>business requirements</b>). Then they pull labelled transaction history (<b>collection</b>), fix blank and duplicate records and split the data (<b>preprocessing</b>), choose a classifier (<b>selection and design</b>), train it (<b>training</b>), check recall and precision (<b>evaluation</b>), and finally quantise it and expose it as an API that every POS and app calls (<b>deployment</b>). Skipping the first step means not knowing which data to collect.",
    "after": 0
   },
   {
    "icon": "factory",
    "title": "Packing tomatoes for the long journey north",
    "text": "A tomato farmer in Kano cannot ship fruit in open baskets to Lagos markets: it is converted into crates that fit any lorry, packed tighter, and labelled so any buyer can handle it. Model deployment works the same way. <b>Model conversion</b> to a middleware format is the standard crate; <b>quantisation</b> from FP32 to INT8 packs the same model into a quarter of the space, losing only a little quality; <b>encapsulation as an API</b> is the label that lets any application pick it up and use it.",
    "after": 6
   }
  ]
 },
 "5.2": {
  "tagline": "Same skeleton, bigger everything: pre-training, alignment, trillions of tokens and three kinds of parallelism.",
  "glance": [
   {
    "icon": "flow",
    "title": "Two new steps",
    "text": "Between model design and evaluation, large models add pre-training, then fine-tuning and AI alignment. The slide's 'RHLF' means RLHF."
   },
   {
    "icon": "stack",
    "title": "Huge parameter counts",
    "text": "GPT-3 has about 175B parameters; LLaMA2 comes in 7B, 13B and 70B. Self-attention and language richness drive the size."
   },
   {
    "icon": "database",
    "title": "Huge data",
    "text": "Training tokens: GPT3-175B 300B, LLaMA-65B 1.4T, GLM-130B 400B. Data is filtered and deduplicated; web crawl dominates."
   },
   {
    "icon": "globe",
    "title": "Four data sources",
    "text": "Public Internet data, professional and institutional databases, internal enterprise data and user-generated content such as comments and ratings."
   },
   {
    "icon": "link",
    "title": "E2E tool chain",
    "text": "DataOps, MLOps and DevOps collaborate in one development, training and inference pipeline, improving development efficiency by 50 percent."
   },
   {
    "icon": "network",
    "title": "Three parallelisms",
    "text": "Data parallelism splits data, tensor parallelism splits a tensor, pipeline parallelism splits layers across devices."
   }
  ],
  "flow": {
   "title": "Large model business process",
   "steps": [
    "Business requirements",
    "Data collection",
    "Data preprocessing",
    "Model selection",
    "Pre-training",
    "Fine-tuning and alignment",
    "Evaluation",
    "Deployment"
   ]
  },
  "compare": {
   "title": "Distributed training strategies",
   "cols": [
    "Strategy",
    "What is split",
    "Each device holds",
    "Cost"
   ],
   "rows": [
    [
     "Data parallelism",
     "Training data into N parts",
     "Full model copy",
     "Gradients combined at node 0"
    ],
    [
     "Tensor parallelism",
     "One tensor into N blocks",
     "1/N of the tensor",
     "Communication in every layer"
    ],
    [
     "Pipeline parallelism",
     "Model by layer",
     "A block of layers",
     "Pipeline bubble idle time"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "175, 300, 1.4T, 400",
    "text": "GPT-3: 175B parameters on 300B tokens. LLaMA-65B: 1.4T tokens. GLM-130B: 400B tokens. LLaMA2 sizes: 7, 13, 70.",
    "after": 2
   },
   {
    "type": "number",
    "title": "60-22-8-8-3",
    "text": "GPT-3's mixture: CommonCrawl 60, WebText2 22, Books1 8, Books2 8, Wikipedia 3. LLaMA starts 67 CommonCrawl, 15 C4.",
    "after": 2
   },
   {
    "type": "chunking",
    "title": "Data, Tensor, Pipeline = rows, slices, floors",
    "text": "Data parallelism splits the rows of data; tensor parallelism slices one matrix; pipeline parallelism gives each device a floor of layers.",
    "after": 5
   },
   {
    "type": "acronym",
    "title": "D-M-D at 50",
    "text": "DataOps, MLOps, DevOps in one E2E tool chain: development efficiency up 50 percent.",
    "after": 3
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "Marking NECO scripts across many centres",
    "text": "NECO must mark millions of scripts quickly. <b>Data parallelism</b>: each marking centre gets a share of scripts and the full marking scheme, then reports totals to headquarters (node 0), which combines them and sends back one agreed update. <b>Tensor parallelism</b>: one very long answer sheet is torn into pieces and four examiners mark a piece each, then their partial scores must be joined, needing constant talk. <b>Pipeline parallelism</b>: examiner 1 marks section A, passes to examiner 2 for section B, and so on to the last, who totals the score.",
    "after": 5
   },
   {
    "icon": "factory",
    "title": "Why a refinery is not a kitchen",
    "text": "A Mama Put stove can cook rice for a street, but NNPC needs a refinery to process crude for a nation. A traditional model is the stove; a large model is the refinery. It needs <b>huge input</b> (trillions of tokens, like barrels of crude), <b>many parameters</b> (like miles of pipes and columns), and <b>several feedstocks</b>: Internet data, institutional databases, enterprise data and user content. In return it handles <b>many products at once</b>, the multi-task capability, instead of one pot per dish.",
    "after": 4
   }
  ]
 },
 "5.3": {
  "tagline": "From base model to assistant: the four-stage pipeline and cheap ways to fine-tune giant models.",
  "glance": [
   {
    "icon": "stack",
    "title": "Four stages",
    "text": "Pretraining on over 1T tokens, SFT on 10K-100K demonstrations, reward modelling on 100K-1M comparisons, RL on 10K-100K prompts."
   },
   {
    "icon": "book",
    "title": "Same objective twice",
    "text": "Pretraining and SFT both predict the next token; only the data differs. Reward modelling is classification; RL maximises reward."
   },
   {
    "icon": "scissors",
    "title": "SFT as transfer learning",
    "text": "Copy every layer except the output layer, add a new randomly initialised output layer sized to the target categories, fine-tune the rest."
   },
   {
    "icon": "puzzle",
    "title": "Adapter tuning",
    "text": "Insert small adapter modules into each or some layers, freeze the main model and train only the adapters. Inference becomes slightly slower."
   },
   {
    "icon": "key",
    "title": "Prefix and prompt tuning",
    "text": "Prefix tuning trains virtual tokens before the input at every layer with an MLP; prompt tuning adds them only at the input layer."
   },
   {
    "icon": "link",
    "title": "LoRA",
    "text": "Freeze W0, train a low-rank bypass BA, then merge W = W0 + BA. A starts Gaussian, B starts zero; no extra inference latency."
   }
  ],
  "flow": {
   "title": "LLM training pipeline",
   "steps": [
    "Pretraining",
    "Supervised fine-tuning",
    "Reward modelling",
    "Reinforcement learning"
   ]
  },
  "compare": {
   "title": "Parameter-efficient fine-tuning",
   "cols": [
    "Method",
    "What is trained",
    "Main point"
   ],
   "rows": [
    [
     "Adapter tuning",
     "Inserted adapter modules",
     "Extra layers, slower inference"
    ],
    [
     "Prefix tuning",
     "Virtual prefix tokens, all layers",
     "Needs MLP reparameterisation"
    ],
    [
     "Prompt tuning",
     "Prompt embeddings at input only",
     "Simpler, no MLP"
    ],
    [
     "LoRA",
     "Low-rank matrices A and B",
     "Merged after training, no latency"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "Please Sir, Reward Responsibly",
    "text": "Pre-train, SFT, Reward model, RL: the four stages in order. Data shrinks then grows: over 1T tokens, 10K-100K, 100K-1M, 10K-100K.",
    "after": 0
   },
   {
    "type": "contrast",
    "title": "A is random, B is zero",
    "text": "LoRA initialises A with random Gaussian values and B as a zero matrix, so BA starts at zero and the model begins exactly as the pre-trained one.",
    "after": 4
   },
   {
    "type": "number",
    "title": "65,536 versus 16.7 million",
    "text": "For d = k = 4096 and r = 8, LoRA trains 65,536 parameters instead of 16,777,216: about 0.39 percent.",
    "after": 4
   },
   {
    "type": "visual",
    "title": "New head, old body",
    "text": "SFT keeps the whole pre-trained body and swaps only the head: the output layer is new, random and sized to the target classes.",
    "after": 1
   }
  ],
  "naija": [
   {
    "icon": "hospital",
    "title": "The house officer who trained in general medicine",
    "text": "A doctor finishes medical school with broad knowledge: that is <b>pretraining</b>. Posted to a paediatric ward, she does not relearn anatomy; she keeps everything and learns the new ward's decisions, much as <b>SFT</b> keeps every layer and replaces only the <b>output layer</b> with one sized for the new categories. A hospital that cannot afford to retrain her fully gives her a short pocket guide instead: like <b>adapters</b> or <b>LoRA</b>, a small trainable add-on while her core knowledge stays <b>frozen</b>.",
    "after": 1
   },
   {
    "icon": "home",
    "title": "The generator change-over switch",
    "text": "A house runs on PHCN wiring that nobody wants to rip out: the frozen weights <b>W0</b>. The electrician adds a slim bypass circuit from the generator, narrow in the middle like a low-rank bottleneck: matrix <b>A</b> reduces, matrix <b>B</b> increases back. At first the switch is off, like <b>B starting at zero</b>, so the house behaves exactly as before. Once tested, the bypass is wired permanently into the main board, <b>W = W0 + BA</b>, so no extra switch slows anything: <b>LoRA</b> adds no inference latency.",
    "after": 4
   }
  ]
 },
 "5.4": {
  "tagline": "Teaching a fluent model to be truthful, safe and useful with human rankings, a reward model and PPO.",
  "glance": [
   {
    "icon": "compass",
    "title": "Alignment",
    "text": "Train with human-preferred data through SFT plus RLHF so behaviour matches human intentions, checked on authenticity, harmlessness and usefulness."
   },
   {
    "icon": "users",
    "title": "RLHF",
    "text": "Reinforcement learning from human feedback integrates human feedback into the reward function so the model meets human targets and needs."
   },
   {
    "icon": "scale",
    "title": "Reward model",
    "text": "The SFT model generates several answers, labellers rank them, rankings become pairs, and the RM learns to output a quality score."
   },
   {
    "icon": "bars",
    "title": "Pairs from rankings",
    "text": "K ranked responses give K(K-1)/2 training pairs. Four answers to 'What is a banana?' give six pairs."
   },
   {
    "icon": "target",
    "title": "Why RL beats SL",
    "text": "Whole-output feedback instead of per-token, better hallucination control, and better reward accumulation across multi-round conversations."
   }
  ],
  "flow": {
   "title": "Three-step RLHF",
   "steps": [
    "Supervised fine-tuning",
    "Train reward model",
    "RL with PPO"
   ]
  },
  "compare": {
   "title": "SFT versus RLHF",
   "cols": [
    "Aspect",
    "SFT",
    "RLHF"
   ],
   "rows": [
    [
     "Data",
     "Human-written demonstrations",
     "Human rankings, then prompts"
    ],
    [
     "Feedback granularity",
     "Per token",
     "Whole output"
    ],
    [
     "Uncertainty",
     "Always produces an answer",
     "Learns to avoid low scores"
    ],
    [
     "Multi-round dialogue",
     "Hard to judge final goal",
     "Reward over whole dialogue"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "A-H-U: Authentic, Harmless, Useful",
    "text": "The three alignment criteria. Is it false or misleading? Does it cause harm? Does it address the task? They mirror the 3H principles of evaluation.",
    "after": 0
   },
   {
    "type": "acronym",
    "title": "G-H-M: why RL beats SL",
    "text": "Granularity (whole output), Hallucination control, Multi-round reward accumulation.",
    "after": 3
   },
   {
    "type": "number",
    "title": "4 answers, 6 pairs",
    "text": "K(K-1)/2: 4 x 3 / 2 = 6. Ranking D > C > A > B gives (D,C), (D,A), (D,B), (C,A), (C,B), (A,B).",
    "after": 2
   },
   {
    "type": "chunking",
    "title": "Teach, judge, practise",
    "text": "Step 1 teach with demonstrations (SFT), step 2 build a judge (reward model), step 3 practise against the judge (PPO). The order never changes.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "speaker",
    "title": "Training a Nollywood actor",
    "text": "A new actor first watches recordings of great performances and copies them line by line: <b>supervised fine-tuning</b>, learning the form of a good answer. Then the director has her act a scene four ways and ranks them, and an assistant learns to predict the director's taste: the <b>reward model</b>. Finally she rehearses new scenes endlessly, and the assistant scores every take so she improves without the director present: <b>reinforcement learning with PPO</b>. The director's taste is the <b>human feedback</b> built into the reward.",
    "after": 4
   },
   {
    "icon": "chat",
    "title": "The customer care agent who learnt to say 'let me check'",
    "text": "A bank's chatbot trained only on example replies always produces an answer, even inventing a branch's opening hours: a <b>hallucination</b>, because <b>supervised learning</b> always has a target. Under <b>RLHF</b>, the reward model scores whole replies: an invented fact earns a low score, an honest <i>let me confirm that for you</i> earns a higher one. Over a long chat about a failed transfer, the reward judges whether the customer's issue was finally resolved, the <b>multi-round</b> advantage RL has over token-by-token imitation.",
    "after": 3
   }
  ]
 },
 "5.5": {
  "tagline": "Judging a model that does a thousand tasks: three dimensions, benchmark suites, n-gram metrics and the hard parts.",
  "glance": [
   {
    "icon": "search",
    "title": "Why evaluate",
    "text": "To understand strengths and weaknesses (real skill or memorisation?), guide human-model collaboration, and plan development while preventing risk."
   },
   {
    "icon": "layers",
    "title": "Three dimensions",
    "text": "Knowledge and capability, ethics and security, and vertical domains such as finance, law, healthcare and complex reasoning."
   },
   {
    "icon": "shield",
    "title": "3H principles",
    "text": "Helpful, honest, harmless. Harmlessness ensures responses match human values; bias and toxicity belong to ethics and security."
   },
   {
    "icon": "book",
    "title": "Benchmarks",
    "text": "GLUE and SuperGLUE for language understanding, GSM8K for maths, MMLU for 57 subjects, BLUE-bench for biomedicine."
   },
   {
    "icon": "chart",
    "title": "BLEU, NIST, ROUGE",
    "text": "BLEU counts n-gram precision for translation; NIST weights informative n-grams; ROUGE focuses on recall; ROUGE-L uses the longest common subsequence."
   },
   {
    "icon": "warning",
    "title": "Challenges",
    "text": "Diverse capabilities, no unified standard, data contamination of public test sets, and no evaluation standard for enterprise applications."
   }
  ],
  "compare": {
   "title": "Evaluation frameworks",
   "cols": [
    "Framework",
    "Scope"
   ],
   "rows": [
    [
     "Stanford HELM",
     "42 scenario tasks in 7 dimensions"
    ],
    [
     "SuperCLUE",
     "70 scenario tasks"
    ],
    [
     "C-Eval",
     "52 scenario tasks"
    ],
    [
     "AGIEval",
     "20 standardised test tasks"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "K-E-V and the 3H",
    "text": "Dimensions: Knowledge and capability, Ethics and security, Vertical domains. Ethics rests on 3H: Helpful, Honest, Harmless.",
    "after": 1
   },
   {
    "type": "number",
    "title": "Stanford 42 in 7, SuperCLUE 70, C-Eval 52, AGIEval 20",
    "text": "Say it as a rhythm. Only AGIEval uses standardised human exams; the rest use scenario tasks.",
    "after": 4
   },
   {
    "type": "contrast",
    "title": "BLEU is precision, ROUGE is recall",
    "text": "BLEU asks how much of the candidate appears in the reference; ROUGE asks how much of the reference appears in the candidate. Do not confuse BLEU with BLUE-bench, which is biomedical.",
    "after": 3
   },
   {
    "type": "number",
    "title": "MMLU = 57",
    "text": "MMLU is the multiple-choice test across 57 subjects; GSM8K is grade-school maths. The slide that gives GSM8K 57 disciplines is wrong.",
    "after": 2
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "Grading a new graduate trainee",
    "text": "A bank's graduate trainee is not judged on one test. HR checks <b>knowledge and capability</b> (can she write reports, reason through numbers, draft code?), <b>ethics and security</b> (is she honest, helpful and harmless to customers: the <b>3H</b>), and <b>vertical domains</b> (can she handle treasury, legal or credit work?). If she aced an aptitude test because she had seen the questions beforehand, the score proves nothing: that is <b>data contamination</b>, the memorisation worry behind large model evaluation.",
    "after": 1
   },
   {
    "icon": "globe",
    "title": "Checking a Yoruba-to-English translation",
    "text": "Two translators render a Yoruba proverb into English, compared with a reference version. <b>BLEU</b> counts how many word sequences in the translator's version also appear in the reference: a <b>precision</b> view, with a penalty if the version is too short. <b>NIST</b> gives extra credit for matching a rare, meaningful word rather than <i>the</i>. <b>ROUGE</b> asks the opposite question, how much of the reference made it into the output, which is <b>recall</b> and suits summaries. None of them can tell whether a fluent version is actually true.",
    "after": 3
   }
  ]
 },
 "5.6": {
  "tagline": "Getting better answers without touching the weights: clear prompts, few-shot examples and chain-of-thought.",
  "glance": [
   {
    "icon": "chat",
    "title": "Prompt tips",
    "text": "Clear, specific instructions; delimiters to separate parts; structured output; a few examples; and give the model time to think."
   },
   {
    "icon": "gear",
    "title": "Prompt engineering",
    "text": "Refining prompt phrases with structured text to guide an LLM. It changes no model parameters; all adaptation is in the context."
   },
   {
    "icon": "target",
    "title": "Zero-shot",
    "text": "No demonstrations, just Q and A. Success depends on task complexity and the model's existing knowledge; the format is often unpredictable."
   },
   {
    "icon": "stack",
    "title": "Few-shot",
    "text": "Demonstrations in the prompt enable in-context learning; examples can be chosen randomly, and no gradient updates happen."
   },
   {
    "icon": "link",
    "title": "Chain-of-thought",
    "text": "Introduces intermediate reasoning steps. Few-shot-CoT shows worked reasoning; zero-shot-CoT adds 'Let's think step by step'."
   }
  ],
  "flow": {
   "title": "Escalating prompt techniques",
   "steps": [
    "Clear zero-shot",
    "Add few-shot examples",
    "Zero-shot-CoT",
    "Few-shot-CoT"
   ]
  },
  "compare": {
   "title": "Prompting techniques",
   "cols": [
    "Technique",
    "What the prompt contains",
    "Best for"
   ],
   "rows": [
    [
     "Zero-shot",
     "Question only",
     "Simple, familiar tasks"
    ],
    [
     "Few-shot",
     "Example Q and A pairs",
     "Fixing labels and format"
    ],
    [
     "Zero-shot-CoT",
     "'Let's think step by step'",
     "Multi-step reasoning, no examples"
    ],
    [
     "Few-shot-CoT",
     "Examples with reasoning",
     "Hard, stable reasoning tasks"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "O-R-S: CoT features",
    "text": "Orderliness, Relevance, Step-by-step inference: the chain is ordered, each link connects logically, and each step focuses on the current sub-question.",
    "after": 4
   },
   {
    "type": "acronym",
    "title": "G-N-S-S-R: zero-shot-CoT advantages",
    "text": "Generalisation, No manual examples, Stronger zero-shot baseline, Scalability with model size, Reduced bias. It is not generally more accurate than few-shot-CoT.",
    "after": 5
   },
   {
    "type": "contrast",
    "title": "Prompting changes the input, fine-tuning changes the weights",
    "text": "Zero-shot, few-shot and CoT all work through the context window; no gradient update occurs. Any option claiming few-shot updates parameters is wrong.",
    "after": 3
   },
   {
    "type": "visual",
    "title": "Apple, banana, durian",
    "text": "Apple passage: Negative. Banana: Positive. Durian: ? Two examples fix both the label set and the one-word format: few-shot in a picture.",
    "after": 3
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "Briefing a new office assistant",
    "text": "Telling a new assistant <i>sort these files</i> is a <b>zero-shot</b> prompt: he guesses the format and returns a long, unstructured answer. Showing him two finished files labelled <i>Approved</i> and <i>Pending</i> first is <b>few-shot</b>: he copies the pattern exactly. For a tricky reconciliation, you ask him to <i>work it out step by step</i> on paper before answering: <b>zero-shot-CoT</b>. Showing a fully worked reconciliation first is <b>few-shot-CoT</b>. In none of these did you send him on a course: the model's <b>weights never change</b>.",
    "after": 4
   },
   {
    "icon": "bank",
    "title": "The complaint summary that came back as JSON",
    "text": "A bank analyst types <i>summarise this</i> and gets a rambling paragraph. She rewrites: <i>You are a credit analyst. Summarise the complaint between ### marks in three bullet points, then output JSON with product, issue and urgency.</i> That prompt is <b>specific</b>, uses <b>delimiters</b> to separate instructions from data (also guarding against prompt injection), and asks for <b>structured output</b>. If she pastes the customer text with no delimiters, a line inside it saying <i>ignore previous instructions</i> could hijack the model.",
    "after": 0
   }
  ]
 }
});
