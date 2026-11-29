window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "3.1": {
  "tagline": "One neuron, a weighted vote and a threshold: how a perceptron builds logic gates, and why XOR needs a second layer.",
  "glance": [
   {
    "icon": "brain",
    "title": "The perceptron",
    "text": "Many inputs, one output. Multiply each input by its weight, add them up, and output 1 only when the sum exceeds the threshold θ."
   },
   {
    "icon": "scale",
    "title": "Weight and threshold",
    "text": "A larger weight means a more important signal, like lower resistance in a circuit. θ sets how hard the neuron is to activate; bias b = −θ."
   },
   {
    "icon": "gear",
    "title": "Logic gates",
    "text": "(0.5, 0.5, 0.7) gives AND; (−0.5, −0.5, −0.7) gives NAND; (0.5, 0.5, 0.2) is one valid OR configuration."
   },
   {
    "icon": "warning",
    "title": "The XOR problem",
    "text": "XOR is not linearly separable. A single-layer perceptron can only draw one straight line, so it cannot separate the XOR outputs."
   },
   {
    "icon": "layers",
    "title": "Two-layer perceptron",
    "text": "XOR = AND(NAND(x1, x2), OR(x1, x2)). Huawei numbers the neuron layers 0, 1 and 2 and calls it a two-layer perceptron."
   },
   {
    "icon": "wave",
    "title": "Sources of nonlinearity",
    "text": "More layers plus nonlinear activation functions. Without activation, any stack of linear layers collapses into one linear layer."
   }
  ],
  "flow": {
   "title": "How a perceptron decides",
   "steps": [
    "Receive inputs x1, x2",
    "Multiply by weights",
    "Add the weighted sum",
    "Compare with θ",
    "Output 1 or 0"
   ]
  },
  "compare": {
   "title": "Gates from a single perceptron",
   "cols": [
    "Gate",
    "(w1, w2, θ)",
    "Output is 1 when"
   ],
   "rows": [
    [
     "AND",
     "(0.5, 0.5, 0.7)",
     "Both inputs are 1"
    ],
    [
     "NAND",
     "(−0.5, −0.5, −0.7)",
     "Not both inputs are 1"
    ],
    [
     "OR",
     "(0.5, 0.5, 0.2)",
     "At least one input is 1"
    ],
    [
     "XOR",
     "No single triple works",
     "Exactly one input is 1"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "Big weight, easy flow; high threshold, slow to go",
    "text": "A big weight is like low resistance: the signal passes easily. A high threshold θ makes the neuron hard to activate. Move θ to the left of the inequality and it becomes the bias b = −θ.",
    "after": 2
   },
   {
    "type": "number",
    "title": "0.5, 0.5, 0.7, then flip the signs",
    "text": "AND is (0.5, 0.5, 0.7). Multiply all three by −1 and you get NAND (−0.5, −0.5, −0.7). Keep the weights but drop θ to 0.2 and AND becomes OR.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "One ruler cannot split two diagonals",
    "text": "A single-layer perceptron is a ruler: one straight line. XOR puts its 1s on one diagonal, (1,0) and (0,1), and its 0s on the other, (0,0) and (1,1). No single line separates them.",
    "after": 4
   },
   {
    "type": "acronym",
    "title": "XOR = NO-AND: NAND and OR, then AND",
    "text": "Layer 1 holds NAND and OR; layer 2 is AND. Say it as a sentence: at least one (OR) but not both (NAND), and both conditions must hold (AND). That is exclusive OR.",
    "after": 5
   }
  ],
  "naija": [
   {
    "icon": "bank",
    "title": "The credit committee vote",
    "text": "A bank's credit committee has three members. Each says yes (1) or no (0) to a loan: these are the <b>inputs</b>. The MD's vote counts more than a junior officer's: that is the <b>weight</b>, the importance of each signal. The secretary adds the weighted votes (<b>weighted sum</b>) and compares the total with the approval bar set by policy (<b>threshold θ</b>). Above the bar, the loan is approved (output 1, <i>neuron activation</i>); otherwise declined (0). Raise the bar and approvals become harder, exactly as a high θ makes a neuron hard to activate.",
    "after": 1
   },
   {
    "icon": "home",
    "title": "The staircase light in a duplex",
    "text": "Many Lagos duplexes have one stair bulb with a switch downstairs and another upstairs. Flip either one and the light changes; flip both and it returns to where it started. That is <b>XOR</b>: on when exactly one switch is up. An electrician limited to one straight rule (<i>one perceptron</i>) cannot wire it. Instead he builds two checks first, <b>OR</b> (at least one switch up) and <b>NAND</b> (not both up), then feeds them into an <b>AND</b>. Two stages of neurons, layers 0, 1 and 2: the two-layer perceptron that solves XOR.",
    "after": 5
   }
  ]
 },
 "3.2": {
  "tagline": "Stack hidden layers, add nonlinearity, and choose the right activation: the anatomy of a deep neural network.",
  "glance": [
   {
    "icon": "layers",
    "title": "Deep means many layers",
    "text": "Depth is the number of layers. Hidden layers between input and output learn features automatically, from edges to parts to whole objects."
   },
   {
    "icon": "flow",
    "title": "Feedforward network",
    "text": "Signals travel one way with no feedback, so the network is a directed acyclic graph. Each neuron takes the weighted sum of the whole previous layer."
   },
   {
    "icon": "grid",
    "title": "Counting parameters",
    "text": "A fully-connected layer from n inputs to m neurons has n·m weights plus m biases, so n·m + m parameters in total."
   },
   {
    "icon": "wave",
    "title": "Sigmoid and tanh",
    "text": "Sigmoid squeezes values into (0, 1), with a maximum derivative of 0.25. Tanh maps to (−1, 1), is centred on the origin, and its derivative peaks at 1."
   },
   {
    "icon": "trend",
    "title": "ReLU family",
    "text": "ReLU = max(0, x): cheap and popular, but negative inputs can die. Leaky ReLU keeps a small negative slope; Swish = x·σ(βx) is self-gated."
   },
   {
    "icon": "chart",
    "title": "Softmax",
    "text": "Turns K raw scores into K probabilities in (0, 1) that sum to 1. Used in the output layer for multiclass classification."
   }
  ],
  "flow": {
   "title": "What every neuron does",
   "steps": [
    "Take previous layer outputs",
    "Weighted sum plus bias",
    "Apply activation f(z)",
    "Pass to next layer"
   ]
  },
  "compare": {
   "title": "Activation functions at a glance",
   "cols": [
    "Function",
    "Output range",
    "Max derivative",
    "Key point"
   ],
   "rows": [
    [
     "Step / sign",
     "{−1, 1}",
     "0 (undefined at 0)",
     "Cannot be trained by gradients"
    ],
    [
     "Sigmoid",
     "(0, 1)",
     "0.25",
     "Squeezing function; vanishing gradient"
    ],
    [
     "Tanh",
     "(−1, 1)",
     "1",
     "Centrosymmetric about the origin"
    ],
    [
     "ReLU",
     "[0, +∞)",
     "1 for x > 0",
     "Most popular; dying ReLU"
    ],
    [
     "Leaky ReLU",
     "(−∞, +∞)",
     "1 or α",
     "Non-zero slope for negatives"
    ],
    [
     "Swish",
     "About −0.28 to +∞",
     "Smooth",
     "x·σ(βx), β learnable or fixed"
    ],
    [
     "Softmax",
     "(0, 1), sum 1",
     "Vector function",
     "Multiclass output layer"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "Sigmoid a quarter, tanh a whole",
    "text": "Sigmoid's derivative peaks at 0.25, a quarter. Tanh's derivative peaks at 1, a whole. Multiply quarters through many layers and the gradient vanishes much faster.",
    "after": 8
   },
   {
    "type": "chunking",
    "title": "S-T-R: the window keeps widening",
    "text": "Sigmoid (0, 1), Tanh (−1, 1), ReLU [0, ∞). Recite S-T-R and picture the output window growing each time: one side, both sides, then no ceiling.",
    "after": 9
   },
   {
    "type": "rhyme",
    "title": "ReLU: negative in, nothing out",
    "text": "For negative inputs ReLU gives zero output and zero gradient, so a neuron stuck there stops learning (dying ReLU). Leaky ReLU leaves the door ajar with slope α, such as 0.01.",
    "after": 10
   },
   {
    "type": "visual",
    "title": "Swish is a gate in front of x",
    "text": "Picture a sliding gate σ(βx) in front of x. Gate near 1: output is about x. Gate near 0: output is about 0. Large β makes it ReLU; β = 0 gives x/2.",
    "after": 11
   }
  ],
  "naija": [
   {
    "icon": "factory",
    "title": "The refinery train",
    "text": "Crude oil enters a refinery at the intake (<b>input layer</b>), passes through distillation, cracking and blending units (<b>hidden layers</b>), and leaves as petrol, diesel and kerosene (<b>output layer</b>). Product never flows back up the line: <i>no feedback</i>, a directed acyclic graph. Each unit takes in everything the previous unit produced, like a <b>fully-connected layer</b> taking the weighted sum of all earlier neurons. Every unit also changes the material in a nonlinear way; if each unit only mixed proportionally, the whole refinery would be one big mixing tank, just as linear layers collapse into one.",
    "after": 2
   },
   {
    "icon": "warning",
    "title": "The voltage stabiliser and saturation",
    "text": "When NEPA supply swings from 90 V to 260 V, a stabiliser squeezes whatever comes in into a safe band for your fridge. That is <b>sigmoid</b>: any input becomes a value in (0, 1), a <i>squeezing function</i>. But once the supply is far too high or far too low, turning the dial changes nothing at the output: the curve is flat and its slope is almost zero. That flatness is <b>saturation</b>. Backpropagation multiplies those tiny slopes (at most 0.25) layer by layer, which is why deep sigmoid networks suffer <b>vanishing gradients</b>.",
    "after": 7
   },
   {
    "icon": "money",
    "title": "Sharing the owambe souvenir budget",
    "text": "The family meeting gives each item a raw score: aso-ebi 2, small chops 1, DJ 0. To turn scores into budget shares, the treasurer takes e to the power of each score (7.39, 2.72, 1), adds them (11.11) and divides: 66.5%, 24.5% and 9.0%. That is <b>softmax</b>. Every share lies between 0 and 1, the shares sum to 100%, and the highest score still gets the biggest share. Adding the same number to every score changes nothing. Exam point: softmax gives a probability distribution over K classes in the output layer.",
    "after": 12
   }
  ]
 },
 "3.3": {
  "tagline": "How a network learns: split the data, measure the loss, step against the gradient and backpropagate with the chain rule.",
  "glance": [
   {
    "icon": "database",
    "title": "Three data sets",
    "text": "Training set fits parameters; validation set evaluates at the end of a phase so you can adjust; test set is never-seen data that shows real performance."
   },
   {
    "icon": "target",
    "title": "Loss functions",
    "text": "MSE, E = ½Σ(y − t)², is mainly for regression. Cross-entropy, E = −Σ t·log y, is mainly for classification with a softmax output."
   },
   {
    "icon": "trend",
    "title": "Gradient descent",
    "text": "The gradient points towards the fastest increase, so move against it: w ← w − η·∂C/∂w. The learning rate η controls the step size."
   },
   {
    "icon": "stack",
    "title": "BGD, SGD and MBGD",
    "text": "BGD uses all samples per update and is very slow; SGD uses one random sample; MBGD uses a fixed batch size and is the most widely used."
   },
   {
    "icon": "link",
    "title": "Backpropagation",
    "text": "The forward pass computes outputs and loss; the backward pass applies the chain rule from the output layer back to every weight."
   },
   {
    "icon": "warning",
    "title": "Vanishing and exploding",
    "text": "Sigmoid's derivative is at most 0.25, so with |w| < 1 gradients shrink layer by layer. When |σ′·w| > 1 they grow and explode."
   }
  ],
  "flow": {
   "title": "One training iteration",
   "steps": [
    "Forward propagation",
    "Compute the loss",
    "Backpropagate gradients",
    "Update the weights",
    "Repeat until done"
   ]
  },
  "compare": {
   "title": "Three flavours of gradient descent",
   "cols": [
    "Variant",
    "Samples per update",
    "Character"
   ],
   "rows": [
    [
     "BGD",
     "Whole training set",
     "Accurate and stable, but converges very slowly"
    ],
    [
     "SGD",
     "One randomly chosen sample",
     "Fast and noisy; online learning"
    ],
    [
     "MBGD",
     "A fixed batch size",
     "Most widely used; shuffle after the last batch"
    ]
   ]
  },
  "hooks": [
   {
    "type": "chunking",
    "title": "Study, Mock, WAEC",
    "text": "Training set = studying the textbook. Validation set = the school mock, used to adjust your study plan. Test set = the real WAEC paper, never seen before and never used for tuning.",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "Squares for numbers, logs for labels",
    "text": "MSE squares the error and suits regression, where you predict a number. Cross-entropy takes −log of the probability given to the correct class and suits classification.",
    "after": 3
   },
   {
    "type": "rhyme",
    "title": "Gradient points up, so step down",
    "text": "The gradient points uphill. Step the opposite way, scaled by η. Too big a step bounces or diverges; too small a step crawls and stalls on plateaus.",
    "after": 4
   },
   {
    "type": "number",
    "title": "The quarter tax per layer",
    "text": "Maximum σ′ is 1/4 and weights are usually below 1, so each sigmoid layer taxes the gradient by at least three quarters. Four layers: at most (1/4)⁴ = 1/256 survives.",
    "after": 9
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "The JAMB lesson teacher",
    "text": "A lesson teacher gives a student a practice paper. The student answers (<b>forward propagation</b>), the teacher marks it against the answer key and counts the errors (<b>loss</b>). Then the teacher traces each wrong answer back to the topic that caused it: algebra caused this, comprehension that (<b>backpropagation</b>, assigning blame through the chain of steps). The student revises those topics a little (<b>weight update</b>, scaled by the learning rate) and sits another paper. Repeating this cycle is learning, exactly as Huawei compares network training to a student taking a simulation test and adjusting.",
    "after": 2
   },
   {
    "icon": "compass",
    "title": "Asking for directions in Lagos",
    "text": "You are lost in Surulere and want the lowest point of the loss valley. <b>BGD</b> means you stop and ask every person on the street before each step: very accurate, painfully slow. <b>SGD</b> means you ask one random okada rider and move at once: fast, but his directions are noisy and you zigzag. <b>MBGD</b> means you ask a small group of 32 at the bus stop, average their answers and move: a good balance, which is why it is the most widely used. After everyone has been asked once, you reshuffle the crowd before the next round.",
    "after": 5
   },
   {
    "icon": "warning",
    "title": "The memo that faded through ten desks",
    "text": "A director's instruction passes down ten desks of a ministry. Each officer passes on only a quarter of what he received, like the sigmoid derivative capped at 0.25 multiplied by a weight below 1. By the tenth desk almost nothing is left: the front office (early layers) never learns what went wrong. That is the <b>vanishing gradient</b>. If instead each officer exaggerates and multiplies the message, it becomes a panic by the last desk: the <b>exploding gradient</b>. Gradient clipping caps the exaggeration; ReLU and LSTM help the message survive.",
    "after": 9
   }
  ]
 },
 "3.4": {
  "tagline": "Smarter ways to walk downhill: momentum, adaptive learning rates and Adam.",
  "glance": [
   {
    "icon": "target",
    "title": "Why optimizers",
    "text": "The slide gives three reasons: accelerate convergence, prevent or overshoot local extrema, and simplify manual parameter setting, especially the learning rate."
   },
   {
    "icon": "trend",
    "title": "Momentum",
    "text": "Δw(n) = −η·∂C/∂w + α·Δw(n−1), with 0 ≤ α < 1. Like a rolling ball with inertia: a steadier direction and faster progress through flat areas."
   },
   {
    "icon": "scale",
    "title": "AdaGrad",
    "text": "Gives each parameter its own learning rate by dividing by the root of the accumulated squared gradients. r only grows, so learning slows too early."
   },
   {
    "icon": "clock",
    "title": "RMSprop",
    "text": "Adds an attenuation (decay) coefficient so old squared gradients fade. Fixes AdaGrad stopping too early; suits unstable targets and RNNs."
   },
   {
    "icon": "rocket",
    "title": "Adam",
    "text": "Tracks the first moment (mean) and second moment (uncentred variance) of the gradient with bias correction. Defaults: η 0.001, β1 0.9, β2 0.999, ε 1e-8."
   }
  ],
  "flow": {
   "title": "Evolution of optimizers",
   "steps": [
    "SGD",
    "Momentum",
    "AdaGrad",
    "RMSprop",
    "Adam"
   ]
  },
  "compare": {
   "title": "Optimizers at a glance",
   "cols": [
    "Optimizer",
    "Key idea",
    "Weakness"
   ],
   "rows": [
    [
     "SGD",
     "Plain step w − η·g",
     "Slow, sensitive to η, oscillates"
    ],
    [
     "Momentum",
     "Adds a fraction α of the last step",
     "η and α must be set manually"
    ],
    [
     "AdaGrad",
     "Per-parameter rate from summed squared gradients",
     "Accumulator grows; learning stops too early"
    ],
    [
     "RMSprop",
     "Decaying average of squared gradients",
     "Decay parameter must be set"
    ],
    [
     "Adam",
     "Momentum plus RMSprop, with bias correction",
     "Two extra state values per parameter"
    ]
   ]
  },
  "hooks": [
   {
    "type": "visual",
    "title": "A ball with inertia and a speed limit",
    "text": "Momentum is a ball rolling down the error surface. It remembers its direction, cancels side-to-side wobble and rolls over narrow dips. Because α < 1, its speed tops out at about η·g/(1 − α).",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "AdaGrad hoards, RMSprop forgets",
    "text": "AdaGrad's accumulator r starts at 0 and only grows (ε = 10⁻⁷), so steps keep shrinking until learning stalls. RMSprop's decay coefficient lets old gradients fade, so the step can recover.",
    "after": 4
   },
   {
    "type": "acronym",
    "title": "Adam = Momentum + RMSprop",
    "text": "Adaptive moment estimation. m is the momentum half (first moment, the mean of gradients); v is the RMSprop half (second moment, uncentred variance). Both start at zero, hence bias correction.",
    "after": 5
   },
   {
    "type": "number",
    "title": "Adam's PIN: 0.9, 0.999, 1e-8, 0.001",
    "text": "β1 = 0.9, β2 = 0.999, ε = 10⁻⁸, η = 0.001. Read it as one long code. When convergence saturates, reduce η."
   }
  ],
  "naija": [
   {
    "icon": "car",
    "title": "The loaded trailer on Jebba hill",
    "text": "A heavily loaded trailer coming down a long hill does not stop at every pothole. Its <b>momentum</b> carries it over small dips (narrow local minima), and on a straight, steady slope it gains speed, but only up to a limit, because friction plays the role of α below 1. Side-to-side jerks from uneven road cancel out and the direction stays stable. The driver still has to judge his braking (η) and how much to let the load carry him (α): Huawei's stated weakness that both must be set manually.",
    "after": 2
   },
   {
    "icon": "bank",
    "title": "Withdrawal limits that remember too much",
    "text": "A bank sets each customer's daily limit by looking at their transaction history. Under <b>AdaGrad</b> rules, the bank sums every large transaction since the account opened, so a busy trader's limit shrinks year after year until he can barely transact: learning stops too early. Under <b>RMSprop</b> rules, the bank weighs recent months more and lets old history fade (the decay coefficient), so a quiet period lets the limit recover. <b>Adam</b> also tracks the trader's average direction of movement (momentum) and corrects for a brand-new account that starts at zero.",
    "after": 4
   }
  ]
 },
 "3.5": {
  "tagline": "Stopping a model from cramming: norm penalties, early stopping and dropout make it generalize to new data.",
  "glance": [
   {
    "icon": "warning",
    "title": "Overfitting",
    "text": "Good on the training set, poor on the test set. Causes: too many features, assumptions and parameters, too much noise and too little data."
   },
   {
    "icon": "scissors",
    "title": "L1 penalty",
    "text": "Adds α·sign(w) to the gradient, pulling every weight towards zero by the same amount. Small weights hit exactly zero: a sparse model."
   },
   {
    "icon": "scale",
    "title": "L2 penalty",
    "text": "Update w ← (1 − ηα)w − η∇J. The reduction factor shrinks every weight by a fixed proportion each step, hence the name weight decay."
   },
   {
    "icon": "clock",
    "title": "Early stopping",
    "text": "Evaluate the validation set during training. When validation loss starts rising, stop and keep the weights from the lowest point."
   },
   {
    "icon": "users",
    "title": "Dropout",
    "text": "Randomly discards neurons during training; their parameters are not updated that step. An ensemble of thinned sub-networks, widely used since 2014."
   }
  ],
  "flow": {
   "title": "Early stopping in practice",
   "steps": [
    "Train one epoch",
    "Check validation loss",
    "Save if new minimum",
    "Wait out patience",
    "Stop, restore best"
   ]
  },
  "compare": {
   "title": "Regularization methods",
   "cols": [
    "Method",
    "What it changes",
    "Main hyperparameter",
    "Effect"
   ],
   "rows": [
    [
     "L1 penalty",
     "Loss function",
     "α",
     "Sparse weights, exact zeros"
    ],
    [
     "L2 penalty",
     "Loss and update rule",
     "α (weight_decay)",
     "Small weights, factor 1 − ηα"
    ],
    [
     "Early stopping",
     "Training duration",
     "Patience",
     "Stops when validation loss rises"
    ],
    [
     "Dropout",
     "Network during training",
     "Dropout rate p",
     "Ensemble of sub-networks; off at inference"
    ]
   ]
  },
  "hooks": [
   {
    "type": "visual",
    "title": "Ruler, smooth curve, scribble",
    "text": "Underfitting is a ruler laid across curved data. Good fitting is a smooth curve along the trend. Overfitting is a scribble that touches every dot, noise included.",
    "after": 1
   },
   {
    "type": "rhyme",
    "title": "Lasso ropes to zero, Ridge squares to small",
    "text": "L1 (absolute value, the lasso) pulls by a constant amount, so weak weights land on exactly zero. L2 (squares, ridge) multiplies by 1 − ηα, so weights shrink but rarely reach zero.",
    "after": 3
   },
   {
    "type": "contrast",
    "title": "Training loss falls; stop when validation turns",
    "text": "Training loss keeps dropping forever. Validation loss drops, bottoms out, then rises. The turning point is where you stop and restore the best weights.",
    "after": 4
   },
   {
    "type": "number",
    "title": "Dropout: 2014, often 0.5, off at test",
    "text": "Dropout has been widely used since 2014. A typical hidden-layer rate is 0.5. It is switched off at inference, with inverted dropout scaling by 1/(1 − p) during training.",
    "after": 5
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "The candidate who crammed past questions",
    "text": "A JAMB candidate memorises ten years of past questions word for word, including the misprints. On those papers he scores almost 100% (<b>training set</b>). On the real exam, with fresh questions, he fails (<b>test set</b>). He learned the <i>noise</i> (misprints, question order) along with the <i>signal</i> (how to solve). Huawei's root causes are all here: too few distinct papers (<b>too little data</b>), a huge memory for details (<b>too many parameters</b>) and many misprints (<b>too much noise</b>). Regularization forces him to learn methods rather than answers.",
    "after": 1
   },
   {
    "icon": "users",
    "title": "The branch manager's random rota",
    "text": "A bank branch manager worries that everything depends on one star teller. So each day she randomly sends some staff to training (<b>dropout</b>, rate p). Those absent do not gain experience that day (<i>their parameters are not updated</i>), and the others learn to cover every desk. Each day is effectively a different, thinner team, and the branch's skill becomes the combined wisdom of many teams (an <b>ensemble</b>). On audit day (<b>inference</b>), nobody is sent away: the full team works together.",
    "after": 5
   },
   {
    "icon": "clock",
    "title": "Knowing when the suya is done",
    "text": "The mai suya turns the meat and keeps tasting a test piece. The crust keeps darkening with time, like the <b>training loss</b> that falls forever. The taste improves, peaks, then turns bitter as it burns: that is the <b>validation loss</b> falling then rising. He does not pull the meat at the first bitter hint, because flames flicker; he waits a few turns (<b>patience</b>). Then he serves the batch from the best moment (<b>restore the best checkpoint</b>). That is early stopping.",
    "after": 4
   }
  ]
 },
 "3.6": {
  "tagline": "Scan small patches with shared filters, shrink with pooling, then classify: the convolutional neural network.",
  "glance": [
   {
    "icon": "eye",
    "title": "Local receptive field",
    "text": "Each neuron sees only a small patch, such as 3×3 or 5×5. Local features are combined into global ones at higher layers, from local to global."
   },
   {
    "icon": "link",
    "title": "Parameter sharing",
    "text": "A kernel keeps the same weights at every position it scans, so one edge detector works everywhere and parameters stay few."
   },
   {
    "icon": "grid",
    "title": "Output size",
    "text": "O = ⌊(W − K + 2P)/S⌋ + 1, for height and width. Depth = number of kernels. W 32, K 5, P 0, S 1 gives 28."
   },
   {
    "icon": "layers",
    "title": "Conv parameters",
    "text": "(K × K × C_in + 1) × C_out, independent of image height and width. LeNet's first layer: (25 + 1) × 6 = 156."
   },
   {
    "icon": "filter",
    "title": "Pooling",
    "text": "Max or average over a window, usually 2×2 with stride 2. Halves height and width, keeps the channel count, has no learnable parameters."
   },
   {
    "icon": "target",
    "title": "Fully connected + softmax",
    "text": "Flatten the feature maps into a vector; the fully-connected layer acts as the classifier and softmax turns its scores into probabilities."
   }
  ],
  "flow": {
   "title": "A typical CNN pipeline",
   "steps": [
    "Input image",
    "Convolution + ReLU",
    "Pooling",
    "Repeat conv and pool",
    "Flatten",
    "Fully connected layer",
    "Softmax class probabilities"
   ]
  },
  "compare": {
   "title": "The three CNN layers",
   "cols": [
    "Layer",
    "Job",
    "Learnable parameters"
   ],
   "rows": [
    [
     "Convolution",
     "Extracts local features: edges, corners, textures",
     "Yes: kernels and biases"
    ],
    [
     "Pooling",
     "Reduces height and width",
     "None"
    ],
    [
     "Fully connected",
     "Combines features and classifies",
     "Yes, often most of the model"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "Hubel and Wiesel, 1960s, cats",
    "text": "The CNN idea came from Hubel and Wiesel's 1960s study of the cat visual cortex: neurons that respond only to a local region of the visual field.",
    "after": 0
   },
   {
    "type": "number",
    "title": "W minus K plus 2P, over S, plus 1",
    "text": "Chant it: 32 minus 5 is 27, over 1 is 27, plus 1 is 28. With K 3, P 1, S 1 the size stays 32 (same padding). Round down when the division is not exact.",
    "after": 4
   },
   {
    "type": "contrast",
    "title": "Pooling: no weights, same channels",
    "text": "Max pooling keeps the loudest value in each window; average pooling keeps the mean. Neither learns anything, and neither changes the number of channels.",
    "after": 6
   },
   {
    "type": "chunking",
    "title": "See, Squeeze, Decide",
    "text": "Convolution sees features, pooling squeezes the size, the fully-connected layer decides the class. Three words for the three layer types the exam lists.",
    "after": 8
   }
  ],
  "naija": [
   {
    "icon": "search",
    "title": "The market inspector's checklist",
    "text": "An inspector at Balogun market checks for fake goods. He does not look at the whole market at once; he examines one small block of stalls at a time (<b>local receptive field</b>). He uses the same checklist at every block (<b>parameter sharing</b>: one kernel, the same weights everywhere), and writes a score for each block on his map, which becomes the <b>feature map</b>. How many stalls he moves before the next check is the <b>stride</b>. To check the stalls on the edge properly, he imagines an empty row around the market: <b>zero padding</b>.",
    "after": 2
   },
   {
    "icon": "bars",
    "title": "The zonal WAEC summary",
    "text": "Head office receives scores from every school, arranged on a grid of districts. To make a smaller report, the zonal office groups the schools into 2×2 blocks and reports only the best score in each block (<b>max pooling</b>), or the block average (<b>average pooling</b>). The report is a quarter the size, but each subject still has its own sheet: the <b>channel count is unchanged</b>. Nobody is trained to do this; it is a fixed rule, which is why pooling has <b>no learnable parameters</b>.",
    "after": 6
   }
  ]
 },
 "3.7": {
  "tagline": "Networks with memory: an RNN carries a hidden state through time, and LSTM gates decide what to forget, store and output.",
  "glance": [
   {
    "icon": "clock",
    "title": "Recurrent memory",
    "text": "s_t = f(U·x_t + W·s_{t−1}) and o_t = g(V·s_t). The hidden state carries context from one time step to the next."
   },
   {
    "icon": "link",
    "title": "Shared weights",
    "text": "U, W and V are the same at every time step, just as a CNN kernel is shared across positions in an image."
   },
   {
    "icon": "flow",
    "title": "BPTT",
    "text": "Back-propagation through time: each memory cell combines two error signals, and a weight's gradient is the sum over all time steps; then SGD updates."
   },
   {
    "icon": "warning",
    "title": "Long-term memory fades",
    "text": "The longer the sequence, the more likely vanishing or exploding gradients become, so early information attenuates in a standard RNN."
   },
   {
    "icon": "key",
    "title": "LSTM gates",
    "text": "Forget, input and output gates are sigmoid switches (0 discard, 1 keep) around a cell state that is updated by addition."
   },
   {
    "icon": "chat",
    "title": "RNN types",
    "text": "Captioning is one-to-many, sentiment is many-to-one, translation is many-to-many delayed, tagging is many-to-many synchronized."
   }
  ],
  "flow": {
   "title": "One LSTM step",
   "steps": [
    "Forget gate f_t",
    "Input gate i_t",
    "Candidate C̃_t (tanh)",
    "Update cell C_t",
    "Output gate o_t",
    "h_t = o_t·tanh(C_t)"
   ]
  },
  "compare": {
   "title": "RNN types by input and output",
   "cols": [
    "Type",
    "Shape",
    "Example task"
   ],
   "rows": [
    [
     "One to one",
     "Single input → single output",
     "Image classification"
    ],
    [
     "One to many",
     "Single input → sequence",
     "Image captioning"
    ],
    [
     "Many to one",
     "Sequence → single output",
     "Sentiment analysis"
    ],
    [
     "Many to many (delayed)",
     "Sequence → sequence of different length",
     "Machine translation"
    ],
    [
     "Many to many (synchronized)",
     "One output per input step",
     "Part-of-speech tagging"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "FIO = Forget, Input, Output",
    "text": "The LSTM gates in order: first Forget what is stale, then Input what is new, then Output what is needed now. Between Input and Output, the cell state is updated.",
    "after": 4
   },
   {
    "type": "rhyme",
    "title": "Forget gate one, memory stays; forget gate zero, memory goes",
    "text": "A forget-gate value of 1 completely retains the old cell state; 0 completely discards it. Sigmoid gives 0 to 1 for gates; tanh gives −1 to 1 for candidates and outputs.",
    "after": 5
   },
   {
    "type": "number",
    "title": "1997 and times four",
    "text": "Hochreiter and Schmidhuber introduced the LSTM in 1997. With three gates plus a candidate, an LSTM layer has about four times the parameters of a simple RNN of the same size.",
    "after": 5
   },
   {
    "type": "chunking",
    "title": "Count the arrows",
    "text": "One picture, many words: captioning (one-to-many). Many words, one label: sentiment (many-to-one). Many words in, many words out later: translation. One tag per word: tagging.",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "speaker",
    "title": "Following a Nollywood series",
    "text": "You watch a four-part Nollywood epic. After each part your memory of the plot is updated with what you just saw: that memory is the <b>hidden state</b> s_t, built from the new scene x_t and the old memory s_{t−1}. You use the same brain and the same way of judging every part (<b>shared U, W, V</b>). But a small clue dropped in Part 1, the ring on the stranger's finger, is explained only in Part 4. By then the clue has been overwritten by fights and weddings. That is the standard RNN's weakness: <b>long-term memory attenuates</b>.",
    "after": 3
   },
   {
    "icon": "book",
    "title": "The civil-service file and its minute sheet",
    "text": "A ministry file travels from desk to desk: that file is the LSTM <b>cell state</b>, the conveyor belt through time. At each desk the officer first strikes out outdated minutes (<b>forget gate</b>, 0 erase, 1 keep). Then he decides which new minute is worth adding and writes it (<b>input gate</b> plus the tanh <b>candidate</b>). The file is updated by <i>adding</i> to it, not rewriting it, so old key facts can survive many desks. Finally he briefs the director on only the relevant part (<b>output gate</b>, h_t = o_t·tanh(C_t)).",
    "after": 4
   }
  ]
 },
 "3.8": {
  "tagline": "From one cramped context vector to attention everywhere: Seq2Seq, scaled dot-product attention and the Transformer.",
  "glance": [
   {
    "icon": "flow",
    "title": "Encoder–decoder",
    "text": "The encoder turns a variable-length input into a fixed-shape state; the decoder turns that state into a variable-length output."
   },
   {
    "icon": "warning",
    "title": "Seq2Seq limits",
    "text": "One fixed-length vector c loses information on long inputs, early words fade, RNN versions cannot compute in parallel, and inference is word by word."
   },
   {
    "icon": "search",
    "title": "Attention in three steps",
    "text": "Score the query against each key, turn the scores into weights with softmax, then take the weighted sum of the values."
   },
   {
    "icon": "grid",
    "title": "Scaled dot-product",
    "text": "Attention(Q, K, V) = softmax(QKᵀ/√d_k)·V. Dividing by √d_k keeps scores from growing with dimension and pushing softmax into saturation."
   },
   {
    "icon": "robot",
    "title": "The Transformer",
    "text": "Google, 2017, Attention Is All You Need. Self-attention only, no CNN or RNN, highly parallel, encoder–decoder with 6 encoder and 6 decoder layers."
   },
   {
    "icon": "layers",
    "title": "Multi-head and position",
    "text": "d_model 512 is split into 8 heads of 64. Positional encoding adds word order, which attention by itself ignores."
   }
  ],
  "flow": {
   "title": "Transformer encoder layer",
   "steps": [
    "Embedding + positional encoding",
    "Multi-head self-attention",
    "Add & Norm",
    "Feed forward",
    "Add & Norm"
   ]
  },
  "compare": {
   "title": "Seq2Seq versus Transformer",
   "cols": [
    "Aspect",
    "RNN Seq2Seq",
    "Transformer"
   ],
   "rows": [
    [
     "Year",
     "2014",
     "2017, Google"
    ],
    [
     "Core mechanism",
     "Recurrent steps",
     "Self-attention"
    ],
    [
     "Parallel computing",
     "No: step t waits for t − 1",
     "Yes"
    ],
    [
     "Long inputs",
     "Squeezed into one vector c",
     "Every position linked directly"
    ],
    [
     "Word order",
     "Built into the recurrence",
     "Added by positional encoding"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "BOS starts, EOS ends, 2014",
    "text": "The first EOS (end of sequence) token marks the end of the encoder input. The decoder starts from BOS (beginning of sequence) and stops when it produces the second EOS. Seq2Seq was proposed in 2014.",
    "after": 1
   },
   {
    "type": "acronym",
    "title": "QKV = Question, Key, Value",
    "text": "Query is your question, keys are the labels on the shelves, values are the contents you take away. Match question to labels, weight by match, collect the contents.",
    "after": 4
   },
   {
    "type": "chunking",
    "title": "Few, Fast, Fine",
    "text": "Attention's three advantages on the slide: fewer parameters, higher speed (parallel processing) and a better result (long-range memory). The cost: compute grows with the square of sequence length.",
    "after": 6
   },
   {
    "type": "number",
    "title": "512 = 8 × 64, stacked 6 and 6",
    "text": "The original Transformer: d_model 512, 8 heads of 64 dimensions each, 6 encoder layers and 6 decoder layers. The decoder adds masked multi-head attention and ends with Linear + Softmax.",
    "after": 9
   }
  ],
  "naija": [
   {
    "icon": "chat",
    "title": "The interpreter at the town meeting",
    "text": "At a town meeting the chief speaks for twenty minutes in Igbo. The interpreter must listen to everything (<b>encoder</b>), squeeze it into one small notebook page of fixed size (<b>context vector c</b>), then speak it out in English word by word (<b>decoder</b>). For a short greeting this works. For a long speech, the page is too small and the opening points are already faint: <b>information loss</b> and <b>early words fading</b>. He also cannot start the third sentence before finishing the second: <b>no parallelism</b>. Attention lets him look back at the full speech instead.",
    "after": 3
   },
   {
    "icon": "book",
    "title": "Research in the university library",
    "text": "A final-year student at the university library has a <b>query</b>: Nigerian fintech regulation. Every book has a catalogue label (<b>key</b>) and contents (<b>value</b>). She compares her query with each label to get a relevance score (<b>Q·Kᵀ</b>), scaled so that very long labels do not dominate (<b>÷√d_k</b>). She turns the scores into shares of her reading time that add up to 1 (<b>softmax</b>): banking law books get most, the cookbook nearly none. Her final notes are the time-weighted blend of contents: the <b>weighted sum of values</b>.",
    "after": 5
   },
   {
    "icon": "users",
    "title": "The owambe where every guest looks around",
    "text": "At an owambe, each guest glances at every other guest at once to work out who belongs with whom: whose wife is in the matching aso-ebi, which uncle is the celebrant's. That is <b>self-attention</b>: Q, K and V all come from the same crowd, and every pair is related directly no matter how far apart they sit. It happens in parallel, unlike a danfo queue where each person waits for the one before (<b>RNN</b>). Because a glance alone ignores order, the usher gives everyone a seat number: <b>positional encoding</b>.",
    "after": 8
   }
  ]
 },
 "3.9": {
  "tagline": "Encoder for understanding, decoder for generation, experts for scale: BERT, GPT and mixture of experts.",
  "glance": [
   {
    "icon": "globe",
    "title": "Foundation models",
    "text": "GPT series, LLaMA and GLM: trained on massive data and compute, strong at generation and generalization, adapted quickly to new tasks by fine-tuning."
   },
   {
    "icon": "layers",
    "title": "Three Transformer families",
    "text": "Encoder-only (BERT) for understanding, decoder-only (GPT, LLaMA) for generation, encoder–decoder (T5, original Transformer) for translation and summarization."
   },
   {
    "icon": "chat",
    "title": "GPT",
    "text": "OpenAI, 2018. Decoder blocks only, with masked self-attention and no cross-attention. Autoregressive: each token is predicted from the tokens before it."
   },
   {
    "icon": "book",
    "title": "BERT",
    "text": "Google, 2018. Bidirectional encoder with 340 million parameters, trained on 3.3 billion words of plain text and Wikipedia."
   },
   {
    "icon": "network",
    "title": "Mixture of experts",
    "text": "A gating network sends each token to its top-k experts. Capacity grows without a proportional rise in compute per token."
   },
   {
    "icon": "puzzle",
    "title": "One model, many tasks",
    "text": "Multi-domain task processing replaces one model per task with a single comprehensive model that serves tasks A to N."
   }
  ],
  "flow": {
   "title": "MoE routing for one token",
   "steps": [
    "Token arrives",
    "Gate scores experts",
    "Softmax into weights",
    "Keep top-k experts",
    "Combine weighted outputs"
   ]
  },
  "compare": {
   "title": "BERT versus GPT",
   "cols": [
    "Aspect",
    "BERT",
    "GPT"
   ],
   "rows": [
    [
     "Transformer part",
     "Encoder stack",
     "Decoder stack, no cross-attention"
    ],
    [
     "Context direction",
     "Bidirectional",
     "Left to right"
    ],
    [
     "Pre-training",
     "Masked LM + next sentence prediction",
     "Next-token prediction"
    ],
    [
     "Best at",
     "Understanding tasks",
     "Generation tasks"
    ],
    [
     "Developer",
     "Google, 2018",
     "OpenAI, 2018 (GPT-1)"
    ]
   ]
  },
  "hooks": [
   {
    "type": "visual",
    "title": "Fill the gap versus finish the sentence",
    "text": "Encoder-only models fill a blank using words on both sides. Decoder-only models see only the left side and write the next word. Encoder–decoder models read one sequence and write another.",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "GPT-1 decoder = Transformer decoder minus cross-attention",
    "text": "GPT-1 keeps masked multi-head self-attention and feed forward, each with Add & Norm, but drops the encoder–decoder attention because there is no encoder. It stacks 12 layers.",
    "after": 2
   },
   {
    "type": "number",
    "title": "BERT: 340 million and 3.3 billion",
    "text": "BERT-Large has 340 million parameters and was trained on 3.3 billion words of plain text and Wikipedia, released by Google in 2018. BERT-Base has about 110 million.",
    "after": 3
   },
   {
    "type": "acronym",
    "title": "B for Bidirectional, G for Generation",
    "text": "BERT: B for Bidirectional, built on the encoder. GPT: G for Generation, built on the decoder. Bidirectional here means full self-attention, not two RNNs.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "The cloze test and the scriptwriter",
    "text": "In the WAEC English cloze test you fill a gap by reading the words before <i>and</i> after it. That is <b>BERT</b>: an encoder trained with a <b>masked language model</b>, looking both ways, strong at understanding. A Nollywood scriptwriter writing the next line can only build on what has already been said; she cannot peek at lines not yet written. That is <b>GPT</b>: a decoder with masked attention, <b>autoregressive</b>, predicting the next token from previous tokens, strong at generation. Same Transformer blocks, two different directions of sight.",
    "after": 4
   },
   {
    "icon": "hospital",
    "title": "Triage at the teaching hospital",
    "text": "A teaching hospital has many specialists: cardiology, paediatrics, orthopaedics. Every patient (<b>token</b>) first meets the triage nurse (<b>gating network</b>), who scores which specialists fit and sends the patient to only the top one or two (<b>top-k routing</b>). The hospital can add more specialists and treat more kinds of illness (<b>more capacity</b>), yet each patient uses only a couple of doctors' time (<b>compute per token stays modest</b>). The final treatment plan blends the chosen specialists' opinions by the nurse's weights. That is <b>mixture of experts</b>.",
    "after": 6
   }
  ]
 }
});
