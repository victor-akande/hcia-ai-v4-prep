window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "2.1": {
  "tagline": "Machines that write their own rules from data: Mitchell's T, P and E, and the three classic problem types.",
  "glance": [
   {
    "icon": "book",
    "title": "Mitchell's definition",
    "text": "A program learns if its performance on task T, measured by P, improves with experience E. Name all three in every scenario."
   },
   {
    "icon": "code",
    "title": "Rules versus learning",
    "text": "Rule-based methods use explicit programming with manually set rules; machine learning trains a model on samples and learns the rules automatically."
   },
   {
    "icon": "target",
    "title": "When to use ML",
    "text": "Complex rules (speech recognition), rules that change (part-of-speech tagging) or a shifting data distribution (sales trend forecasting)."
   },
   {
    "icon": "compass",
    "title": "f versus g",
    "text": "The target function f is unknown and ideal; the learning algorithm outputs a hypothesis g that only approximates f."
   },
   {
    "icon": "grid",
    "title": "Three problem types",
    "text": "Classification gives discrete classes, regression gives continuous values, clustering groups unlabelled data by internal similarity."
   }
  ],
  "flow": {
   "title": "From experience to prediction",
   "steps": [
    "Historical data",
    "Train",
    "Model",
    "New data",
    "Predict unknown attributes"
   ]
  },
  "compare": {
   "title": "Classification, regression, clustering",
   "cols": [
    "Task",
    "Output",
    "Labels?",
    "Course example"
   ],
   "rows": [
    [
     "Classification",
     "Discrete classes {1..k}",
     "Yes",
     "Image classification"
    ],
    [
     "Regression",
     "Continuous real value",
     "Yes",
     "Insurance claim amount, security price"
    ],
    [
     "Clustering",
     "Groups by similarity",
     "No",
     "Search by image, user profiling"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "TPE: Task, Performance, Experience",
    "text": "Read any scenario and tick the three boxes: what the program must do (T), how success is scored (P), what data it learns from (E). Distractors swap P and E.",
    "after": 0
   },
   {
    "type": "chunking",
    "title": "Speech, Speech-tags, Sales",
    "text": "Complex rules = speech recognition; changing rules = part-of-speech tagging; changing data distribution = sales forecasting. Keep the pairs together; the exam swaps the last two.",
    "after": 3
   },
   {
    "type": "visual",
    "title": "Big and hard corner",
    "text": "Picture the two-axis chart: ML lives top-right, where the problem is both large and complex. Large but simple goes to rule-based; small but complex stays with manual rules.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "f is the ideal, g is the actual",
    "text": "f is the true mapping nobody knows; g is what training hands you. g approximates f but may differ, so never pick an option saying g equals f.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "bank",
    "title": "The fraud desk that stopped writing rules",
    "text": "A bank fraud desk once flagged cards with hand-written rules such as <i>more than three ATM withdrawals in ten minutes</i>. Fraudsters learned the rules and worked around them. Now the desk feeds two years of labelled transactions (<b>experience E</b>) into a model whose job is to label each new swipe fraud or genuine (<b>task T</b>), scored by how many real frauds it catches (<b>performance P</b>). When adding six more months of data lifts the catch rate, the system is learning in Mitchell's sense. Remember: <b>E is the data, P is the score</b>.",
    "after": 0
   },
   {
    "icon": "money",
    "title": "The Balogun trader's instinct",
    "text": "A Balogun fabric trader never wrote a pricing formula, yet after years of sales she can guess what a bale will fetch next month. Her years of receipts are the <b>historical data</b>; her summing up of patterns is <b>training</b>; the instinct in her head is the <b>model</b>, a hypothesis <b>g</b>. The true market law <b>f</b> is something nobody can write down, and her guesses are close but not perfect. Because she predicts a naira amount, this is <b>regression</b>; deciding only whether a bale will sell this week would be <b>classification</b>.",
    "after": 4
   }
  ]
 },
 "2.2": {
  "tagline": "Four ways a machine can be taught, sorted by the feedback it gets: labels, no labels, a few labels, or rewards.",
  "glance": [
   {
    "icon": "check",
    "title": "Supervised",
    "text": "Every sample has features and a label. Regression predicts continuous values such as tomorrow's temperature; classification predicts categories such as spam."
   },
   {
    "icon": "search",
    "title": "Unsupervised",
    "text": "Only features, no labels. The model groups similar samples, as in defining fish of the same species or recommending movies."
   },
   {
    "icon": "puzzle",
    "title": "Semi-supervised",
    "text": "A small amount of labelled data plus a large amount of unlabelled data, used together because labelling is expensive."
   },
   {
    "icon": "target",
    "title": "Reinforcement",
    "text": "An agent acts on an environment and receives scalar rewards, not correct answers, learning a behaviour that maximises total reward."
   },
   {
    "icon": "rocket",
    "title": "New types",
    "text": "ML evolution is adding self-supervised, contrastive and generative learning; self-supervised learning builds its labels from the data itself."
   }
  ],
  "flow": {
   "title": "The reinforcement learning loop",
   "steps": [
    "Model observes status",
    "Takes an action",
    "Environment changes",
    "Returns reward",
    "Model adjusts actions"
   ]
  },
  "compare": {
   "title": "Picking the learning type",
   "cols": [
    "Type",
    "Training data",
    "Course example"
   ],
   "rows": [
    [
     "Supervised regression",
     "Features + continuous label",
     "Stock earnings, Tuesday's temperature"
    ],
    [
     "Supervised classification",
     "Features + discrete label",
     "Garbage category, spam"
    ],
    [
     "Unsupervised",
     "Features only",
     "Fish species, movie recommendation"
    ],
    [
     "Semi-supervised",
     "Few labels, many unlabelled",
     "Partly tagged documents"
    ],
    [
     "Reinforcement",
     "Rewards from environment",
     "Yellow light, robot vacuum battery"
    ]
   ]
  },
  "hooks": [
   {
    "type": "chunking",
    "title": "Ask four questions in order",
    "text": "Reward from interaction? RL. Every sample labelled? Supervised. A few labelled plus many unlabelled? Semi-supervised. No labels at all? Unsupervised.",
    "after": 5
   },
   {
    "type": "contrast",
    "title": "Teacher versus scoreboard",
    "text": "Supervised learning has a teacher who shows the right answer; reinforcement learning has only a scoreboard that rates the action after it is taken, sometimes late.",
    "after": 4
   },
   {
    "type": "visual",
    "title": "Yellow light, low battery",
    "text": "Picture a car at a flashing yellow light and a robot vacuum on 10 percent battery. Both must choose the best action for reward: these are the course's RL examples.",
    "after": 4
   },
   {
    "type": "story",
    "title": "Fish and films",
    "text": "Unsupervised learning sorts fish into species and groups viewers with similar tastes for movie recommendation; nobody names the groups until an analyst looks afterwards.",
    "after": 2
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "The WAEC marking room",
    "text": "In a WAEC marking room, a new examiner is given scripts already marked by a chief examiner, with the correct score on each. That is <b>supervised learning</b>: features (the answers) plus labels (the scores). Hand her a pile of unmarked scripts and ask her to sort them into similar styles, and it becomes <b>unsupervised</b>. Give her 200 marked scripts and 20,000 unmarked ones and let her use both, and it is <b>semi-supervised</b>. The exam point: what decides the type is <b>how much labelled feedback</b> exists.",
    "after": 1
   },
   {
    "icon": "car",
    "title": "Learning to drive a danfo",
    "text": "A new danfo driver is never handed a manual saying the right move at each junction. He takes an action, and the environment answers: passengers complain, a LASTMA officer flags him down, or he reaches Oshodi quickly and fills the bus again. Those outcomes are <b>scalar rewards</b>, not correct answers. Over weeks he adjusts his routes to maximise total takings. The driver is the <b>agent</b>, Lagos traffic is the <b>environment</b>, the junction is the <b>state</b>. That is <b>reinforcement learning</b>.",
    "after": 4
   }
  ]
 },
 "2.3": {
  "tagline": "Good models need good data: the ML cycle, dirty data, feature engineering and three ways to choose features.",
  "glance": [
   {
    "icon": "flow",
    "title": "A cycle, not a step",
    "text": "Data preparation, cleansing, feature extraction and selection, training, evaluation, deployment, then feedback and iteration back to the start."
   },
   {
    "icon": "clock",
    "title": "60 to clean, 19 to collect",
    "text": "CrowdFlower 2016: data scientists spend 60% of their time cleansing and organising data, 19% collecting it, and only 4% optimising models."
   },
   {
    "icon": "warning",
    "title": "Dirty data",
    "text": "Three classes: incompleteness (missing values), noise (wrong records, abnormal points) and inconsistency (conflicting records)."
   },
   {
    "icon": "gear",
    "title": "Data conversion",
    "text": "Encode categories as numbers (one-hot), bin numeric data, embed words with word2vec or BERT, and normalise or standardise features."
   },
   {
    "icon": "filter",
    "title": "Feature selection",
    "text": "Filter (statistics, no model), wrapper (score subsets with a model) and embedded (select during training, mainly regularisation such as LASSO)."
   }
  ],
  "flow": {
   "title": "The machine learning process",
   "steps": [
    "Data preparation",
    "Data cleansing",
    "Feature selection",
    "Model training",
    "Model evaluation",
    "Deployment",
    "Feedback and iteration"
   ]
  },
  "compare": {
   "title": "Feature selection families",
   "cols": [
    "Method",
    "Uses a model?",
    "Example",
    "Weakness"
   ],
   "rows": [
    [
     "Filter",
     "No, statistics only",
     "Pearson, chi-square, mutual information",
     "Keeps redundant variables"
    ],
    [
     "Wrapper",
     "Yes, one per subset",
     "Recursive feature elimination",
     "Computationally intensive"
    ],
    [
     "Embedded",
     "Yes, inside training",
     "LASSO regularisation",
     "Depends on model and penalty"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "60 to clean, 19 to collect, 4 to optimise",
    "text": "Cleansing and organising 60%, collecting datasets 19%, mining for patterns 9%, optimising models only 4%. Preparing data eats almost four-fifths of the time.",
    "after": 2
   },
   {
    "type": "acronym",
    "title": "INI: Incomplete, Noisy, Inconsistent",
    "text": "The three classes of dirty data. Age 250 is noise, a blank blood pressure is incompleteness, two different birth dates for one person is inconsistency.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "Filter sniffs, wrapper tries on, embedded builds in",
    "text": "A filter scores features by statistics before any model; a wrapper tries subsets on a model like trying on clothes; embedded selection happens inside training, as LASSO zeroes weights.",
    "after": 7
   },
   {
    "type": "rhyme",
    "title": "Min-max to the box, z-score to the bell",
    "text": "Min-max squeezes values into 0 to 1 with (x minus min) over (max minus min); z-score centres on the mean and divides by the standard deviation.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "hospital",
    "title": "The general hospital patient register",
    "text": "A general hospital wants to predict which patients will be readmitted. The register is a mess: blood pressure blank for many patients (<b>incompleteness</b>), an age written as 250 (<b>noise</b>), and the same patient recorded as male in one ward and female in another (<b>inconsistency</b>). Before any model, records officers spend weeks fixing these. That is why the course says <b>60 percent</b> of data science time goes to cleansing and organising. All good models require good data; no algorithm rescues a dirty register.",
    "after": 3
   },
   {
    "icon": "users",
    "title": "Recruiting for the Super Eagles",
    "text": "A coach choosing a squad can rank players by their individual statistics alone, without testing combinations: that is a <b>filter</b> method, fast but likely to pick two near-identical strikers (redundant features). He can instead play every possible line-up in friendlies and keep the best: a <b>wrapper</b>, accurate for his own tactics but enormously costly. Or he can let selection happen during training camp, dropping players whose contribution shrinks to nothing: the <b>embedded</b> approach, like LASSO driving weights to zero.",
    "after": 6
   }
  ]
 },
 "2.4": {
  "tagline": "What makes a model good: generalisation, the two failure modes and the bias-variance trade-off.",
  "glance": [
   {
    "icon": "layers",
    "title": "Three data subsets",
    "text": "Training set learns parameters, validation set evaluates effectiveness and tunes hyperparameters, test set gives the final estimate of generalisation."
   },
   {
    "icon": "check",
    "title": "A good model",
    "text": "Generalisation (most important), explainability and prediction speed. They trade off: big ensembles generalise well but are slow and opaque."
   },
   {
    "icon": "warning",
    "title": "Under versus over",
    "text": "Underfitting: large training error, features not learned. Overfitting: small training error but large generalisation error, noise learned."
   },
   {
    "icon": "scale",
    "title": "Bias and variance",
    "text": "Prediction error = bias squared + variance + irreducible error. Variance is sensitivity to training fluctuations; bias is systematic miss."
   },
   {
    "icon": "trend",
    "title": "The U-shaped test curve",
    "text": "As complexity grows, training error keeps falling while test error falls then rises. The best model sits at the bottom of the U."
   }
  ],
  "flow": {
   "title": "Building an AI model",
   "steps": [
    "Split data",
    "Train",
    "Validate",
    "Test",
    "Deploy",
    "Tune"
   ]
  },
  "compare": {
   "title": "Bias and variance on the target",
   "cols": [
    "Combination",
    "Verdict",
    "Picture"
   ],
   "rows": [
    [
     "Low bias, low variance",
     "Good model",
     "Tight group on the bullseye"
    ],
    [
     "Low bias, high variance",
     "Inadequate (overfitting)",
     "Centred but scattered"
    ],
    [
     "High bias, low variance",
     "Inadequate (underfitting)",
     "Tight group off-centre"
    ],
    [
     "High bias, high variance",
     "Bad model",
     "Scattered and off-centre"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "STVTDT: Split, Train, Validate, Test, Deploy, Tune",
    "text": "Six steps in order. Remember the test set is the judge of generalisation, used once at the end; the validation set is the coach.",
    "after": 0
   },
   {
    "type": "rhyme",
    "title": "Training goes down; test goes down, then up",
    "text": "Training error falls as complexity rises. Test error falls, bottoms out, then climbs: a convex U. The gap that opens on the right is overfitting.",
    "after": 6
   },
   {
    "type": "visual",
    "title": "Shots on a target",
    "text": "Bias is how far the cluster sits from the bullseye; variance is how widely the shots scatter. Overfitting scatters, underfitting misses together.",
    "after": 5
   },
   {
    "type": "number",
    "title": "Bias squared, not bias",
    "text": "Prediction error = Bias² + Variance + irreducible error. The noise term can never be removed by any model.",
    "after": 5
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "The JAMB candidate who crammed past questions",
    "text": "One candidate memorises every past JAMB question word for word and scores 100 percent on them (tiny <b>training error</b>), then fails when the real exam rephrases questions (large <b>generalisation error</b>): that is <b>overfitting</b>. Another barely studies and fails both past questions and the real exam: <b>underfitting</b>. The candidate who understands the principles does well on both, which is good <b>generalisation</b>, also called robustness. The mock exam she never saw while studying plays the role of the <b>test set</b>.",
    "after": 3
   },
   {
    "icon": "target",
    "title": "Two marksmen at the range",
    "text": "At a police shooting range, Sergeant A puts all his shots in a tight cluster, but 20 centimetres left of the bullseye: <b>high bias, low variance</b>, typical of underfitting. Sergeant B's shots average out on the bullseye but are scattered everywhere: <b>low bias, high variance</b>, typical of overfitting. Neither is acceptable; the instructor wants tight shots on the centre, <b>low bias and low variance</b>. Wind gusts that no shooter can control are the <b>irreducible error</b>.",
    "after": 5
   }
  ]
 },
 "2.5": {
  "tagline": "Scoring a model honestly: MAE, MSE and R² for regression; the confusion matrix and its family of ratios for classification.",
  "glance": [
   {
    "icon": "chart",
    "title": "Regression metrics",
    "text": "MAE averages absolute errors, MSE averages squared errors, RMSE is the square root of MSE. Closer to 0 is better."
   },
   {
    "icon": "bars",
    "title": "R squared",
    "text": "R² = 1 minus RSS over TSS. The course gives the range [0, 1]; larger means a better fit to the training data."
   },
   {
    "icon": "grid",
    "title": "Confusion matrix",
    "text": "Rows are actual classes, columns are predictions. Correct predictions sit on the diagonal; a good classifier has near-zero off-diagonal counts."
   },
   {
    "icon": "search",
    "title": "Recall",
    "text": "Recall = sensitivity = true positive rate = TP / (TP + FN): of the real positives, how many did we find?"
   },
   {
    "icon": "target",
    "title": "Precision",
    "text": "Precision = TP / (TP + FP): of everything we flagged positive, how many really were. Matters when false alarms are costly."
   },
   {
    "icon": "scale",
    "title": "F1 and F-beta",
    "text": "F1 is the harmonic mean of precision and recall. F-beta weights recall more when beta is above 1; beta is non-negative."
   }
  ],
  "compare": {
   "title": "Which metric for which risk",
   "cols": [
    "Scenario",
    "Costlier error",
    "Emphasise"
   ],
   "rows": [
    [
     "Tuberculosis screening",
     "Missed patient (FN)",
     "Recall, F2"
    ],
    [
     "Fraud detection with review",
     "Missed fraud (FN)",
     "Recall"
    ],
    [
     "Executive spam filter",
     "Lost real mail (FP)",
     "Precision, F0.5"
    ],
    [
     "Balanced classes",
     "Equal",
     "Accuracy or F1"
    ],
    [
     "House prices, outliers matter",
     "Large errors",
     "MSE or RMSE"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "Cat test: 140, 30, 20, 10",
    "text": "TP 140, FN 30, FP 20, TN 10 out of 200. Precision 140/160 = 87.5%, recall 140/170 = 82.4%, accuracy 150/200 = 75%.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "Recall looks at the row, precision looks at the column",
    "text": "Recall divides TP by the actual-positive row (TP + FN); precision divides TP by the predicted-positive column (TP + FP).",
    "after": 2
   },
   {
    "type": "rhyme",
    "title": "Recall = Sensitivity = TPR",
    "text": "Three names, one formula. Specificity is its mirror for negatives: TN over (TN + FP).",
    "after": 2
   },
   {
    "type": "story",
    "title": "The 99 percent liar",
    "text": "If 1% of transactions are fraud, a model that always says legitimate scores 99% accuracy and zero recall. Accuracy misleads on imbalanced data.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "phone",
    "title": "The POS fraud alert",
    "text": "A fintech monitors POS transactions. Each real fraud it catches is a <b>TP</b>; each fraud it lets through is a <b>FN</b>; each honest trader whose payment it blocks is a <b>FP</b>. If the system misses frauds, the customer loses money, so the risk team watches <b>recall</b>, TP over (TP + FN). If it blocks too many honest Mama Put payments, traders are angry and <b>precision</b>, TP over (TP + FP), falls. The F1 score balances both, as a harmonic mean, so neither can be ignored.",
    "after": 2
   },
   {
    "icon": "hospital",
    "title": "The tuberculosis clinic numbers",
    "text": "A clinic screens 1,000 people, of whom 50 have tuberculosis. A lazy model that declares everyone healthy scores <b>95 percent accuracy</b> but finds nobody: <b>recall 0</b>. A better model flags 80 people and catches 45 real cases: accuracy 96 percent, recall 90 percent, precision 56 percent. Accuracy barely moved, yet one model saves lives and the other is useless. In screening, a <b>missed patient</b> (FN) is the costliest error, so the exam answer is <b>recall</b> or F2.",
    "after": 4
   }
  ]
 },
 "2.6": {
  "tagline": "Walking downhill on the loss surface, and tuning the knobs the model cannot learn for itself.",
  "glance": [
   {
    "icon": "trend",
    "title": "Gradient descent",
    "text": "Move along the negative gradient, the fastest descent direction: w becomes w minus learning rate times gradient. Stop when the loss barely changes."
   },
   {
    "icon": "layers",
    "title": "BGD, SGD, MBGD",
    "text": "Batch uses all samples (stable, costly), stochastic uses one random sample (unstable, cheap), mini-batch uses a batch (the balance)."
   },
   {
    "icon": "key",
    "title": "Parameters vs hyperparameters",
    "text": "Parameters such as weights are learned from data; hyperparameters such as learning rate or k are set manually, outside the model."
   },
   {
    "icon": "grid",
    "title": "Grid search",
    "text": "Exhaustive search over every combination. Expensive; fine for few hyperparameters, not for neural networks with many."
   },
   {
    "icon": "compass",
    "title": "Random search",
    "text": "Samples settings at random; better for large search spaces. Search coarse first, then narrow around the best result."
   },
   {
    "icon": "stack",
    "title": "k-fold cross-validation",
    "text": "Split data into k folds; each fold validates once while k minus 1 train; average the k scores. k is itself a hyperparameter."
   }
  ],
  "flow": {
   "title": "Hyperparameter search process",
   "steps": [
    "Split train/val/test",
    "Fit parameters on train",
    "Search hyperparameters on val",
    "Alternate until settled",
    "Assess on test"
   ]
  },
  "compare": {
   "title": "Gradient descent variants",
   "cols": [
    "Variant",
    "Samples per update",
    "Behaviour"
   ],
   "rows": [
    [
     "BGD",
     "All m samples",
     "Most stable, most compute"
    ],
    [
     "SGD",
     "One random sample",
     "Unstable, may move in reverse"
    ],
    [
     "MBGD",
     "Batch of b, 1 < b < m",
     "Balance; efficient on GPUs and NPUs"
    ]
   ]
  },
  "hooks": [
   {
    "type": "contrast",
    "title": "Learned inside, set outside",
    "text": "If training produces the value (weights, bias, tree thresholds) it is a parameter. If you type it in before training (learning rate, k, lambda, C, gamma, tree count) it is a hyperparameter.",
    "after": 2
   },
   {
    "type": "number",
    "title": "6 x 5 = 30 combinations",
    "text": "Grid size multiplies: values {0..5} and {1..5} give 30 combinations; a third with 4 values gives 120; with 5-fold CV, 600 models to train.",
    "after": 4
   },
   {
    "type": "visual",
    "title": "Fog on a hill",
    "text": "Gradient descent is walking down a foggy hill feeling the slope at your feet. Too big a step (learning rate) and you leap across the valley; too small and night falls first.",
    "after": 0
   },
   {
    "type": "chunking",
    "title": "Train fits, validation tunes, test judges",
    "text": "Parameters on the training set, hyperparameters on the validation set, and the final verdict on the untouched test set.",
    "after": 3
   }
  ],
  "naija": [
   {
    "icon": "wave",
    "title": "Finding the bottom of a dark valley at Obudu",
    "text": "A hiker on the Obudu hills at night cannot see the valley floor. She feels the ground and steps in the steepest downhill direction: that is the <b>negative gradient</b>. Her stride length is the <b>learning rate</b>. Long strides overshoot and she bounces between slopes; tiny shuffles take all night. Checking the whole hillside before every step is <b>batch</b> gradient descent; reacting to one stone underfoot is <b>stochastic</b>; sampling a few metres around her is <b>mini-batch</b>. She stops when each step barely lowers her: <b>convergence</b>.",
    "after": 1
   },
   {
    "icon": "home",
    "title": "Tuning jollof for an owambe",
    "text": "A caterer preparing jollof for an owambe controls heat level, pepper quantity and cooking time before the pot goes on: these are <b>hyperparameters</b>, set by the cook. How the rice actually absorbs the stock is what the pot learns: the <b>parameters</b>. Trying every heat-pepper-time combination is <b>grid search</b>, costly in rice. Trying random combinations is <b>random search</b>. Asking five tasting panels, each judging a different pot while the rest are used for practice, and averaging their verdicts is <b>5-fold cross-validation</b>.",
    "after": 5
   }
  ]
 },
 "2.7": {
  "tagline": "Straight lines, curves and probabilities: linear, polynomial, ridge, lasso, logistic and softmax regression.",
  "glance": [
   {
    "icon": "trend",
    "title": "Linear regression",
    "text": "h(x) = w transpose x + b. Errors are assumed normally distributed; maximum likelihood gives the squared-error loss, minimised by gradient descent."
   },
   {
    "icon": "wave",
    "title": "Polynomial regression",
    "text": "Adds powers of x to fix underfitting. It is still linear regression, because the model is linear in its weights."
   },
   {
    "icon": "scissors",
    "title": "Ridge and lasso",
    "text": "Ridge adds an L2 square-sum penalty that shrinks weights; lasso adds an L1 absolute penalty that drives some weights exactly to zero."
   },
   {
    "icon": "scale",
    "title": "Logistic regression",
    "text": "A classification model: the sigmoid squashes w.x + b into a probability, a 0.5 threshold decides, and the loss is cross-entropy."
   },
   {
    "icon": "bars",
    "title": "Softmax regression",
    "text": "Generalises logistic regression to k classes; outputs lie between 0 and 1 and sum to 1, so the largest wins."
   }
  ],
  "compare": {
   "title": "Ridge versus lasso",
   "cols": [
    "Feature",
    "Ridge",
    "Lasso"
   ],
   "rows": [
    [
     "Penalty",
     "lambda x sum of w squared (L2)",
     "lambda x sum of |w| (L1)"
    ],
    [
     "Effect on weights",
     "Shrinks all, few hit zero",
     "Many become exactly zero"
    ],
    [
     "Feature selection",
     "No",
     "Yes (embedded)"
    ],
    [
     "Lambda too large",
     "Underfitting",
     "Underfitting"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "Ridge squares, Lasso ropes (absolute)",
    "text": "Ridge uses the sum of squared weights (L2); lasso ropes in the absolute values (L1) and lassoes some weights all the way to zero.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "Logistic is a classifier in disguise",
    "text": "Despite the name, logistic regression classifies. And despite the k, k-means is unsupervised clustering while k-NN is supervised.",
    "after": 0
   },
   {
    "type": "number",
    "title": "Softmax sums to 1",
    "text": "Grape 0.09, apple 0.68, banana 0.22, orange 0.01: total 1, so the picture is an apple. Each output lies in (0, 1).",
    "after": 5
   },
   {
    "type": "visual",
    "title": "Curved features, straight weights",
    "text": "Polynomial regression bends the curve with x squared and x cubed, but the weights still enter in a straight line, so it stays a type of linear regression.",
    "after": 2
   }
  ],
  "naija": [
   {
    "icon": "home",
    "title": "Pricing a flat in Lekki",
    "text": "An estate agent predicts rent from size, distance to the expressway and number of bedrooms: each feature gets a <b>weight</b> and there is a base <b>bias</b>, giving <b>linear regression</b>. If he adds every possible feature, down to the colour of the gate, the model starts fitting noise. <b>Ridge</b> is like a fee on every feature's influence, shrinking all of them. <b>Lasso</b> is stricter: unhelpful features such as gate colour get a weight of exactly zero and drop out, which is why lasso doubles as <b>feature selection</b>.",
    "after": 3
   },
   {
    "icon": "bank",
    "title": "The loan officer's yes or no",
    "text": "A microfinance bank scores each applicant: income, BVN history, existing loans. The weighted sum can be any number, so the <b>sigmoid</b> squeezes it into a probability between 0 and 1. Above 0.5, approve; below, decline. That is <b>logistic regression</b>, a classifier, trained with <b>cross-entropy loss</b>. If the bank instead sorts applicants into four products (salary loan, SME loan, asset finance, decline), it needs <b>softmax</b>, which gives four probabilities that sum to 1 and picks the largest.",
    "after": 4
   }
  ]
 },
 "2.8": {
  "tagline": "Four classic classifiers: decision trees, support vector machines, k-nearest neighbours and Naive Bayes.",
  "glance": [
   {
    "icon": "flow",
    "title": "Decision tree",
    "text": "Non-leaf nodes test attributes, branches are outcomes, leaves hold class labels. Each root-to-leaf path is a readable if-then rule."
   },
   {
    "icon": "filter",
    "title": "Purity: entropy and Gini",
    "text": "Choose the split giving the biggest purity gain. Both measures are 0 for a pure node; two-class maximum is 1 bit and 0.5."
   },
   {
    "icon": "scissors",
    "title": "Pruning",
    "text": "Trees overfit easily. Pre-pruning stops growth early; post-pruning grows the full tree and then cuts branches that do not help."
   },
   {
    "icon": "shield",
    "title": "SVM",
    "text": "A binary classifier that maximises the margin; the nearest points are support vectors. Kernels make it non-linear; training is convex quadratic programming."
   },
   {
    "icon": "users",
    "title": "k-NN",
    "text": "Non-parametric: a sample takes the majority class of its k nearest neighbours, or their mean for regression. Heavy computation at prediction."
   },
   {
    "icon": "atom",
    "title": "Naive Bayes",
    "text": "Bayes' theorem plus a strong assumption that features are independent: posterior is proportional to prior times product of likelihoods."
   }
  ],
  "flow": {
   "title": "Building a decision tree",
   "steps": [
    "Feature selection",
    "Tree generation",
    "Pruning"
   ]
  },
  "compare": {
   "title": "Decision tree algorithms",
   "cols": [
    "Algorithm",
    "Split criterion",
    "Note"
   ],
   "rows": [
    [
     "ID3",
     "Information gain",
     "Favours many-valued attributes"
    ],
    [
     "C4.5",
     "Information gain ratio",
     "Handles continuous features"
    ],
    [
     "CART",
     "Gini index",
     "Binary trees; classification and regression"
    ]
   ]
  },
  "hooks": [
   {
    "type": "chunking",
    "title": "I-C-C: Info gain, gain ratio, Gini",
    "text": "ID3 uses Information gain, C4.5 uses gain ratio (C for Corrected), CART uses Gini and binary splits. Learn them as three pairs.",
    "after": 1
   },
   {
    "type": "rhyme",
    "title": "Big k, blur; small k, sharp",
    "text": "A large k smooths the boundary and risks underfitting; a small k makes it jagged and risks overfitting.",
    "after": 5
   },
   {
    "type": "visual",
    "title": "The widest road between two villages",
    "text": "An SVM builds the widest possible road between two villages; only the houses at the roadside, the support vectors, decide where it runs.",
    "after": 4
   },
   {
    "type": "story",
    "title": "Red, round, 10 cm: an apple",
    "text": "Naive Bayes judges colour, roundness and size as if each votes independently for apple, ignoring any link between them. That independence is the naive part.",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "search",
    "title": "The FIRS tax officer's questions",
    "text": "A tax officer decides whether a file needs audit by asking questions in order. <b>Root node</b>: did the taxpayer get a refund? If yes, no audit. If no, ask marital status: married, no audit. Single or divorced, ask about taxable income: below 80K, no audit; 80K or above, audit. Each question is a <b>non-leaf node</b>, each answer a <b>branch</b>, each final verdict a <b>leaf</b>. The officer chose refund first because it gave the biggest <b>purity gain</b>. This is the course's tax-cheat tree.",
    "after": 3
   },
   {
    "icon": "home",
    "title": "Judging a new neighbour in the estate",
    "text": "A new family moves into a Gwarinpa estate and residents want to guess their football club. They look at the <b>k nearest</b> houses: if most of the 5 closest neighbours support one club, they guess that club. Ask only the single nearest neighbour (k = 1) and one odd household swings the answer: <b>overfitting</b>. Ask the whole estate (huge k) and everyone is assigned the majority club: <b>underfitting</b>. There is no training, only remembering every house and measuring distance at question time, which is why <b>k-NN</b> is computationally heavy.",
    "after": 5
   }
  ]
 },
 "2.9": {
  "tagline": "Many models beat one: bagging, boosting, random forest and GBDT, then grouping unlabelled data with clustering.",
  "glance": [
   {
    "icon": "users",
    "title": "Ensemble learning",
    "text": "Train and combine several learners; like the wisdom of the crowd, the ensemble usually generalises much better than any single member."
   },
   {
    "icon": "layers",
    "title": "Bagging",
    "text": "Builds base learners independently on bootstrap samples, then votes or averages. Mainly reduces variance. Example: random forest."
   },
   {
    "icon": "trend",
    "title": "Boosting",
    "text": "Builds learners in sequence, each fixing the previous errors. Mainly reduces bias; strong fit but may overfit. AdaBoost, GBDT, XGBoost."
   },
   {
    "icon": "network",
    "title": "Random forest",
    "text": "Bagging plus CART: bootstrap subsets, random feature subsets at each split, majority vote for classes, mean for regression."
   },
   {
    "icon": "target",
    "title": "GBDT",
    "text": "Each new tree fits the residual of the current ensemble, and the final prediction is the sum of all trees."
   },
   {
    "icon": "grid",
    "title": "Clustering",
    "text": "k-means needs k and minimises within-cluster variance; hierarchical builds a dendrogram; density-based finds arbitrary shapes and noise."
   }
  ],
  "flow": {
   "title": "k-means loop",
   "steps": [
    "Choose k",
    "Initialise centres",
    "Assign to nearest",
    "Recompute means",
    "Repeat until stable"
   ]
  },
  "compare": {
   "title": "Bagging versus boosting",
   "cols": [
    "Aspect",
    "Bagging",
    "Boosting"
   ],
   "rows": [
    [
     "Building",
     "Independent, in parallel",
     "In sequence"
    ],
    [
     "Combining",
     "Average or majority vote",
     "Weighted sum"
    ],
    [
     "Mainly reduces",
     "Variance",
     "Bias"
    ],
    [
     "Examples",
     "Random forest",
     "AdaBoost, GBDT, XGBoost"
    ]
   ]
  },
  "hooks": [
   {
    "type": "contrast",
    "title": "Bagging in parallel, boosting in a queue",
    "text": "Bagging bags several independent models at once to cut variance; boosting queues them one after another to cut bias. The slide line giving bagging 'in sequence' is a typo.",
    "after": 1
   },
   {
    "type": "number",
    "title": "30 = 20 + 9 + 1",
    "text": "GBDT residual chain: tree 1 predicts 20 (residual 10), tree 2 predicts 9 (residual 1), tree 3 predicts 1. Sum 30, the actual value.",
    "after": 3
   },
   {
    "type": "acronym",
    "title": "RF = Bagging + CART",
    "text": "Random forest is exactly bagging applied to CART trees, with a random feature subset at each split to make the trees differ.",
    "after": 2
   },
   {
    "type": "visual",
    "title": "The family tree of clusters",
    "text": "A dendrogram's root is one cluster of all samples and its leaves are single samples. Cut it at a height to choose how many clusters you want.",
    "after": 5
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "The aso-ebi committee versus the tailor chain",
    "text": "For an owambe, the aso-ebi committee asks ten aunties to choose a fabric independently and takes the majority vote: that is <b>bagging</b>, independent learners averaged to reduce <b>variance</b>, the random forest way. Boosting is the tailor chain: the first tailor cuts the gown, the second fixes only what the first got wrong, the third fixes what remains. Each learner works on the <b>residual</b>, reducing <b>bias</b>, and the final gown is the <b>sum</b> of all their work. That is GBDT.",
    "after": 1
   },
   {
    "icon": "phone",
    "title": "A telco segmenting 3 million subscribers",
    "text": "A telco wants new data bundles but has no predefined customer groups. Analysts choose <b>k = 4</b>, drop four starting centres, assign each subscriber to the nearest centre by usage, recompute each centre as the <b>mean</b> of its members, and repeat until nobody moves. The result might be night browsers, WhatsApp-only users, heavy streamers and voice callers. No labels were used, so <b>k-means</b> is unsupervised. If the groups were oddly shaped with scattered outliers, <b>density-based</b> clustering such as DBSCAN would suit better.",
    "after": 4
   }
  ]
 }
});
