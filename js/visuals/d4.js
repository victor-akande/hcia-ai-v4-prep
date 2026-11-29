window.VISUALS = window.VISUALS || {};
Object.assign(window.VISUALS, {
 "4.1": {
  "tagline": "What a framework does for you: from data pre-processing to deployment, with gradients, graphs and memory handled automatically.",
  "glance": [
   {
    "icon": "gear",
    "title": "Five core functions",
    "text": "Data pre-processing, development APIs, debugging and tuning, compiling and execution, inference deployment, in that order."
   },
   {
    "icon": "flow",
    "title": "Development process",
    "text": "Preparations, model development, training evaluation and inference deployment, with an iterative optimization loop from evaluation back to development."
   },
   {
    "icon": "code",
    "title": "You write the forward pass",
    "text": "The developer writes the model structure and forward computation; the framework generates the backward computation automatically."
   },
   {
    "icon": "network",
    "title": "Tensor and graph",
    "text": "The framework expresses models through the tensor, converts them to computational graphs, optimizes and schedules them, and manages memory."
   },
   {
    "icon": "cloud",
    "title": "Large-model support",
    "text": "Distributed training, model segmentation and distributed policies split big models across devices; inference deployment tools deliver them."
   }
  ],
  "flow": {
   "title": "Behind the front end",
   "steps": [
    "Convert to graph",
    "Graph optimization",
    "Scheduling and execution",
    "Memory management",
    "Hardware-based training"
   ]
  },
  "compare": {
   "title": "The model development process",
   "cols": [
    "Stage",
    "Steps"
   ],
   "rows": [
    [
     "Preparations",
     "Data preparation and processing"
    ],
    [
     "Model development",
     "Model building; model debugging"
    ],
    [
     "Training evaluation",
     "Model training; accuracy evaluation"
    ],
    [
     "Inference deployment",
     "Model conversion; inference deployment"
    ]
   ]
  },
  "hooks": [
   {
    "type": "acronym",
    "title": "D-A-D-C-I: DAD, see I",
    "text": "Data pre-processing, APIs, Debugging and tuning, Compiling and execution, Inference deployment. The order follows a model's life: prepare data, write it, debug it, run it fast, deploy it.",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "You write forward, the framework writes backward",
    "text": "Developers write the structure and the forward computation. Gradients, graph optimization, scheduling and memory management are the framework's job, done automatically.",
    "after": 3
   },
   {
    "type": "number",
    "title": "7 billion × 2 bytes = 14 GB",
    "text": "A 7-billion-parameter model in 16-bit format needs about 14 GB just for weights. Add gradients and Adam's two extra values per parameter and one device is not enough: hence distributed training.",
    "after": 5
   },
   {
    "type": "contrast",
    "title": "Frameworks are software, CUDA is a platform",
    "text": "PyTorch and TensorFlow are frameworks, not hardware. CUDA is NVIDIA's parallel computing platform and programming model. Hardware means CPUs, GPUs and NPUs.",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "The owambe event planner",
    "text": "You tell the event planner what you want: the menu, the seating plan, the order of the programme. That is your <b>model structure and forward computation</b>. The planner handles the rest. Buying and washing foodstuff is <b>data pre-processing</b>; ready-made packages you can pick from are the <b>development APIs</b>; the tasting session is <b>debugging and tuning</b>; cooking in giant pots with many caterers is <b>compiling and execution</b>; serving guests at the hall is <b>inference deployment</b>. Reusing the same chairs for different sessions is like the framework's <b>memory management</b>.",
    "after": 1
   },
   {
    "icon": "factory",
    "title": "Too much crude for one tank",
    "text": "A refinery receives more crude than any single tank can hold, so the load is split across many tanks and units that work together. Training a large model is the same: a 7-billion-parameter model, its gradients and its optimizer state exceed one GPU's memory. The framework splits the model itself across devices (<b>model segmentation</b>) and decides how to share data and computation (<b>distributed policies</b>). Without these framework features, large-model training would simply not fit, which is why Huawei lists them under training support.",
    "after": 5
   }
  ]
 },
 "4.2": {
  "tagline": "Know your frameworks: PyTorch from Meta, TensorFlow and JAX from Google, and what each one is best at.",
  "glance": [
   {
    "icon": "code",
    "title": "PyTorch",
    "text": "Released by Meta and based on Torch, which used the niche language Lua. Python first, dynamic graphs by default; popular for foundation models."
   },
   {
    "icon": "globe",
    "title": "TensorFlow",
    "text": "Google's end-to-end open-source platform, main version 2.x, with high-level Keras APIs and a Distribution Strategy API that leaves the model definition unchanged."
   },
   {
    "icon": "phone",
    "title": "TensorFlow deployment family",
    "text": "TensorFlow.js for browsers and Node.js, TensorFlow Lite for mobile and IoT inference, TFX for managing production pipelines."
   },
   {
    "icon": "rocket",
    "title": "JAX",
    "text": "Google's numerical library: NumPy-like APIs plus Autograd plus the XLA compiler, on CPUs, GPUs and TPUs. Functional style; weak ecosystem."
   },
   {
    "icon": "layers",
    "title": "Six on the slide",
    "text": "TensorFlow, PaddlePaddle, PyTorch, JAX, MXNet and OneFlow. PaddlePaddle comes from Baidu; MXNet is an Apache project; OneFlow targets distributed training."
   }
  ],
  "flow": {
   "title": "How PyTorch came to be",
   "steps": [
    "Torch tensor library",
    "Lua limits adoption",
    "Meta releases PyTorch",
    "Foundation model favourite"
   ]
  },
  "compare": {
   "title": "The main frameworks",
   "cols": [
    "Aspect",
    "PyTorch",
    "TensorFlow 2.x",
    "JAX"
   ],
   "rows": [
    [
     "Developer",
     "Meta",
     "Google",
     "Google"
    ],
    [
     "Default execution",
     "Dynamic graph",
     "Eager; static via tf.function",
     "Functional; compiled with jit"
    ],
    [
     "Image layout",
     "NCHW",
     "NHWC",
     "Library-dependent"
    ],
    [
     "Strength",
     "Python first, easy debugging",
     "Keras, deployment tools",
     "XLA speed, composable transforms"
    ],
    [
     "Weakness",
     "Harder to optimize fully",
     "TF 1.x style hard to debug",
     "Smaller ecosystem"
    ]
   ]
  },
  "hooks": [
   {
    "type": "chunking",
    "title": "Meta has one, Google has two",
    "text": "PyTorch belongs to Meta. TensorFlow and JAX both come from Google. Add Baidu for PaddlePaddle and you have the organization questions covered.",
    "after": 0
   },
   {
    "type": "story",
    "title": "Torch spoke Lua, so few listened",
    "text": "Torch was a flexible, NumPy-like tensor library, but it spoke Lua, a niche language, so few developers used it. Meta rebuilt the idea in Python and called it PyTorch.",
    "after": 1
   },
   {
    "type": "acronym",
    "title": "P-D-E-E",
    "text": "PyTorch's four characteristics: Python first, Dynamic neural network, Easy debugging, Ecosystem. The dynamic graph is the default and is what makes debugging easy.",
    "after": 2
   },
   {
    "type": "acronym",
    "title": "JAX = N + A + X",
    "text": "NumPy-like APIs, Autograd for automatic differentiation, XLA for compilation. Three ingredients, running on CPU, GPU and TPU. Its stated disadvantage: a weak community ecosystem.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "car",
    "title": "Okada, BRT and the sports car",
    "text": "Choosing a framework is like choosing transport in Lagos. <b>PyTorch</b> is the okada: you change route at any junction (dynamic graph) and can stop anywhere to check where you are (easy debugging), which is why researchers love it. <b>TensorFlow</b> is the BRT system: planned lanes, timetables and stations everywhere, with feeder services for phones (TF Lite), browsers (TF.js) and depot management (TFX). <b>JAX</b> is a finely tuned sports car with an XLA engine: very fast, but few mechanics know it, the weak ecosystem.",
    "after": 5
   },
   {
    "icon": "phone",
    "title": "The fintech app and the research lab",
    "text": "A fintech in Yaba wants its fraud model to run inside its Android app, offline, on cheap phones. That points to <b>TensorFlow Lite</b>, built for mobile and IoT inference. Its web dashboard, which scores transactions in the browser, suits <b>TensorFlow.js</b>. Meanwhile a university lab testing a new attention idea, changing the model daily and printing intermediate tensors, fits <b>PyTorch</b> with its dynamic graphs. If the fintech later trains across several GPUs, the <b>Distribution Strategy API</b> lets it scale without rewriting the model definition.",
    "after": 3
   }
  ]
 },
 "4.3": {
  "tagline": "Everything is a tensor: ranks, attributes, data types, image layouts and the file formats that carry trained models.",
  "glance": [
   {
    "icon": "grid",
    "title": "The tensor",
    "text": "A multidimensional array and the most basic data structure in a framework. Order 0 is a scalar, order 1 a vector, order 2 a matrix."
   },
   {
    "icon": "key",
    "title": "Five attributes",
    "text": "Shape, rank or dimension, data type, storage position (device, such as NPU or GPU) and name."
   },
   {
    "icon": "chip",
    "title": "Data types",
    "text": "Numeric types such as float32 (4 bytes), float16 and bf16 (2 bytes) and int8 (1 byte), plus bool and complex."
   },
   {
    "icon": "layers",
    "title": "NCHW versus NHWC",
    "text": "PyTorch receives images as [N, C, H, W] by default; TensorFlow as [N, H, W, C]. Sequences are [batch, sequence length, feature length]."
   },
   {
    "icon": "database",
    "title": "TFRecord",
    "text": "Serializes a large dataset into linearly readable files with an index, which reduces disk and network I/O overhead."
   },
   {
    "icon": "stack",
    "title": "Model files",
    "text": ".ckpt resumes training, .onnx moves models between frameworks or to TensorRT, .bin is generic binary, .pt or .pth is PyTorch's own format."
   }
  ],
  "flow": {
   "title": "From dataset to model file",
   "steps": [
    "Load the dataset",
    "Transform into tensors",
    "Batch as NCHW",
    "Train the model",
    "Save a model file"
   ]
  },
  "compare": {
   "title": "Model file formats",
   "cols": [
    "Format",
    "What it holds",
    "Typical scenario"
   ],
   "rows": [
    [
     ".ckpt",
     "Protocol Buffers; all parameter values by default",
     "Resume interrupted training or fine-tune"
    ],
    [
     ".onnx",
     "General expression of ML models",
     "Migrate between frameworks; TensorRT inference"
    ],
    [
     ".bin",
     "Common binary format",
     "Generic saving and loading of models and data"
    ],
    [
     ".pt / .pth",
     "PyTorch structure and parameters",
     "Save best model; load for deployment"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "0, 1, 2 = scalar, vector, matrix",
    "text": "Order counts axes, not elements. A tensor of shape [3, 4] has rank 2 and 12 elements. A batch of images in PyTorch is rank 4.",
    "after": 0
   },
   {
    "type": "acronym",
    "title": "Sweet Rice, Dodo, Dundun, Nkwobi",
    "text": "The five tensor attributes: Shape, Rank (dimension), Dtype, Device (storage position) and Name. Order the plate and you have the list.",
    "after": 1
   },
   {
    "type": "contrast",
    "title": "PyTorch puts C up front; TensorFlow saves C for last",
    "text": "PyTorch default NCHW: channels right after the batch. TensorFlow default NHWC: channels at the end. permute converts between them.",
    "after": 4
   },
   {
    "type": "chunking",
    "title": "Checkpoint to continue, ONNX to travel",
    "text": ".ckpt is for continuing training. .onnx is for travelling to another framework or to TensorRT. .pt and .pth stay at home in PyTorch. .bin is the generic binary box.",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "grid",
    "title": "Eggs from the poultry farm",
    "text": "One egg on its own is a <b>scalar</b> (order 0). A single row of eggs is a <b>vector</b> (order 1). A full tray of 5 by 6 eggs is a <b>matrix</b> (order 2). A stack of trays is a 3-D tensor, and a pickup carrying several stacks to Mile 12 is a 4-D tensor: a batch, like [N, C, H, W] for images. The number of eggs is the element count, but the <b>order</b> is just how many directions you count in. Two trays of 30 eggs are still order-2 objects.",
    "after": 0
   },
   {
    "icon": "database",
    "title": "Sealed bags of exam scripts",
    "text": "After a national exam, millions of loose answer sheets must reach the marking centre. Moving them sheet by sheet would take forever. Instead they are packed into numbered sealed bags, each with a manifest (<b>index</b>), and carried in a few long trips. That is <b>TFRecord</b>: serializing many small files into a few large, linearly readable files. The markers open 200 bags instead of 2 million envelopes, so <b>disk and network I/O</b> fall sharply, just as with the hospital's packed X-ray shards in the lesson.",
    "after": 5
   }
  ]
 },
 "4.4": {
  "tagline": "Nodes are operations, edges carry data: static graphs plan ahead for speed, dynamic graphs run as you go for easy debugging.",
  "glance": [
   {
    "icon": "network",
    "title": "Computational graph",
    "text": "Nodes are operations such as add, multiply or activation; edges carry data. It speeds automatic differentiation and exposes parallelism and optimization points."
   },
   {
    "icon": "link",
    "title": "Tensors and operators",
    "text": "A graph contains tensors (data) and operators (operations) joined by directed edges, forming a DAG. Slide example: Y = sigmoid(X·W)."
   },
   {
    "icon": "rocket",
    "title": "Static graph",
    "text": "Built first, then executed. Highly optimizable, deployment-friendly and portable, but harder to code and less intuitive to debug."
   },
   {
    "icon": "bulb",
    "title": "Dynamic graph",
    "text": "Built while running. Instant execution, flexible control flow, easy debugging and research-friendly, at the cost of runtime overhead and less optimization."
   },
   {
    "icon": "gear",
    "title": "Framework defaults",
    "text": "PyTorch is dynamic by default, with torch.jit for static. TensorFlow 1.x is static by default. TensorFlow 2.x is dynamic, with tf.function for static."
   },
   {
    "icon": "clock",
    "title": "The slide benchmark",
    "text": "1,000 matrix multiplications took 1.2873 s in dynamic mode and 0.3214 s as a static graph, about four times faster."
   }
  ],
  "flow": {
   "title": "From code to chip",
   "steps": [
    "Front-end Python code",
    "Graph IR (DAG)",
    "Autodiff and optimization",
    "Hardware execution"
   ]
  },
  "compare": {
   "title": "Static versus dynamic graphs",
   "cols": [
    "Aspect",
    "Static graph",
    "Dynamic graph"
   ],
   "rows": [
    [
     "When built",
     "Before running",
     "During running"
    ],
    [
     "Strength",
     "Optimization, speed, deployment, portability",
     "Flexibility, easy debugging, intuitive"
    ],
    [
     "Weakness",
     "Hard to code and debug",
     "Runtime overhead, less optimization"
    ],
    [
     "Where you meet it",
     "TF 1.x, tf.function, torch.jit",
     "PyTorch default, TF 2.x eager"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "Static: define, then run. Dynamic: define by running.",
    "text": "A static graph is drawn completely before any data flows, so the compiler can optimize it. A dynamic graph is drawn line by line as the code executes, so you can stop and inspect it.",
    "after": 3
   },
   {
    "type": "chunking",
    "title": "Placeholder, Session, feed_dict",
    "text": "The TensorFlow 1.x static trio: tf.placeholder declares the input, tf.Session runs the graph, feed_dict supplies the data at run time.",
    "after": 5
   },
   {
    "type": "contrast",
    "title": "PyTorch says jit; TensorFlow says function",
    "text": "To turn dynamic into static: torch.jit.trace or torch.jit.script in PyTorch, @tf.function in TensorFlow 2.x. tf.enable_eager_execution() belongs to TensorFlow 1.x.",
    "after": 6
   },
   {
    "type": "number",
    "title": "1.29 versus 0.32 seconds",
    "text": "On the slide, 1,000 matmuls took 1.2873 s dynamically and 0.3214 s statically: roughly four times faster for the static graph."
   }
  ],
  "naija": [
   {
    "icon": "home",
    "title": "The jollof recipe as a graph",
    "text": "Write your jollof recipe as boxes and arrows. Ingredients such as tomatoes, pepper and rice are <b>tensors</b>; each step (blend, fry, boil, stir) is an <b>operator</b>; arrows show what feeds into what, never looping back: a <b>directed acyclic graph</b>. If the pot comes out too salty, you trace the arrows backwards to find which step caused it, multiplying the blame step by step: that is <b>automatic differentiation</b> on the graph. The drawing also shows that frying the chicken and parboiling the rice do not depend on each other, so two cooks can do them <b>in parallel</b>.",
    "after": 1
   },
   {
    "icon": "car",
    "title": "The BRT timetable versus the okada",
    "text": "The BRT route and timetable are planned before the day begins: that is a <b>static graph</b>, built first and then executed. Because everything is fixed, planners can optimize lanes and schedules, so it runs fast and can be copied to another city (<b>portable, deployment-friendly</b>). But changing a route means going back to planning, and finding a problem mid-route is hard. An okada decides each turn as he rides: a <b>dynamic graph</b>, built while running. You can stop him anywhere to check (<b>easy debugging</b>) and he handles any street (<b>flexible</b>), but overall he is slower to optimize.",
    "after": 3
   }
  ]
 },
 "4.5": {
  "tagline": "PyTorch's toolbox: which module does what, what torchvision offers, and how Dataset and DataLoader feed batches to a model.",
  "glance": [
   {
    "icon": "code",
    "title": "Core modules",
    "text": "torch for tensors, torch.nn for layers, losses and activations, torch.optim for optimizers, torch.autograd for gradients in backpropagation."
   },
   {
    "icon": "link",
    "title": "Speed and exchange",
    "text": "torch.jit converts dynamic graphs to static ones; torch.onnx exports to and loads from ONNX for exchange with other frameworks."
   },
   {
    "icon": "eye",
    "title": "torchvision",
    "text": "Four parts: datasets (MNIST, CIFAR, ImageNet, COCO), transforms (augmentation), models (AlexNet, VGG, ResNet, Inception, DenseNet, SqueezeNet) and utils."
   },
   {
    "icon": "database",
    "title": "Dataset and DataLoader",
    "text": "A custom Dataset overrides __init__, __len__ and __getitem__. A DataLoader takes that Dataset and batches, shuffles and loads in multiple processes."
   },
   {
    "icon": "chart",
    "title": "Batches per epoch",
    "text": "Round up samples divided by batch_size. CIFAR-10's 50,000 training images with batch 64 give 782 batches, or 781 with drop_last=True."
   },
   {
    "icon": "filter",
    "title": "ImageFolder",
    "text": "Treats each sub-folder as one class; folder names are sorted alphabetically into indices, such as daisy 0 and dandelion 1."
   }
  ],
  "flow": {
   "title": "The data pipeline",
   "steps": [
    "Files on disk",
    "Dataset __getitem__",
    "Transforms applied",
    "DataLoader batches",
    "Model forward pass"
   ]
  },
  "compare": {
   "title": "PyTorch modules and their jobs",
   "cols": [
    "Module",
    "Function"
   ],
   "rows": [
    [
     "torch.nn",
     "Layers, loss functions, activation functions"
    ],
    [
     "torch.autograd",
     "Automatic differentiation for backpropagation"
    ],
    [
     "torch.optim",
     "Optimizers such as SGD and Adam"
    ],
    [
     "torch.utils.data",
     "Data loading tools: Dataset, DataLoader"
    ],
    [
     "torch.device",
     "Choose CPU or GPU for tensors and models"
    ],
    [
     "torch.jit",
     "Convert dynamic graphs to static graphs"
    ],
    [
     "torch.onnx",
     "Export to and load from ONNX"
    ]
   ]
  },
  "hooks": [
   {
    "type": "chunking",
    "title": "torchvision has four drawers",
    "text": "Datasets (ready-made data), transforms (augmentation and pre-processing), models (pre-trained networks) and utils (visualizing results). Name the drawer, then the item in it.",
    "after": 1
   },
   {
    "type": "acronym",
    "title": "I Like Gala: Init, Len, Getitem",
    "text": "A custom Dataset overrides three methods: __init__ stores paths and labels, __len__ returns the sample count, __getitem__ returns one sample for an index.",
    "after": 2
   },
   {
    "type": "contrast",
    "title": "len(loader) counts batches; len(dataset) counts samples",
    "text": "MNIST with batch 64: len(dataset) is 60,000 but len(loader) is 938. Mixing them up gives wrong averages for loss and accuracy.",
    "after": 3
   },
   {
    "type": "number",
    "title": "CIFAR: 60,000 = 10 × 6,000 = 100 × 600",
    "text": "Both CIFAR sets hold 60,000 colour images of 32 × 32. CIFAR-10 has 10 classes of 6,000; CIFAR-100 has 100 classes of 600.",
    "after": 4
   }
  ],
  "naija": [
   {
    "icon": "users",
    "title": "Mama Put's kitchen and her server",
    "text": "Mama Put's recipe book is the <b>Dataset</b>: it says how many plates the pot can serve (<b>__len__</b>) and exactly how to dish plate number 37, rice, stew and one piece of meat (<b>__getitem__</b>), applying garnish on the way out (<b>transform</b>). Her server is the <b>DataLoader</b>: he carries plates in trays of eight (<b>batch_size</b>), serves customers in a random order so nobody always eats first (<b>shuffle</b>), and when it is busy, several helpers dish at once (<b>multi-process loading</b>). The server cannot work without the recipe book: a DataLoader needs a Dataset.",
    "after": 2
   },
   {
    "icon": "bank",
    "title": "Departments in a bank head office",
    "text": "Think of PyTorch as a bank head office. <b>torch.nn</b> is the branch design unit that builds counters and processes (layers, losses, activations). <b>torch.autograd</b> is reconciliation, tracing every discrepancy back to its source (gradients). <b>torch.optim</b> is the performance unit that adjusts operations after each review (optimizers). <b>torch.utils.data</b> is cash logistics, bringing notes in batches. <b>torch.device</b> decides which branch handles the work (CPU or GPU). <b>torch.onnx</b> is the correspondent-banking desk that exchanges with other banks (frameworks).",
    "after": 0
   }
  ]
 },
 "4.6": {
  "tagline": "Building and training in PyTorch: nn.Module, the core layers, losses, optimizer defaults and the five-step training loop.",
  "glance": [
   {
    "icon": "code",
    "title": "nn.Module",
    "text": "Base class of all networks. Define layers in __init__ and computation in forward; backward is generated automatically. Call net(x), not net.forward(x)."
   },
   {
    "icon": "grid",
    "title": "nn.Conv2d",
    "text": "Output size ⌊(H + 2p − k)/s⌋ + 1; weight shape [out, in, kH, kW]; parameters out·in·kH·kW + out."
   },
   {
    "icon": "filter",
    "title": "Pooling layers",
    "text": "MaxPool2d's stride defaults to kernel_size. Pooling has no learnable parameters and does not change the number of channels."
   },
   {
    "icon": "clock",
    "title": "nn.RNN",
    "text": "nonlinearity defaults to tanh and batch_first to False, so input is [seq_len, batch, input_size] unless batch_first=True."
   },
   {
    "icon": "target",
    "title": "Loss functions",
    "text": "CrossEntropyLoss combines LogSoftmax and NLLLoss and expects raw logits. All the listed losses default to reduction='mean'."
   },
   {
    "icon": "gear",
    "title": "Optimizer defaults",
    "text": "Adam: lr 0.001, betas (0.9, 0.999), eps 1e-08. AdamW adds weight_decay 0.01. Adagrad: lr 0.01, eps 1e-10. RMSprop alpha 0.99."
   }
  ],
  "flow": {
   "title": "The training loop, in order",
   "steps": [
    "optimizer.zero_grad()",
    "Forward: model(inputs)",
    "loss = criterion(...)",
    "loss.backward()",
    "optimizer.step()"
   ]
  },
  "compare": {
   "title": "Loss functions in torch.nn",
   "cols": [
    "Loss",
    "Constructor",
    "Use"
   ],
   "rows": [
    [
     "L1 (mean absolute error)",
     "nn.L1Loss",
     "Average absolute difference"
    ],
    [
     "Mean squared error",
     "nn.MSELoss",
     "Regression"
    ],
    [
     "Cross-entropy",
     "nn.CrossEntropyLoss",
     "Multiclass; takes logits and class indices"
    ],
    [
     "Binary cross-entropy",
     "nn.BCELoss",
     "Binary; takes predicted probabilities"
    ],
    [
     "CTC",
     "nn.CTCLoss",
     "Unaligned sequences such as speech"
    ]
   ]
  },
  "hooks": [
   {
    "type": "rhyme",
    "title": "Stride left blank? It copies the kernel.",
    "text": "nn.MaxPool2d(2) means window 2 and stride 2, because stride=None defaults to kernel_size. On [64, 6, 28, 28] it gives [64, 6, 14, 14].",
    "after": 2
   },
   {
    "type": "contrast",
    "title": "nn.ReLU() is a layer; F.relu(x) is a call",
    "text": "torch.nn gives classes you instantiate and then call; torch.nn.functional gives functions you apply directly. LeakyReLU's default negative_slope is 0.01 in both forms.",
    "after": 4
   },
   {
    "type": "number",
    "title": "Adam 0.001, 0.9, 0.999, 1e-08",
    "text": "Adam and AdamW share lr 0.001, betas (0.9, 0.999) and eps 1e-08. Only weight_decay differs: 0 for Adam, 0.01 for AdamW.",
    "after": 6
   },
   {
    "type": "acronym",
    "title": "Zainab Fries Lovely Bean Snacks",
    "text": "Zero_grad, Forward, Loss, Backward, Step. Forget zero_grad and PyTorch keeps adding new gradients to old ones in .grad.",
    "after": 7
   }
  ],
  "naija": [
   {
    "icon": "money",
    "title": "Setting up a POS business",
    "text": "A POS agent buys the terminal, opens the float account and registers the business once, on day one. That is <b>__init__</b>: creating the layers and their parameters. For every customer she then follows the same steps: insert card, enter amount, PIN, hand over cash. That is <b>forward</b>: how an input becomes an output. She does not buy a new terminal per customer. The bank's system writes the reverse audit trail automatically, just as PyTorch generates the <b>backward computation</b>. And she serves a customer by calling the whole service, net(x), not one step by hand.",
    "after": 0
   },
   {
    "icon": "users",
    "title": "One round of the jollof competition",
    "text": "Each round in a jollof cook-off follows a fixed order. First the cook wipes last round's tasting notes off the board (<b>zero_grad</b>); if she forgets, old and new comments pile up and mislead her, exactly as PyTorch accumulates gradients. She cooks a pot (<b>forward pass</b>). The judges score it against the ideal (<b>loss</b>). She traces which ingredient caused each complaint (<b>backward</b>). Then she adjusts the recipe a little (<b>optimizer.step</b>). Repeat for every round, every epoch.",
    "after": 7
   }
  ]
 },
 "4.7": {
  "tagline": "The classic case study end to end: LeNet's layers and shapes, MNIST loading, the training loop, testing and saving.",
  "glance": [
   {
    "icon": "layers",
    "title": "LeNet layers",
    "text": "conv1 (1→6, 5×5, padding 2), pool, conv2 (6→16, 5×5), pool, then fully connected layers 400 → 120 → 84 → 10."
   },
   {
    "icon": "grid",
    "title": "Shape trace",
    "text": "28×28×1 → 28×28×6 → 14×14×6 → 10×10×16 → 5×5×16 → flatten to 400 → 120 → 84 → 10 logits."
   },
   {
    "icon": "chart",
    "title": "Parameter count",
    "text": "LeNet has 61,706 parameters, and fc1 alone holds 48,120 of them: the fully-connected layers dominate the total."
   },
   {
    "icon": "filter",
    "title": "Pre-processing",
    "text": "ToTensor scales pixels to [0, 1] in C×H×W order; Normalize((0.1307,), (0.3081,)) applies the MNIST mean and standard deviation."
   },
   {
    "icon": "gear",
    "title": "Training setup",
    "text": "Batch 64 with shuffle for training, batch 1000 without shuffle for testing. SGD lr 0.01, momentum 0.9, CrossEntropyLoss, 10 epochs."
   },
   {
    "icon": "lock",
    "title": "Save and load",
    "text": "torch.save(net.state_dict(), path) stores the parameters. To load, create LeNet(), call load_state_dict, then switch to eval()."
   }
  ],
  "flow": {
   "title": "LeNet forward pass",
   "steps": [
    "Conv1 + ReLU",
    "Average pool",
    "Conv2 + sigmoid",
    "Average pool",
    "Flatten to 400",
    "fc1, fc2, fc3"
   ]
  },
  "compare": {
   "title": "LeNet shape calculations",
   "cols": [
    "Stage",
    "Calculation",
    "Output"
   ],
   "rows": [
    [
     "Conv1",
     "(28 + 4 − 5)/1 + 1 = 28",
     "28 × 28 × 6"
    ],
    [
     "Pool",
     "(28 − 2)/2 + 1 = 14",
     "14 × 14 × 6"
    ],
    [
     "Conv2",
     "(14 − 5)/1 + 1 = 10",
     "10 × 10 × 16"
    ],
    [
     "Pool",
     "(10 − 2)/2 + 1 = 5",
     "5 × 5 × 16"
    ],
    [
     "Flatten",
     "16 × 5 × 5",
     "400 values per image"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "6, 16, 120, 84, 10",
    "text": "LeNet's widths in order: 6 and 16 feature maps from the two convolutions, then 120, 84 and 10 units in the fully-connected layers. Ten outputs for digits 0 to 9.",
    "after": 1
   },
   {
    "type": "number",
    "title": "MNIST's numbers: 0.1307 and 0.3081",
    "text": "Normalize uses mean 0.1307 and standard deviation 0.3081. MNIST has 60,000 training and 10,000 test grayscale images of 28 × 28.",
    "after": 3
   },
   {
    "type": "rhyme",
    "title": "eval and no_grad before you grade",
    "text": "For testing, call net.eval() and wrap the loop in torch.no_grad(). torch.max(outputs, 1) returns the index of the largest logit, which is the predicted digit.",
    "after": 5
   },
   {
    "type": "contrast",
    "title": "state_dict needs the blueprint",
    "text": "Method 1 saves only the parameters, so you must build LeNet() before loading. Method 2 pickles the whole model object, which ties the file to your class code.",
    "after": 6
   }
  ],
  "naija": [
   {
    "icon": "book",
    "title": "Marking the NECO scripts",
    "text": "Once examiners start marking, the marking scheme is frozen: nobody rewrites it while scripts are being graded. That is testing with <b>torch.no_grad()</b> and <b>net.eval()</b>: the model's weights stay fixed. For each multiple-choice question the examiner records the option with the strongest evidence, like <b>torch.max(outputs, 1)</b> picking the largest logit. A softmax is not needed, because it would not change which option is highest. If 9,870 of 10,000 scripts match the key, accuracy is <b>98.70%</b>.",
    "after": 5
   },
   {
    "icon": "home",
    "title": "Moving house with a furniture list",
    "text": "When you relocate from Ibadan to Abuja, you can send just a numbered list of your furniture and where each piece sits. That is the <b>state_dict</b>: parameters only, light and flexible. But on arrival you first need a flat with the same layout, which is why you create <b>LeNet()</b> before calling <b>load_state_dict</b>. Alternatively you can ship the whole flat in a container, layout and furniture together: <b>saving the entire model</b>. It is convenient but heavy, and it only opens if the receiving end has the same class code.",
    "after": 6
   }
  ]
 },
 "4.8": {
  "tagline": "From requirement to phone: the AI application process, ResNet-50 flower classification, deployment and model compression.",
  "glance": [
   {
    "icon": "flow",
    "title": "Development process",
    "text": "Requirement analysis, environment setup, data preparation, model building and training, then application deployment and model prediction."
   },
   {
    "icon": "eye",
    "title": "Flower case study",
    "text": "3,670 images in five classes: daisies 633, dandelions 898, roses 641, sunflowers 699, tulips 799. Image classification is supervised learning."
   },
   {
    "icon": "layers",
    "title": "ResNet-50",
    "text": "Kaiming He and colleagues, 2015, first in ILSVRC 2015. Residual connections, y = F(x) + x, mitigate the degradation problem in deep networks."
   },
   {
    "icon": "target",
    "title": "Fine-tuning",
    "text": "Start from an ImageNet-pre-trained model, replace the last layer (1001 classes on the slide) with a 5-class layer, then train on the flowers."
   },
   {
    "icon": "scale",
    "title": "Training versus inference",
    "text": "Inference does not update weights, so its hardware requirements are lower. Use torch.no_grad() for testing and model.eval() for deployment."
   },
   {
    "icon": "scissors",
    "title": "Compression and runtimes",
    "text": "Pruning zeroes less important weights; knowledge distillation moves knowledge from teacher to student. Llama.cpp runs LLM inference in C++ without a framework."
   }
  ],
  "flow": {
   "title": "AI application development",
   "steps": [
    "Requirement analysis",
    "Environment setup",
    "Data preparation",
    "Model building and training",
    "Application deployment"
   ]
  },
  "compare": {
   "title": "Training versus inference",
   "cols": [
    "Aspect",
    "Training",
    "Inference"
   ],
   "rows": [
    [
     "Weights",
     "Updated every step",
     "Fixed"
    ],
    [
     "Inputs",
     "Data plus correct labels",
     "Data only"
    ],
    [
     "Gradients and optimizer state",
     "Stored",
     "Not needed"
    ],
    [
     "Hardware",
     "High-end accelerators, large memory",
     "Lower; servers or compressed on edge devices"
    ]
   ]
  },
  "hooks": [
   {
    "type": "number",
    "title": "3,670 flowers in five folders",
    "text": "Daisies 633, dandelions 898, roses 641, sunflowers 699, tulips 799. Dandelions are the largest class, daisies the smallest.",
    "after": 1
   },
   {
    "type": "rhyme",
    "title": "Build the frame, then load the brain",
    "text": "Create the model instance first, then load the weight file. Test with torch.no_grad(); deploy with model.eval(). Inference never updates weights.",
    "after": 4
   },
   {
    "type": "number",
    "title": "25.6 million: 102, 51, 26 MB",
    "text": "ResNet-50 has about 25.6 million parameters: about 102 MB in float32, 51 MB in float16 and 26 MB in int8. A 7B model needs about 14 GB in 16-bit format.",
    "after": 6
   },
   {
    "type": "contrast",
    "title": "Pruning cuts; distillation teaches",
    "text": "Pruning sets less important weights to zero, making the network sparse. Distillation trains a small student to imitate a large teacher. Both trade a little accuracy for size.",
    "after": 7
   }
  ],
  "naija": [
   {
    "icon": "phone",
    "title": "A container lorry in an Ikeja side street",
    "text": "A 40-foot container lorry cannot enter a narrow Ikeja side street, however good its cargo. A large model faces the same problem on consumer devices: a 7-billion-parameter model needs about 14 GB in 16-bit format, more than many consumer GPUs have, and if video RAM is short it falls back to the CPU and slows down. Bigger weights also mean more storage, memory bandwidth and devices, raising <b>deployment cost</b>. So the cargo is repacked into smaller vans: <b>model compression</b>, such as storing ResNet-50 in int8 at about 26 MB instead of 102 MB.",
    "after": 6
   },
   {
    "icon": "book",
    "title": "The senior partner and the pupil",
    "text": "A senior partner at a Lagos law firm (<b>teacher</b>) has decades of experience but is expensive and slow to consult. A pupil lawyer (<b>student</b>) shadows him, learning not only his final answers but how strongly he leans towards each option, the soft judgements. After training, the pupil handles routine briefs almost as well at a fraction of the cost: that is <b>knowledge distillation</b>. Separately, the firm drops rarely used, low-value procedures from its manual so it runs leaner: that is <b>pruning</b>, setting unimportant weights to zero.",
    "after": 7
   }
  ]
 }
});
