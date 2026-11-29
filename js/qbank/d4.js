window.QB = window.QB || [];
window.QB.push(
{
 "id": "d4-p001",
 "d": 4,
 "mod": "4.1",
 "t": "single",
 "diff": 1,
 "q": "Which of the following is NOT one of the five core functions of an AI development framework described in HCIA-AI?",
 "o": [
  "Data labelling by human annotators",
  "Data pre-processing",
  "Debugging and tuning",
  "Inference deployment"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. Manual labelling is a data-preparation activity performed by people or labelling tools; it is not listed among the framework's five functions.",
  "Data pre-processing (conversion and enhancement of audio, video, image and text data) is function 01.",
  "Debugging and tuning (visualized debugging to view and trace training) is function 03.",
  "Inference deployment (model delivery, computing scheduling, quick deployment) is function 05."
 ],
 "e": "The five functions are data pre-processing, development APIs, debugging and tuning, compiling and execution, and inference deployment.",
 "ref": "Module 4.1 · The five core functions"
},
{
 "id": "d4-p002",
 "d": 4,
 "mod": "4.1",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are performed by the AI framework, rather than written by the developer, when a model is trained in PyTorch?",
 "o": [
  "Generating the backward computation (gradients)",
  "Converting the model into a computational graph",
  "Defining the business logic of the application",
  "Scheduling graph execution and managing memory",
  "Choosing which customer data to collect"
 ],
 "a": [
  0,
  1,
  3
 ],
 "x": [
  "Correct. Automatic differentiation generates the backward pass; the developer writes only the forward computation.",
  "Correct. The framework abstracts model structure computing into computational graphs.",
  "Incorrect. The framework lets developers focus on service logic; it does not define that logic for them.",
  "Correct. Graph scheduling, execution and memory management are framework tasks listed on the slide.",
  "Incorrect. Data collection decisions belong to requirement analysis and data preparation by the team."
 ],
 "e": "Developers write model structure and forward computation; frameworks provide autodiff, graph optimization, scheduling and memory management.",
 "ref": "Module 4.1 · Front-end interface and computing optimization"
},
{
 "id": "d4-p003",
 "d": 4,
 "mod": "4.1",
 "t": "tf",
 "diff": 1,
 "q": "According to HCIA-AI, the AI framework understands, expresses and executes a neural network model through a common data structure called the tensor.",
 "a": [
  0
 ],
 "x": [
  "True. The slide states that the framework understands, expresses and executes models through the tensor and differentiates automatically based on computational graphs.",
  "This would be correct only if the common data structure were something else, such as the graph; the graph represents computation, while the tensor is the data structure."
 ],
 "e": "Tensor = data structure; computational graph = representation of computation.",
 "ref": "Module 4.1 · Computing optimization and scheduling"
},
{
 "id": "d4-p004",
 "d": 4,
 "mod": "4.1",
 "t": "single",
 "diff": 2,
 "q": "In the model development process supported by an AI framework, which stage contains the step 'model conversion'?",
 "o": [
  "Preparations",
  "Inference deployment",
  "Model development",
  "Training evaluation"
 ],
 "a": [
  1
 ],
 "x": [
  "Preparations contains data preparation and processing.",
  "Correct. Inference deployment contains model conversion and inference deployment.",
  "Model development contains model building and model debugging.",
  "Training evaluation contains model training and accuracy evaluation."
 ],
 "e": "Model conversion (for example to ONNX) happens after training, as part of inference deployment.",
 "ref": "Module 4.1 · The model development process"
},
{
 "id": "d4-p005",
 "d": 4,
 "mod": "4.1",
 "t": "single",
 "diff": 3,
 "q": "A data science team uses PyTorch to train y = w·x + b with squared loss L = (y − t)². With w = 2, b = 1, x = 3 and t = 5, what value will w.grad hold after loss.backward()?",
 "code": "w = torch.tensor(2.0, requires_grad=True)\nb = torch.tensor(1.0, requires_grad=True)\nx, t = torch.tensor(3.0), torch.tensor(5.0)\nloss = (w * x + b - t) ** 2\nloss.backward()\nprint(w.grad)",
 "o": [
  "4",
  "6",
  "12",
  "24"
 ],
 "a": [
  2
 ],
 "x": [
  "4 is dL/db (and dL/dy), not dL/dw; the gradient for w is multiplied by x = 3.",
  "6 would be x × 2, omitting the error term (y − t) = 2.",
  "Correct. y = 7, dL/dy = 2(7 − 5) = 4, and dL/dw = 4 × x = 12.",
  "24 doubles the correct value, as if backward had been called twice without zeroing gradients."
 ],
 "e": "Autograd applies the chain rule: dL/dw = 2(y − t)·x.",
 "ref": "Module 4.1 · Front-end programming interface"
},
{
 "id": "d4-p006",
 "d": 4,
 "mod": "4.1",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following framework features are described in HCIA-AI as supporting the training of large models?",
 "o": [
  "Distributed training",
  "Model segmentation",
  "Distributed policies",
  "TensorFlow.js browser execution"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Distributed training is typically used for large models.",
  "Correct. Some frameworks provide model segmentation to split a model across devices.",
  "Correct. Distributed policies define how work is divided across devices.",
  "Incorrect. TensorFlow.js runs models in browsers or Node.js; it is not a large-model training feature."
 ],
 "e": "Large-model training relies on distributed training, model segmentation and distributed policies.",
 "ref": "Module 4.1 · Model training and deployment support"
},
{
 "id": "d4-p007",
 "d": 4,
 "mod": "4.1",
 "t": "tf",
 "diff": 2,
 "q": "In an AI framework, automatic differentiation and automatic parallelization are listed as capabilities that mainly support inference deployment rather than training.",
 "a": [
  1
 ],
 "x": [
  "This would be true only if the slide grouped them with hardware access for deployment; it does not.",
  "False. The slide groups automatic differentiation and automatic parallelization with full-stack synergy for stable, high-performance training."
 ],
 "e": "Autodiff and auto-parallelization support training; hardware access capabilities ease deployment.",
 "ref": "Module 4.1 · The model development process"
},
{
 "id": "d4-p008",
 "d": 4,
 "mod": "4.1",
 "t": "fill",
 "diff": 1,
 "q": "The framework function that provides visualized capabilities to view and trace model training is called debugging and ______.",
 "a": [
  "tuning"
 ],
 "e": "Function 03 is debugging and tuning.",
 "ref": "Module 4.1 · The five core functions"
},
{
 "id": "d4-p009",
 "d": 4,
 "mod": "4.1",
 "t": "tf",
 "diff": 2,
 "q": "According to HCIA-AI, an AI framework's hardware access capabilities simplify the technical details of the underlying hardware and make inference deployment easier.",
 "a": [
  0
 ],
 "x": [
  "True. The slide pairs hardware access with solving model adaptation and deployment difficulties.",
  "This would be false if hardware access were described only as a training feature; the slide links it to deployment."
 ],
 "e": "Hardware abstraction lets developers focus on models and eases deployment.",
 "ref": "Module 4.1 · The model development process"
},
{
 "id": "d4-p010",
 "d": 4,
 "mod": "4.1",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following statements about the layered AI framework architecture are correct?",
 "o": [
  "Computer vision, NLP, recommendation and scientific computing sit in the algorithm application layer.",
  "Hardware enablement sits below the AI framework.",
  "TensorFlow and PyTorch are examples of the hardware enablement layer.",
  "Model development and model acceleration suites sit between applications and the framework."
 ],
 "a": [
  0,
  1,
  3
 ],
 "x": [
  "Correct. These are the application areas at the top of the stack.",
  "Correct. Hardware enablement connects the framework to the chips.",
  "Incorrect. TensorFlow and PyTorch are shown as AI frameworks, not hardware enablement.",
  "Correct. The suites are built on the framework to speed up development and execution."
 ],
 "e": "Stack: applications, suites, AI framework (TensorFlow, PyTorch), hardware enablement.",
 "ref": "Module 4.1 · The layered architecture"
},
{
 "id": "d4-p011",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 1,
 "q": "Which organization released PyTorch?",
 "o": [
  "Google",
  "Baidu",
  "Microsoft",
  "Meta"
 ],
 "a": [
  3
 ],
 "x": [
  "Google developed TensorFlow and JAX.",
  "Baidu developed PaddlePaddle.",
  "Microsoft is associated with ResNet research in this course, not with PyTorch's release.",
  "Correct. PyTorch is a machine learning framework released by Meta."
 ],
 "e": "PyTorch: Meta. TensorFlow and JAX: Google. PaddlePaddle: Baidu.",
 "ref": "Module 4.2 · PyTorch: origin"
},
{
 "id": "d4-p012",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "Why was PyTorch developed on the basis of Torch?",
 "o": [
  "Torch was flexible but used the niche language Lua, limiting its popularity.",
  "Torch could not perform tensor operations on GPUs.",
  "Torch only supported static computational graphs.",
  "Torch was a closed-source commercial product."
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. Torch was a flexible NumPy-like tensor library, but Lua limited adoption, so PyTorch brought it to Python.",
  "The course does not claim Torch lacked GPU support; the issue was the language.",
  "Static graphs are not the reason given; Torch's limitation was Lua.",
  "Torch was open source; licensing is not the reason given."
 ],
 "e": "PyTorch moved Torch's design from Lua to Python.",
 "ref": "Module 4.2 · PyTorch: origin"
},
{
 "id": "d4-p013",
 "d": 4,
 "mod": "4.2",
 "t": "multi",
 "diff": 1,
 "q": "Which of the following are characteristics of PyTorch listed in HCIA-AI?",
 "o": [
  "Python first",
  "Dynamic neural network",
  "Easy debugging",
  "Rich ecosystem",
  "Static graph by default"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. PyTorch supports Python access at a granular level.",
  "Correct. It uses dynamic computational graphs by default.",
  "Correct. The interpreter can be stopped in a debugger to view node outputs.",
  "Correct. It has an active community with many resources.",
  "Incorrect. PyTorch uses dynamic graphs by default; static graphs need torch.jit."
 ],
 "e": "PyTorch: Python first, dynamic network, easy debugging, rich ecosystem.",
 "ref": "Module 4.2 · PyTorch: the four characteristics"
},
{
 "id": "d4-p014",
 "d": 4,
 "mod": "4.2",
 "t": "tf",
 "diff": 2,
 "q": "TensorFlow's Distribution Strategy API allows distributed training on different hardware configurations without changing the model definition.",
 "a": [
  0
 ],
 "x": [
  "True. Only a strategy scope is added; layers are defined as for a single device.",
  "This would be false only if each device required a rewritten model; the API is designed to avoid that."
 ],
 "e": "tf.distribute.Strategy distributes training without changing the model definition.",
 "ref": "Module 4.2 · TensorFlow"
},
{
 "id": "d4-p015",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "A telecom operator needs to run an image model inside an Android app on field engineers' phones, offline. Which TensorFlow production tool is designed for this?",
 "o": [
  "TensorFlow.js",
  "TensorFlow Lite",
  "TensorFlow Extended (TFX)",
  "Keras"
 ],
 "a": [
  1
 ],
 "x": [
  "TensorFlow.js targets JavaScript in browsers or Node.js.",
  "Correct. TensorFlow Lite is for on-device inference on mobile and IoT devices.",
  "TFX manages production ML pipelines on servers.",
  "Keras is the high-level model-building API, not an on-device runtime."
 ],
 "e": "Mobile/IoT: TensorFlow Lite; browser: TensorFlow.js; pipelines: TFX.",
 "ref": "Module 4.2 · TensorFlow production tools"
},
{
 "id": "d4-p016",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "Which combination of components does JAX bring together?",
 "o": [
  "Keras APIs, TFRecord and TensorFlow Lite",
  "Torch tensors, Lua scripting and CUDA kernels",
  "NumPy-like APIs, Autograd automatic differentiation and the XLA compiler",
  "ONNX export, TensorRT and TorchScript"
 ],
 "a": [
  2
 ],
 "x": [
  "These are TensorFlow components, not what JAX combines.",
  "This describes Torch's heritage, not JAX.",
  "Correct. JAX combines NumPy-like APIs, Autograd and TensorFlow's XLA compiler.",
  "These are model exchange and deployment tools unrelated to JAX's design."
 ],
 "e": "JAX = NumPy API + Autograd + XLA, running on CPU, GPU and TPU.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-p017",
 "d": 4,
 "mod": "4.2",
 "t": "tf",
 "diff": 2,
 "q": "According to HCIA-AI, the main disadvantage of JAX is its low computing performance compared with TensorFlow 2.x.",
 "a": [
  1
 ],
 "x": [
  "This would be true only if the slides listed performance as a weakness; they list high performance as an advantage.",
  "False. JAX's stated disadvantage is its weak community ecosystem; it offers higher computing efficiency than TensorFlow 2.x."
 ],
 "e": "JAX weakness: small ecosystem and fewer documents.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-p018",
 "d": 4,
 "mod": "4.2",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are advantages of JAX described in HCIA-AI?",
 "o": [
  "Simplicity and ease of use",
  "High performance through XLA-based optimization",
  "Flexibility through composable function transformations",
  "The largest community ecosystem among frameworks"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. JAX minimizes encapsulation and redundant operations.",
  "Correct. XLA and GPU/TPU acceleration deliver high performance.",
  "Correct. Functional style and composable transformations make it flexible.",
  "Incorrect. A weak community ecosystem is JAX's disadvantage."
 ],
 "e": "JAX advantages: simplicity, performance, flexibility.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-p019",
 "d": 4,
 "mod": "4.2",
 "t": "fill",
 "diff": 1,
 "q": "The high-level TensorFlow API used to quickly build and train models is ______.",
 "a": [
  "Keras",
  "tf.keras"
 ],
 "e": "TensorFlow provides multiple API levels, with Keras at the top.",
 "ref": "Module 4.2 · TensorFlow"
},
{
 "id": "d4-p020",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 3,
 "q": "What does the following JAX code print?",
 "code": "import jax\ndef loss(w):\n    return (w * 3.0 + 1.0 - 5.0) ** 2\nfast_grad = jax.jit(jax.grad(loss))\nprint(fast_grad(2.0))",
 "o": [
  "4.0",
  "7.0",
  "2.0",
  "12.0"
 ],
 "a": [
  3
 ],
 "x": [
  "4.0 is the loss value (3·2 − 4)² = 4, not its gradient.",
  "7.0 is the prediction w·3 + 1, not the gradient.",
  "2.0 is the input w; jax.grad returns the derivative, not the argument.",
  "Correct. loss(w) = (3w − 4)²; derivative = 2(3w − 4)·3 = 2·2·3 = 12 at w = 2."
 ],
 "e": "jax.grad returns a function computing the derivative; jax.jit compiles it with XLA.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-p021",
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "A university research group changes its model architecture daily and needs to inspect intermediate tensors with a Python debugger. Based on HCIA-AI, which framework characteristic best fits this need?",
 "o": [
  "PyTorch's dynamic computational graphs and easy debugging",
  "TensorFlow 1.x static graphs executed in a Session",
  "TFX production pipelines",
  "TensorFlow Lite on-device inference"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. Dynamic graphs are built during execution and can be inspected in a debugger.",
  "TF 1.x static graphs are defined before running and are harder to debug.",
  "TFX is for production pipelines, not interactive research.",
  "TensorFlow Lite is an inference runtime for devices, not a research tool."
 ],
 "e": "Research and debugging favour dynamic graphs; production favours static graphs.",
 "ref": "Module 4.2 · Comparing the main frameworks"
},
{
 "id": "d4-p022",
 "d": 4,
 "mod": "4.2",
 "t": "tf",
 "diff": 1,
 "q": "TensorFlow.js can be used to develop and train machine learning models in JavaScript and deploy them in browsers or on Node.js.",
 "a": [
  0
 ],
 "x": [
  "True. That is exactly the slide's description of TensorFlow.js.",
  "This would be false only if TensorFlow.js were limited to inference on mobile devices, which describes TensorFlow Lite."
 ],
 "e": "TensorFlow.js: JavaScript, browsers, Node.js.",
 "ref": "Module 4.2 · TensorFlow production tools"
},
{
 "id": "d4-p023",
 "d": 4,
 "mod": "4.2",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following frameworks are shown on the HCIA-AI 'AI Frameworks' slide?",
 "o": [
  "PaddlePaddle",
  "MXNet",
  "OneFlow",
  "JAX",
  "TensorRT"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. PaddlePaddle is listed.",
  "Correct. MXNet is listed.",
  "Correct. OneFlow is listed.",
  "Correct. JAX is listed.",
  "Incorrect. TensorRT is an NVIDIA inference engine mentioned with ONNX, not a development framework on that slide."
 ],
 "e": "Slide frameworks: TensorFlow, PaddlePaddle, PyTorch, JAX, MXNet, OneFlow.",
 "ref": "Module 4.2 · The framework landscape"
},
{
 "id": "d4-p024",
 "d": 4,
 "mod": "4.2",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about PyTorch are correct according to HCIA-AI?",
 "o": [
  "It is a tensor library optimized for deep learning using GPUs and NPUs.",
  "It supports Python access at a granular level rather than simply binding Python to a C++ framework.",
  "It was released by Meta and developed on the basis of Torch.",
  "Its main disadvantage is a weak community ecosystem."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. That is the slide's definition of PyTorch.",
  "Correct. This is the 'Python first' characteristic.",
  "Correct. PyTorch descends from the Lua-based Torch library.",
  "Incorrect. That is JAX's disadvantage; PyTorch has a rich ecosystem."
 ],
 "e": "PyTorch: Meta, Torch heritage, Python first, GPU/NPU tensor library, rich ecosystem.",
 "ref": "Module 4.2 · PyTorch: origin"
},
{
 "id": "d4-p025",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 1,
 "q": "What is a second-order tensor called?",
 "o": [
  "Scalar",
  "Matrix",
  "Vector",
  "Feature map"
 ],
 "a": [
  1
 ],
 "x": [
  "A scalar is order 0.",
  "Correct. Order 2 is a matrix.",
  "A vector is order 1.",
  "A feature map batch is usually a 4-D tensor, not a named order."
 ],
 "e": "Order 0 scalar, 1 vector, 2 matrix.",
 "ref": "Module 4.3 · The tensor"
},
{
 "id": "d4-p026",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "What does the following code print?",
 "code": "x = torch.randn(64, 3, 32, 32)\nprint(x.shape, x.dim(), x.dtype)",
 "o": [
  "torch.Size([64, 3, 32, 32]) 196608 torch.float32",
  "torch.Size([64, 32, 32, 3]) 4 torch.float64",
  "torch.Size([64, 3, 32, 32]) 4 torch.float32",
  "torch.Size([64, 3, 32, 32]) 4 torch.int64"
 ],
 "a": [
  2
 ],
 "x": [
  "196608 is numel(), the number of elements, not dim().",
  "randn does not reorder axes and its default dtype is float32, not float64.",
  "Correct. randn returns the requested shape, dim() is the number of axes (4), and the default float type is float32.",
  "randn produces floating-point values; int64 is the default only for integer literals in torch.tensor."
 ],
 "e": "shape = sizes, dim() = number of axes, default float dtype = float32.",
 "ref": "Module 4.3 · Tensor attributes"
},
{
 "id": "d4-p027",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 2,
 "q": "What is the dtype of y after y = torch.tensor([1, 2, 3])?",
 "code": "y = torch.tensor([1, 2, 3])\nprint(y.dtype)",
 "o": [
  "torch.int32",
  "torch.float32",
  "torch.uint8",
  "torch.int64"
 ],
 "a": [
  3
 ],
 "x": [
  "int32 must be requested explicitly with dtype=torch.int32.",
  "float32 is the default for floating-point literals such as 1.0.",
  "uint8 is used for raw image bytes and must be requested explicitly.",
  "Correct. PyTorch infers int64 (long) for Python integers."
 ],
 "e": "Integer literals give int64; float literals give float32.",
 "ref": "Module 4.3 · Tensor attributes"
},
{
 "id": "d4-p028",
 "d": 4,
 "mod": "4.3",
 "t": "multi",
 "diff": 1,
 "q": "Which of the following are tensor attributes listed in HCIA-AI?",
 "o": [
  "Shape",
  "Rank or dimension",
  "Data type",
  "Storage position (device)",
  "Learning rate"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. Shape gives the size of each dimension.",
  "Correct. Rank is the number of dimensions.",
  "Correct. dtype such as float32.",
  "Correct. For example NPU or GPU.",
  "Incorrect. Learning rate is an optimizer hyper-parameter, not a tensor attribute."
 ],
 "e": "Tensor attributes: shape, rank, dtype, device, name.",
 "ref": "Module 4.3 · Tensor attributes"
},
{
 "id": "d4-p029",
 "d": 4,
 "mod": "4.3",
 "t": "tf",
 "diff": 2,
 "q": "In PyTorch, the default format of received image data tensors is [N, H, W, C].",
 "a": [
  1
 ],
 "x": [
  "This would be true for TensorFlow, whose default image layout is NHWC.",
  "False. PyTorch's default is [N, C, H, W]; TensorFlow's default is [N, H, W, C]."
 ],
 "e": "PyTorch NCHW, TensorFlow NHWC.",
 "ref": "Module 4.3 · Data format after loading: NCHW and NHWC"
},
{
 "id": "d4-p030",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "A tensor exported from a TensorFlow pipeline has shape [16, 224, 224, 3]. Which PyTorch call converts it correctly to the NCHW layout?",
 "code": "x = torch.randn(16, 224, 224, 3)\n# convert to NCHW",
 "o": [
  "x.permute(0, 3, 1, 2)",
  "x.view(16, 3, 224, 224)",
  "x.permute(0, 2, 3, 1)",
  "x.transpose(1, 2)"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. It moves the channel axis (index 3) to position 1, giving [16, 3, 224, 224].",
  "view gives the right shape but keeps memory order, scrambling pixels and channels.",
  "permute(0, 2, 3, 1) is the NCHW-to-NHWC direction; applied here it gives [16, 224, 3, 224].",
  "transpose(1, 2) swaps H and W, giving [16, 224, 224, 3] again, still channels last."
 ],
 "e": "Use permute to change layout; view and reshape do not move data between axes.",
 "ref": "Module 4.3 · Data format after loading: NCHW and NHWC"
},
{
 "id": "d4-p031",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "A batch of shape [64, 3, 224, 224] is stored in float32. Approximately how much memory does it occupy?",
 "o": [
  "About 9.2 MiB",
  "About 36.75 MiB",
  "About 18.4 MiB",
  "About 147 MiB"
 ],
 "a": [
  1
 ],
 "x": [
  "9.2 MiB corresponds to 1 byte per element (int8).",
  "Correct. 64 × 3 × 224 × 224 = 9,633,792 elements × 4 bytes = 38,535,168 bytes ≈ 36.75 MiB.",
  "18.4 MiB corresponds to 2 bytes per element (float16 or bf16).",
  "147 MiB would be 16 bytes per element, four times too large."
 ],
 "e": "Memory = elements × bytes per element; float32 is 4 bytes.",
 "ref": "Module 4.3 · Data types"
},
{
 "id": "d4-p032",
 "d": 4,
 "mod": "4.3",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following data types are explicitly named in HCIA-AI as supported by AI development frameworks?",
 "o": [
  "float16",
  "bf16",
  "int8",
  "complex",
  "string"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. A numeric type listed on the slide.",
  "Correct. bf16 is listed.",
  "Correct. int8 is listed.",
  "Correct. complex is listed alongside numeric and bool types.",
  "Incorrect. String is not listed as a tensor data type."
 ],
 "e": "Supported: numeric (float32, float16, int8, bf16), bool, complex.",
 "ref": "Module 4.3 · Data types"
},
{
 "id": "d4-p033",
 "d": 4,
 "mod": "4.3",
 "t": "fill",
 "diff": 2,
 "q": "In NLP, a batch of sentence embeddings is usually a 3-dimensional tensor of shape [batch size, sentence length, word ______ dimension].",
 "a": [
  "embedding"
 ],
 "e": "Sequence data: [batch_size, sequence_length, feature_length].",
 "ref": "Module 4.3 · Data format after loading: NCHW and NHWC"
},
{
 "id": "d4-p034",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 2,
 "q": "An engineer must move a trained PyTorch model to a different framework's inference engine, such as TensorRT. Which file format is intended for this?",
 "o": [
  "Checkpoint (.ckpt)",
  ".pt or .pth",
  "ONNX (.onnx)",
  "TFRecord"
 ],
 "a": [
  2
 ],
 "x": [
  "Checkpoints are mainly for resuming training or fine-tuning.",
  ".pt/.pth is PyTorch's native format and is not read by other frameworks directly.",
  "Correct. ONNX is the general model expression for migration between frameworks and to TensorRT.",
  "TFRecord is a serialized data format, not a model format."
 ],
 "e": "Cross-framework or TensorRT deployment: ONNX.",
 "ref": "Module 4.3 · Model file formats"
},
{
 "id": "d4-p035",
 "d": 4,
 "mod": "4.3",
 "t": "tf",
 "diff": 2,
 "q": "A checkpoint (.ckpt) file uses the Protocol Buffers format and by default stores all parameter values of the network.",
 "a": [
  0
 ],
 "x": [
  "True. That is the slide description; it can also be configured to store structure and training status.",
  "This would be false if checkpoints stored only the structure by default, which they do not."
 ],
 "e": ".ckpt: Protocol Buffers, parameters by default, used to resume training or fine-tune.",
 "ref": "Module 4.3 · Model file formats"
},
{
 "id": "d4-p036",
 "d": 4,
 "mod": "4.3",
 "t": "multi",
 "diff": 3,
 "q": "An ML team records the following file-format decisions. Which pairings of format and scenario are consistent with HCIA-AI?",
 "o": [
  "Checkpoint (.ckpt): resume a training job interrupted after 30 hours",
  "ONNX (.onnx): run the trained model on TensorRT",
  ".pt/.pth: save the best PyTorch model during training",
  "TFRecord: exchange a trained model between PyTorch and MindSpore",
  "bin (.bin): store a PyTorch model in a common binary format"
 ],
 "a": [
  0,
  1,
  2,
  4
 ],
 "x": [
  "Consistent. Checkpoints are used to resume interrupted training or to fine-tune.",
  "Consistent. ONNX targets migration between frameworks and inference engines such as TensorRT.",
  "Consistent. .pt/.pth is PyTorch's default format for saving and loading models.",
  "Inconsistent. TFRecord is a serialized data format, not a model exchange format; ONNX serves that purpose.",
  "Consistent. .bin is the common binary format a PyTorch model can be converted into."
 ],
 "e": "Resume: .ckpt; cross-framework: .onnx; PyTorch native: .pt/.pth; generic binary: .bin.",
 "ref": "Module 4.3 · Model file formats"
},
{
 "id": "d4-p037",
 "d": 4,
 "mod": "4.3",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about TFRecord-style serialized data are correct?",
 "o": [
  "Data is serialized into a group of files that can be read linearly.",
  "It is particularly suitable for streaming data over the network.",
  "It reduces disk I/O and network I/O overhead.",
  "It is the default model file format of PyTorch."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Linear reads of a few large files are efficient.",
  "Correct. The slide highlights network streaming.",
  "Correct. Fewer, sequential reads reduce I/O.",
  "Incorrect. PyTorch's default model format is .pt/.pth; TFRecord is a TensorFlow data format."
 ],
 "e": "TFRecord serializes data for efficient linear reading and lower I/O.",
 "ref": "Module 4.3 · TFRecord and serialized data"
},
{
 "id": "d4-p038",
 "d": 4,
 "mod": "4.3",
 "t": "tf",
 "diff": 1,
 "q": "According to HCIA-AI, a zero-order tensor is a vector.",
 "a": [
  1
 ],
 "x": [
  "This would be true for a first-order tensor, which is a vector.",
  "False. A zero-order tensor is a scalar; a first-order tensor is a vector."
 ],
 "e": "Scalar = order 0.",
 "ref": "Module 4.3 · The tensor"
},
{
 "id": "d4-p039",
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 2,
 "q": "Which torchvision call loads the CIFAR-10 test split, downloading it if necessary?",
 "o": [
  "torchvision.datasets.CIFAR10(root='./data', train=True, download=False, transform=transform)",
  "torchvision.transforms.CIFAR10(root='./data', train=False, download=True)",
  "torch.utils.data.CIFAR10(root='./data', test=True)",
  "torchvision.datasets.CIFAR10(root='./data', train=False, download=True, transform=transform)"
 ],
 "a": [
  3
 ],
 "x": [
  "train=True selects the training split, and download=False will fail if the data is absent.",
  "Dataset classes live in torchvision.datasets, not torchvision.transforms.",
  "torch.utils.data provides Dataset and DataLoader base classes, not CIFAR10, and there is no test argument.",
  "Correct. train=False selects the test split and download=True fetches missing files."
 ],
 "e": "train selects the split; download fetches missing data; transform pre-processes each sample.",
 "ref": "Module 4.3 · Data loading"
},
{
 "id": "d4-p040",
 "d": 4,
 "mod": "4.3",
 "t": "fill",
 "diff": 2,
 "q": "The tensor attribute that records whether a tensor is located on a CPU, GPU or NPU is the storage position, accessed in PyTorch as x.______.",
 "a": [
  "device"
 ],
 "e": "x.device gives the storage position.",
 "ref": "Module 4.3 · Tensor attributes"
},
{
 "id": "d4-p041",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 1,
 "q": "In a computational graph, what does an edge represent?",
 "o": [
  "The flow of data between operations",
  "A computation operation such as addition",
  "A trainable parameter only",
  "The learning rate schedule"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. Edges carry data (tensors) between operations.",
  "Operations are represented by nodes.",
  "Parameters are tensors that may flow along edges, but edges represent data flow in general.",
  "Learning rate schedules are optimizer settings, not graph edges."
 ],
 "e": "Nodes = operations; edges = data flow.",
 "ref": "Module 4.4 · What a computational graph is"
},
{
 "id": "d4-p042",
 "d": 4,
 "mod": "4.4",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are advantages of static computational graphs according to HCIA-AI?",
 "o": [
  "The graph can be optimized for memory allocation and parallel computing.",
  "They are deployment-friendly for production and mobile devices.",
  "They can be exported to a framework-independent format.",
  "They are the most intuitive for beginners to debug."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. A fixed structure allows deeper optimization.",
  "Correct. Higher runtime performance suits deployment.",
  "Correct. Portability is a listed advantage.",
  "Incorrect. Intuitiveness and easy debugging are advantages of dynamic graphs."
 ],
 "e": "Static: predefinition, optimization, deployment-friendly, portability.",
 "ref": "Module 4.4 · Static versus dynamic graphs"
},
{
 "id": "d4-p043",
 "d": 4,
 "mod": "4.4",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are disadvantages of dynamic computational graphs according to HCIA-AI?",
 "o": [
  "Extra runtime overhead, giving lower performance than static graphs",
  "They cannot be optimized as thoroughly as static graphs",
  "They cannot support complex control flow",
  "Developers cannot use Python debugging tools"
 ],
 "a": [
  0,
  1
 ],
 "x": [
  "Correct. Building the graph during running adds overhead.",
  "Correct. The changing structure limits optimization.",
  "Incorrect. Supporting complex control flow is a dynamic-graph advantage.",
  "Incorrect. Easy debugging with Python tools is a dynamic-graph advantage."
 ],
 "e": "Dynamic graphs trade performance and optimization for flexibility and debuggability.",
 "ref": "Module 4.4 · Static versus dynamic graphs"
},
{
 "id": "d4-p044",
 "d": 4,
 "mod": "4.4",
 "t": "tf",
 "diff": 2,
 "q": "In TensorFlow 2.x, the static graph mode is used by default.",
 "a": [
  1
 ],
 "x": [
  "This would be true of TensorFlow 1.x, whose default was static graphs.",
  "False. TensorFlow 2.x uses dynamic (eager) mode by default; tf.function creates static graphs."
 ],
 "e": "TF 1.x static by default; TF 2.x dynamic by default.",
 "ref": "Module 4.4 · Graph modes in TensorFlow and PyTorch"
},
{
 "id": "d4-p045",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 2,
 "q": "In TensorFlow 2.x, which API is used to implement static graphs?",
 "o": [
  "tf.enable_eager_execution()",
  "tf.function",
  "tf.Session()",
  "torch.jit.script"
 ],
 "a": [
  1
 ],
 "x": [
  "tf.enable_eager_execution() enables dynamic mode, the opposite.",
  "Correct. Decorating a Python function with tf.function traces it into a graph.",
  "tf.Session belongs to the TF 1.x style and is not the TF 2.x mechanism for static graphs.",
  "torch.jit.script is a PyTorch API."
 ],
 "e": "TF 2.x static graphs: tf.function.",
 "ref": "Module 4.4 · Graph modes in TensorFlow and PyTorch"
},
{
 "id": "d4-p046",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "In the following TensorFlow 1.x-style code, what happens when the line y = tf.matmul(x, W) executes?",
 "code": "import tensorflow.compat.v1 as tf\ntf.disable_v2_behavior()\nx = tf.placeholder(tf.float32, shape=[None, 1024], name='input')\nW = tf.Variable(tf.random_normal([1024, 1024]), name='weights')\ny = tf.matmul(x, W)",
 "o": [
  "The matrix product is computed immediately with random data.",
  "An error is raised because x has no data.",
  "A Matmul node is added to the graph; no numerical result is computed yet.",
  "The Session is created automatically and runs the multiplication."
 ],
 "a": [
  2
 ],
 "x": [
  "Immediate computation is eager (dynamic) behaviour, disabled by tf.disable_v2_behavior().",
  "Placeholders are allowed to be empty at graph-construction time; data is fed later through feed_dict.",
  "Correct. In static mode, operations only build the graph until sess.run is called.",
  "The Session must be created explicitly with tf.Session(); building the node does not run it."
 ],
 "e": "Static graph: define first, execute later in a Session with feed_dict.",
 "ref": "Module 4.4 · TensorFlow static graph example, line by line"
},
{
 "id": "d4-p047",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "In the slide's static-graph code, what does shape=[None, 1024] in tf.placeholder mean?",
 "code": "x = tf.placeholder(tf.float32, shape=[None, 1024], name='input')\n...\nsess.run(y, feed_dict={x: input_data.eval()})",
 "o": [
  "The placeholder holds no data and will always be empty.",
  "The tensor has 1,024 samples of unknown width.",
  "The weights are not trainable.",
  "The batch dimension can be any size; each sample has 1,024 features."
 ],
 "a": [
  3
 ],
 "x": [
  "None refers to a dimension, not to the absence of data; data is fed at run time.",
  "The order is [batch, features], so 1,024 is the feature width.",
  "Trainability concerns tf.Variable W, not the placeholder shape.",
  "Correct. None leaves the first (batch) dimension unspecified; 1,024 is fixed."
 ],
 "e": "None in a placeholder shape means a flexible dimension, usually the batch.",
 "ref": "Module 4.4 · TensorFlow static graph example, line by line"
},
{
 "id": "d4-p048",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "The slide reports 1.2873 s for 1,000 matrix multiplications in dynamic mode and 0.3214 s in static mode. Approximately how many times faster was the static graph?",
 "o": [
  "About 4 times",
  "About 2 times",
  "About 1.3 times",
  "About 10 times"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. 1.2873 / 0.3214 ≈ 4.0.",
  "2 times would require about 0.64 s for the static run.",
  "1.3 times would require about 0.99 s for the static run.",
  "10 times would require about 0.13 s for the static run."
 ],
 "e": "Speed-up = dynamic time / static time ≈ 4.",
 "ref": "Module 4.4 · TensorFlow static graph example, line by line"
},
{
 "id": "d4-p049",
 "d": 4,
 "mod": "4.4",
 "t": "tf",
 "diff": 2,
 "q": "In a dynamic graph, the reverse execution graph is generated dynamically during forward execution, based on the backpropagation principle.",
 "a": [
  0
 ],
 "x": [
  "True. That is the slide's description of dynamic-graph execution.",
  "This would be false if the backward graph were built before running, which describes a static approach."
 ],
 "e": "Dynamic graphs record the backward graph while the forward pass runs.",
 "ref": "Module 4.4 · Static versus dynamic graphs"
},
{
 "id": "d4-p050",
 "d": 4,
 "mod": "4.4",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following statements about torch.jit.trace and torch.jit.script are correct?",
 "code": "model = LeNet().eval()\ntraced = torch.jit.trace(model, torch.randn(1, 1, 28, 28))\nscripted = torch.jit.script(model)\ntraced.save('lenet_traced.pt')\nloaded = torch.jit.load('lenet_traced.pt')",
 "o": [
  "Both convert a dynamic PyTorch model into a static TorchScript graph.",
  "trace records the operations executed on an example input.",
  "script compiles the Python source and preserves data-dependent control flow.",
  "trace preserves every branch of a data-dependent if statement.",
  "A saved TorchScript file can be loaded with torch.jit.load."
 ],
 "a": [
  0,
  1,
  2,
  4
 ],
 "x": [
  "Correct. Both produce static graphs for optimization and serialization.",
  "Correct. Tracing runs the model once and records operations.",
  "Correct. Scripting analyses the source, so control flow is kept.",
  "Incorrect. Tracing freezes only the branch taken with the example input.",
  "Correct. torch.jit.load restores the serialized graph without the Python class."
 ],
 "e": "trace: record one execution; script: compile source with control flow.",
 "ref": "Module 4.4 · Graph modes in TensorFlow and PyTorch"
},
{
 "id": "d4-p051",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "For the graph Y = sigmoid(X·W) with X = [1, 2] and W = [0.5, −0.25]ᵀ, what is dY/dW?",
 "o": [
  "[0.5, 1.0]",
  "[0.25, 0.5]",
  "[0.125, 0.25]",
  "[1, 2]"
 ],
 "a": [
  1
 ],
 "x": [
  "[0.5, 1.0] multiplies X by Y = 0.5 instead of by the sigmoid derivative Y(1 − Y) = 0.25.",
  "Correct. z = 0, Y = 0.5, dY/dz = 0.25, and dz/dW = X, so dY/dW = 0.25 × [1, 2].",
  "[0.125, 0.25] halves the correct result, applying the derivative twice.",
  "[1, 2] is X itself, omitting the sigmoid derivative."
 ],
 "e": "Backward pass multiplies local derivatives along graph edges.",
 "ref": "Module 4.4 · Composition: tensors and operators"
},
{
 "id": "d4-p052",
 "d": 4,
 "mod": "4.4",
 "t": "fill",
 "diff": 2,
 "q": "A computational graph is composed of tensors, the basic data structure, and ______, the basic operation units.",
 "a": [
  "operators",
  "operator",
  "ops"
 ],
 "e": "Graphs contain tensors and operators connected by directed edges.",
 "ref": "Module 4.4 · Composition: tensors and operators"
},
{
 "id": "d4-p053",
 "d": 4,
 "mod": "4.4",
 "t": "tf",
 "diff": 2,
 "q": "In the slide's TensorFlow dynamic-graph example, each tf.matmul(x, W) call inside the loop is executed immediately, without a Session.",
 "code": "x = tf.Variable(tf.random.normal([512, 1024]))\nW = tf.Variable(tf.random.normal([1024, 1024]))\nfor _ in range(iterations):\n    _ = tf.matmul(x, W)  # Immediate execution mode",
 "a": [
  0
 ],
 "x": [
  "True. TensorFlow 2.x eager mode executes operations immediately.",
  "This would be false in TF 1.x static mode, where sess.run is required."
 ],
 "e": "Eager mode: immediate execution, no Session.",
 "ref": "Module 4.4 · TensorFlow dynamic graph example, line by line"
},
{
 "id": "d4-p054",
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 2,
 "q": "A bank's model-risk team wants a production credit model that runs with predictable latency and can be exported independently of the training code. Which approach best matches HCIA-AI guidance?",
 "o": [
  "Keep the model in dynamic mode because it is more optimized",
  "Use dynamic graphs because they are more portable across environments",
  "Develop with dynamic graphs, then convert to a static graph for deployment",
  "Avoid computational graphs entirely in production"
 ],
 "a": [
  2
 ],
 "x": [
  "Dynamic graphs are less optimized than static graphs.",
  "Portability is listed as a static-graph advantage.",
  "Correct. Dynamic graphs suit development; static graphs are optimized, deployment-friendly and portable.",
  "Frameworks always represent models as graphs; production benefits from static ones."
 ],
 "e": "Prototype dynamically, deploy statically.",
 "ref": "Module 4.4 · Static versus dynamic graphs"
},
{
 "id": "d4-p055",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 1,
 "q": "Which PyTorch module provides optimization algorithms such as SGD and Adam for updating model parameters?",
 "o": [
  "torch.nn",
  "torch.autograd",
  "torch.utils.data",
  "torch.optim"
 ],
 "a": [
  3
 ],
 "x": [
  "torch.nn provides layers, loss functions and activations.",
  "torch.autograd computes gradients; it does not update parameters.",
  "torch.utils.data provides data loading tools.",
  "Correct. torch.optim provides optimizers."
 ],
 "e": "Gradients: autograd; updates: optim; layers and losses: nn.",
 "ref": "Module 4.5 · Common PyTorch modules"
},
{
 "id": "d4-p056",
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following module-function pairs are correct?",
 "o": [
  "torch.jit: converts dynamic graphs into static graphs for optimization and serialization",
  "torch.onnx: exports and loads models in ONNX format for exchange with other frameworks",
  "torch.random: saves and sets the state of the random number generator",
  "torch.distributions: distributes training across multiple GPUs",
  "torch.device: specifies whether tensors and models run on CPU or GPU"
 ],
 "a": [
  0,
  1,
  2,
  4
 ],
 "x": [
  "Correct. That is torch.jit's role.",
  "Correct. That is torch.onnx's role.",
  "Correct. That supports debugging and reproducibility.",
  "Incorrect. torch.distributions samples probability distributions; it is not for distributed training.",
  "Correct. torch.device selects the device."
 ],
 "e": "torch.distributions is about probability distributions, not distributed computing.",
 "ref": "Module 4.5 · Common PyTorch modules"
},
{
 "id": "d4-p057",
 "d": 4,
 "mod": "4.5",
 "t": "tf",
 "diff": 2,
 "q": "torch.autograd is PyTorch's automatic differentiation engine and is mainly used for gradient backpropagation after the loss function is obtained.",
 "a": [
  0
 ],
 "x": [
  "True. That is the slide's description of torch.autograd.",
  "This would be false if autograd updated parameters, which is torch.optim's job."
 ],
 "e": "autograd computes gradients; optim applies them.",
 "ref": "Module 4.5 · Common PyTorch modules"
},
{
 "id": "d4-p058",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 2,
 "q": "Which torchvision module contains pre-trained model structures such as AlexNet, VGG, ResNet and DenseNet?",
 "o": [
  "torchvision.models",
  "torchvision.datasets",
  "torchvision.transforms",
  "torchvision.utils"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. torchvision.models encapsulates pre-trained models for transfer learning.",
  "datasets provides data such as MNIST and COCO.",
  "transforms provides augmentation and pre-processing.",
  "utils provides visualization helpers such as make_grid."
 ],
 "e": "torchvision: datasets, transforms, models, utils.",
 "ref": "Module 4.5 · torchvision"
},
{
 "id": "d4-p059",
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following operations are supported by torchvision.transforms according to HCIA-AI?",
 "o": [
  "Cropping and rotation",
  "Flipping and normalization",
  "Resizing and colour conversion",
  "Saving tensors as image files"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Listed augmentation operations.",
  "Correct. Listed operations.",
  "Correct. Listed operations.",
  "Incorrect. Saving tensors as images is a torchvision.utils function."
 ],
 "e": "transforms: crop, rotate, flip, normalize, resize, colour conversion.",
 "ref": "Module 4.5 · torchvision"
},
{
 "id": "d4-p060",
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 2,
 "q": "When a developer writes a custom dataset by inheriting torch.utils.data.Dataset, which methods should be overridden?",
 "o": [
  "__init__",
  "__len__",
  "__getitem__",
  "forward",
  "step"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Stores paths, labels and transforms.",
  "Correct. Returns the number of samples.",
  "Correct. Returns one sample for an index.",
  "Incorrect. forward belongs to nn.Module.",
  "Incorrect. step belongs to optimizers."
 ],
 "e": "Dataset: __init__, __len__, __getitem__.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-p061",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 3,
 "q": "A developer runs the following code. What is printed?",
 "code": "ds = TransactionDataset(features, labels)  # 10,000 rows, 30 features each\nloader = DataLoader(ds, batch_size=64, shuffle=True)\nxb, yb = next(iter(loader))\nprint(xb.shape, yb.shape)",
 "o": [
  "torch.Size([30, 64]) torch.Size([64])",
  "torch.Size([64, 30]) torch.Size([64])",
  "torch.Size([1, 30]) torch.Size([1])",
  "torch.Size([10000, 30]) torch.Size([10000])"
 ],
 "a": [
  1
 ],
 "x": [
  "Default collation stacks samples along a new first dimension, giving [64, 30], not [30, 64].",
  "Correct. The DataLoader stacks 64 samples of 30 features, and 64 scalar labels.",
  "batch_size=1 is the DataLoader default, but here batch_size=64 is passed.",
  "The DataLoader yields batches, not the whole dataset."
 ],
 "e": "DataLoader batches __getitem__ outputs along a new first (batch) dimension.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-p062",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 3,
 "q": "The CIFAR-10 training split (50,000 images) is wrapped in DataLoader(trainset, batch_size=64, shuffle=True). What does len(trainloader) return?",
 "code": "trainloader = DataLoader(trainset, batch_size=64, shuffle=True)\nprint(len(trainloader))",
 "o": [
  "781",
  "50000",
  "782",
  "64"
 ],
 "a": [
  2
 ],
 "x": [
  "781 would be returned only with drop_last=True.",
  "50,000 is len(trainset), the number of samples.",
  "Correct. 50,000 / 64 = 781.25, rounded up to 782 because drop_last defaults to False.",
  "64 is the batch size."
 ],
 "e": "len(loader) = number of batches; len(dataset) = number of samples.",
 "ref": "Module 4.5 · Batches per epoch"
},
{
 "id": "d4-p063",
 "d": 4,
 "mod": "4.5",
 "t": "tf",
 "diff": 2,
 "q": "torch.utils.data.DataLoader defines how each individual sample is read and transformed, while Dataset reads data in batches.",
 "a": [
  1
 ],
 "x": [
  "This would be true only if the roles were reversed.",
  "False. Dataset defines data format and transformation; DataLoader iterates over batches, with shuffling and multi-process loading."
 ],
 "e": "Dataset = per-sample definition; DataLoader = batched iteration.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-p064",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 2,
 "q": "A hospital has retinal images sorted by specialists into one folder per diagnosis. Which torchvision class loads this structure directly?",
 "o": [
  "torchvision.datasets.ImageNet",
  "torchvision.utils.make_grid",
  "torch.utils.data.TensorDataset",
  "torchvision.datasets.ImageFolder"
 ],
 "a": [
  3
 ],
 "x": [
  "ImageNet loads the ImageNet dataset specifically.",
  "make_grid arranges images for visualization; it does not load datasets.",
  "TensorDataset wraps existing tensors and does not read folders.",
  "Correct. ImageFolder treats each folder as one category."
 ],
 "e": "ImageFolder: one sub-folder per class.",
 "ref": "Module 4.5 · Other ways to construct datasets"
},
{
 "id": "d4-p065",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 3,
 "q": "What does the following code print?",
 "code": "# data/train/zebra/..., data/train/cat/..., data/train/dog/...\nds = torchvision.datasets.ImageFolder('data/train')\nprint(ds.class_to_idx)",
 "o": [
  "{'cat': 0, 'dog': 1, 'zebra': 2}",
  "{'zebra': 0, 'cat': 1, 'dog': 2}",
  "{'dog': 0, 'cat': 1, 'zebra': 2}",
  "{'cat': 1, 'dog': 2, 'zebra': 3}"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. ImageFolder sorts class folder names alphabetically and indexes from 0.",
  "Creation order of folders is not used; names are sorted.",
  "Order is not by number of files or creation; it is alphabetical.",
  "Indices start at 0, not 1."
 ],
 "e": "ImageFolder.class_to_idx maps alphabetically sorted folder names to 0, 1, 2, ...",
 "ref": "Module 4.5 · Other ways to construct datasets"
},
{
 "id": "d4-p066",
 "d": 4,
 "mod": "4.5",
 "t": "fill",
 "diff": 1,
 "q": "CIFAR-100 contains 100 categories with ______ images in each category.",
 "a": [
  "600"
 ],
 "e": "CIFAR-10: 10 × 6,000; CIFAR-100: 100 × 600.",
 "ref": "Module 4.5 · Other ways to construct datasets"
},
{
 "id": "d4-p067",
 "d": 4,
 "mod": "4.5",
 "t": "tf",
 "diff": 1,
 "q": "torchvision is a library in the PyTorch ecosystem specifically designed for computer vision.",
 "a": [
  0
 ],
 "x": [
  "True. That is the slide's definition.",
  "This would be false only if torchvision targeted audio or text, which are torchaudio and other libraries."
 ],
 "e": "torchvision = computer vision.",
 "ref": "Module 4.5 · torchvision"
},
{
 "id": "d4-p068",
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following statements about torch.utils.data.DataLoader are correct?",
 "o": [
  "Its default batch_size is 1.",
  "Its default shuffle value is False, so training loaders usually set shuffle=True.",
  "num_workers greater than 0 enables multi-process data loading.",
  "It can be created without passing any Dataset object."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Without batch_size, each batch holds one sample.",
  "Correct. Shuffling must be requested; it is typical for training and not for testing.",
  "Correct. Multi-process loading is one of the functions listed on the slide.",
  "Incorrect. A Dataset object must be passed to the DataLoader."
 ],
 "e": "DataLoader: batching, shuffling and multi-process loading over a Dataset you pass in.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-p069",
 "d": 4,
 "mod": "4.5",
 "t": "fill",
 "diff": 2,
 "q": "The PyTorch class that is the base class for constructing datasets is torch.utils.data.______.",
 "a": [
  "Dataset"
 ],
 "e": "Inherit Dataset and override __init__, __len__ and __getitem__.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-p070",
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 3,
 "q": "What does the following code print?",
 "code": "device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')\nx = torch.randn(3, 3, device=device)\nprint(x.device.type)",
 "o": [
  "Always cpu, because torch.device cannot select GPUs",
  "cuda if a GPU is available, otherwise cpu",
  "Always cuda, raising an error if no GPU exists",
  "npu, because tensors default to NPUs"
 ],
 "a": [
  1
 ],
 "x": [
  "torch.device supports switching between CPU and GPU.",
  "Correct. The expression chooses 'cuda' when torch.cuda.is_available() returns True.",
  "The conditional falls back to 'cpu' when no GPU is present.",
  "Tensors default to the CPU; NPU use requires the Ascend adapter and explicit selection."
 ],
 "e": "torch.device selects where tensors and models run.",
 "ref": "Module 4.5 · Common PyTorch modules"
},
{
 "id": "d4-p071",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of y after the following code runs?",
 "code": "conv = nn.Conv2d(3, 32, kernel_size=3, padding=1)\nx = torch.randn(4, 3, 32, 32)\ny = conv(x)",
 "o": [
  "[4, 32, 30, 30]",
  "[4, 3, 32, 32]",
  "[4, 32, 32, 32]",
  "[4, 32, 34, 34]"
 ],
 "a": [
  2
 ],
 "x": [
  "30 would be the result with padding=0.",
  "The channel count becomes out_channels = 32, not 3.",
  "Correct. (32 + 2·1 − 3)/1 + 1 = 32, with 32 output channels.",
  "34 would require padding 2 with a 3 × 3 kernel."
 ],
 "e": "H_out = floor((H + 2p − k)/s) + 1.",
 "ref": "Module 4.6 · Two-dimensional convolution: nn.Conv2d"
},
{
 "id": "d4-p072",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of y after the following code runs?",
 "code": "conv = nn.Conv2d(3, 64, kernel_size=7, stride=2, padding=3)\ny = conv(torch.randn(1, 3, 224, 224))",
 "o": [
  "[1, 64, 109, 109]",
  "[1, 64, 224, 224]",
  "[1, 64, 111, 111]",
  "[1, 64, 112, 112]"
 ],
 "a": [
  3
 ],
 "x": [
  "109 ignores the padding: floor((224 − 7)/2) + 1 = 109.",
  "224 would require stride 1.",
  "111 forgets the final + 1 in the formula.",
  "Correct. floor((224 + 6 − 7)/2) + 1 = 111 + 1 = 112."
 ],
 "e": "The ResNet stem convolution halves 224 × 224 to 112 × 112.",
 "ref": "Module 4.6 · Two-dimensional convolution: nn.Conv2d"
},
{
 "id": "d4-p073",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of y after the following code runs?",
 "code": "pool = nn.MaxPool2d(kernel_size=3)\ny = pool(torch.randn(1, 8, 32, 32))",
 "o": [
  "[1, 8, 10, 10]",
  "[1, 8, 30, 30]",
  "[1, 8, 11, 11]",
  "[1, 8, 16, 16]"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. stride defaults to kernel_size = 3, so floor((32 − 3)/3) + 1 = 10.",
  "30 assumes stride 1.",
  "11 uses ceiling instead of the default floor (ceil_mode=False).",
  "16 assumes stride 2."
 ],
 "e": "MaxPool2d stride defaults to kernel_size.",
 "ref": "Module 4.6 · Pooling: nn.MaxPool2d and nn.AvgPool2d"
},
{
 "id": "d4-p074",
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 1,
 "q": "In torch.nn.MaxPool2d, the default value of stride is kernel_size.",
 "a": [
  0
 ],
 "x": [
  "True. stride=None means it takes the value of kernel_size.",
  "This would be false if the default were 1, as in Conv2d."
 ],
 "e": "Conv2d stride default 1; MaxPool2d stride default kernel_size.",
 "ref": "Module 4.6 · Pooling: nn.MaxPool2d and nn.AvgPool2d"
},
{
 "id": "d4-p075",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "How many learnable parameters does the following layer have?",
 "code": "conv2 = nn.Conv2d(6, 16, kernel_size=5)\nprint(sum(p.numel() for p in conv2.parameters()))",
 "o": [
  "2,400",
  "2,416",
  "416",
  "150"
 ],
 "a": [
  1
 ],
 "x": [
  "2,400 omits the 16 bias values.",
  "Correct. 16 × 6 × 5 × 5 = 2,400 weights plus 16 biases.",
  "416 counts weights as 16 × 25 + 16, ignoring the 6 input channels.",
  "150 is 6 × 5 × 5, the weights of one kernel only."
 ],
 "e": "Conv params = out × in × kH × kW + out.",
 "ref": "Module 4.6 · Two-dimensional convolution: nn.Conv2d"
},
{
 "id": "d4-p076",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 2,
 "q": "What is conv.weight.shape for nn.Conv2d(3, 16, kernel_size=3)?",
 "code": "conv = nn.Conv2d(3, 16, kernel_size=3)\nprint(conv.weight.shape)",
 "o": [
  "torch.Size([3, 16, 3, 3])",
  "torch.Size([16, 3, 3])",
  "torch.Size([16, 3, 3, 3])",
  "torch.Size([3, 3, 3, 16])"
 ],
 "a": [
  2
 ],
 "x": [
  "The output channel axis comes first, not the input channel axis.",
  "A 2-D convolution weight is 4-D.",
  "Correct. PyTorch stores [out_channels, in_channels, kH, kW].",
  "Channels-last ordering is used by TensorFlow kernels, not PyTorch."
 ],
 "e": "Conv2d weight: [out, in, kH, kW].",
 "ref": "Module 4.6 · Two-dimensional convolution: nn.Conv2d"
},
{
 "id": "d4-p077",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What are the shapes of output and hn?",
 "code": "rnn = nn.RNN(input_size=10, hidden_size=20, num_layers=1, batch_first=True)\ninputs = torch.randn(3, 5, 10)   # batch 3, seq len 5\nh0 = torch.zeros(1, 3, 20)\noutput, hn = rnn(inputs, h0)",
 "o": [
  "output [5, 3, 20], hn [1, 5, 20]",
  "output [3, 5, 20], hn [3, 1, 20]",
  "output [3, 20], hn [1, 3, 20]",
  "output [3, 5, 20], hn [1, 3, 20]"
 ],
 "a": [
  3
 ],
 "x": [
  "This treats the first input axis as sequence, which is batch_first=False behaviour.",
  "batch_first does not change hn, whose first axis is num_layers.",
  "output contains all time steps, so it keeps the sequence axis.",
  "Correct. With batch_first=True, output is [batch, seq, hidden]; hn is always [num_layers, batch, hidden]."
 ],
 "e": "batch_first affects input and output only, never h0 or hn.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-p078",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of hn?",
 "code": "rnn = nn.RNN(input_size=16, hidden_size=32, num_layers=2, bidirectional=True)\nx = torch.randn(12, 8, 16)  # seq 12, batch 8\noutput, hn = rnn(x)",
 "o": [
  "[4, 8, 32]",
  "[2, 8, 32]",
  "[4, 8, 64]",
  "[2, 8, 64]"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. hn is [num_layers × num_directions, batch, hidden] = [2 × 2, 8, 32].",
  "This ignores the factor of 2 for bidirectional.",
  "Directions are stacked on the first axis of hn, not concatenated in the hidden axis.",
  "This both ignores directions on axis 0 and doubles the hidden size."
 ],
 "e": "Bidirectional RNNs double the first axis of hn and the last axis of output.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-p079",
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 2,
 "q": "The default nonlinearity of torch.nn.RNN is relu.",
 "a": [
  1
 ],
 "x": [
  "This would be true only if nonlinearity='relu' were passed explicitly.",
  "False. The default is 'tanh'; 'relu' is the alternative."
 ],
 "e": "nn.RNN nonlinearity defaults to tanh.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-p080",
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about defining a model with nn.Module are correct?",
 "o": [
  "nn.Module is the base class of all neural network modules in PyTorch.",
  "Layers and parameters are created in __init__.",
  "forward defines how the output is computed from the input.",
  "A backward method must be written manually for each model."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. All models inherit from nn.Module.",
  "Correct. __init__ creates layers.",
  "Correct. forward defines forward propagation.",
  "Incorrect. Autograd generates the backward computation automatically."
 ],
 "e": "Override __init__ and forward; backward is automatic.",
 "ref": "Module 4.6 · Model construction with nn.Module"
},
{
 "id": "d4-p081",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "How many trainable parameters does this MLP have?",
 "code": "class MLP(nn.Module):\n    def __init__(self):\n        super().__init__()\n        self.hidden = nn.Linear(784, 256)\n        self.act = nn.ReLU()\n        self.output = nn.Linear(256, 10)\n    def forward(self, x):\n        return self.output(self.act(self.hidden(x)))",
 "o": [
  "200,960",
  "203,530",
  "203,264",
  "2,570"
 ],
 "a": [
  1
 ],
 "x": [
  "200,960 counts only the hidden layer.",
  "Correct. 784 × 256 + 256 = 200,960 and 256 × 10 + 10 = 2,570; total 203,530.",
  "203,264 omits both bias vectors (784 × 256 + 256 × 10).",
  "2,570 counts only the output layer."
 ],
 "e": "Linear params = in × out + out; ReLU has none.",
 "ref": "Module 4.6 · Model construction with nn.Module"
},
{
 "id": "d4-p082",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What does the following code print?",
 "code": "act = nn.LeakyReLU()\nprint(act(torch.tensor([-2.0, 0.0, 3.0])))",
 "o": [
  "tensor([0., 0., 3.])",
  "tensor([-0.2000, 0.0000, 3.0000])",
  "tensor([-0.0200, 0.0000, 3.0000])",
  "tensor([-2.0000, 0.0000, 3.0000])"
 ],
 "a": [
  2
 ],
 "x": [
  "That is the output of ReLU, which zeros negatives.",
  "That would correspond to a slope of 0.1.",
  "Correct. The default negative_slope is 0.01, so −2 becomes −0.02.",
  "That would be the identity function."
 ],
 "e": "LeakyReLU default negative_slope = 0.01.",
 "ref": "Module 4.6 · Activation functions"
},
{
 "id": "d4-p083",
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are valid ways to apply ReLU in PyTorch?",
 "o": [
  "layer = nn.ReLU(); y = layer(x)",
  "y = F.relu(x) with import torch.nn.functional as F",
  "y = torch.relu(x)",
  "y = nn.ReLU(x) as a direct function call on the tensor"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Instantiate the layer object, then call it.",
  "Correct. The functional form applies directly.",
  "Correct. torch.relu is also available.",
  "Incorrect. nn.ReLU's constructor takes options such as inplace, not the input tensor; it must be instantiated first and then called."
 ],
 "e": "nn classes are instantiated then called; F functions are applied directly.",
 "ref": "Module 4.6 · Activation functions"
},
{
 "id": "d4-p084",
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 3,
 "q": "A developer trains a 10-class classifier with criterion = nn.CrossEntropyLoss(). Which of the following statements are correct?",
 "o": [
  "The model should output raw logits of shape [N, 10].",
  "The targets should be class indices of shape [N] with dtype torch.long.",
  "A Softmax layer should be added before the loss to produce probabilities.",
  "The default reduction averages the loss over the batch.",
  "The loss combines LogSoftmax and NLLLoss."
 ],
 "a": [
  0,
  1,
  3,
  4
 ],
 "x": [
  "Correct. CrossEntropyLoss applies log-softmax itself.",
  "Correct. Class-index targets are the standard form.",
  "Incorrect. Adding Softmax normalizes twice and weakens the gradients.",
  "Correct. reduction='mean' is the default.",
  "Correct. That is the slide definition."
 ],
 "e": "CrossEntropyLoss takes logits and class indices; it already contains LogSoftmax.",
 "ref": "Module 4.6 · Loss functions"
},
{
 "id": "d4-p085",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What value does loss hold?",
 "code": "criterion = nn.MSELoss()\npred = torch.tensor([2.0, 4.0])\ntarget = torch.tensor([1.0, 1.0])\nloss = criterion(pred, target)",
 "o": [
  "2.0",
  "10.0",
  "2.5",
  "5.0"
 ],
 "a": [
  3
 ],
 "x": [
  "2.0 is the L1 (mean absolute) loss.",
  "10.0 is the sum, which would need reduction='sum'.",
  "2.5 divides the sum by 4 instead of 2.",
  "Correct. Squared errors are 1 and 9; their mean is 5."
 ],
 "e": "MSELoss default reduction is mean.",
 "ref": "Module 4.6 · Loss functions"
},
{
 "id": "d4-p086",
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following match the optimizer constructor defaults shown in HCIA-AI?",
 "o": [
  "Adam: lr=0.001, betas=(0.9, 0.999)",
  "AdamW: weight_decay=0.01",
  "RMSprop: alpha=0.99",
  "Adam: weight_decay=0.01",
  "Adagrad: eps=1e-10"
 ],
 "a": [
  0,
  1,
  2,
  4
 ],
 "x": [
  "Correct. Adam's defaults.",
  "Correct. AdamW's decoupled weight decay default.",
  "Correct. RMSprop smoothing coefficient.",
  "Incorrect. Adam's default weight_decay is 0; only AdamW defaults to 0.01.",
  "Correct. Adagrad's eps default."
 ],
 "e": "Adam and AdamW differ by weight_decay (0 versus 0.01).",
 "ref": "Module 4.6 · Optimizers and their defaults"
},
{
 "id": "d4-p087",
 "d": 4,
 "mod": "4.6",
 "t": "fill",
 "diff": 2,
 "q": "In torch.optim.Adam, the default value of the betas argument is (0.9, ______).",
 "a": [
  "0.999"
 ],
 "e": "Adam betas = (0.9, 0.999).",
 "ref": "Module 4.6 · Optimizers and their defaults"
},
{
 "id": "d4-p088",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "In the following training loop, which line is missing, causing gradients to accumulate across batches?",
 "code": "for inputs, labels in trainloader:\n    outputs = model(inputs)\n    loss = criterion(outputs, labels)\n    loss.backward()\n    optimizer.step()",
 "o": [
  "optimizer.zero_grad()",
  "model.eval()",
  "torch.no_grad()",
  "loss.item()"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. Without zero_grad, each backward call adds to the existing .grad values.",
  "eval() changes dropout and batch norm behaviour; it does not clear gradients.",
  "no_grad disables gradient tracking, which would prevent training.",
  "item() extracts a Python number; it does not affect gradients."
 ],
 "e": "PyTorch accumulates gradients; clear them every iteration.",
 "ref": "Module 4.6 · Putting it together: the training loop"
},
{
 "id": "d4-p089",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is printed?",
 "code": "w = torch.tensor(3.0, requires_grad=True)\nfor _ in range(2):\n    y = w ** 2\n    y.backward()\nprint(w.grad)",
 "o": [
  "tensor(6.)",
  "tensor(12.)",
  "tensor(9.)",
  "tensor(36.)"
 ],
 "a": [
  1
 ],
 "x": [
  "6 is the gradient from one call; the second call accumulates.",
  "Correct. Each backward adds dy/dw = 2w = 6, so two calls give 12.",
  "9 is y, not the gradient.",
  "36 squares the gradient; accumulation adds, it does not multiply."
 ],
 "e": "Gradients accumulate in .grad until zeroed.",
 "ref": "Module 4.6 · Putting it together: the training loop"
},
{
 "id": "d4-p090",
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following orderings of the steps inside one training iteration are correct in PyTorch?",
 "o": [
  "zero_grad → forward → loss → backward → step",
  "forward → loss → backward → step → zero_grad",
  "forward → loss → step → backward → zero_grad",
  "zero_grad → forward → backward → loss → step"
 ],
 "a": [
  0,
  1
 ],
 "x": [
  "Correct. The standard order.",
  "Correct. Clearing after step is equivalent, provided it happens before the next backward.",
  "Incorrect. step needs the gradients that backward produces, so it cannot come before backward.",
  "Incorrect. backward needs the loss, so the loss must be computed first."
 ],
 "e": "backward must follow the loss; step must follow backward; zero_grad must precede the next backward.",
 "ref": "Module 4.6 · Putting it together: the training loop"
},
{
 "id": "d4-p091",
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 2,
 "q": "BCELoss expects probabilities between 0 and 1, so a Sigmoid is normally applied to the model output before it.",
 "a": [
  0
 ],
 "x": [
  "True. BCELoss computes binary cross-entropy on probabilities; BCEWithLogitsLoss combines Sigmoid and BCE.",
  "This would be false if BCELoss took raw logits, which is BCEWithLogitsLoss."
 ],
 "e": "BCELoss: probabilities; BCEWithLogitsLoss: logits.",
 "ref": "Module 4.6 · Loss functions"
},
{
 "id": "d4-p092",
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 2,
 "q": "A speech-recognition team must train on audio frames whose alignment with transcript characters is unknown. Which PyTorch loss is designed for this?",
 "o": [
  "nn.MSELoss",
  "nn.BCELoss",
  "nn.CTCLoss",
  "nn.L1Loss"
 ],
 "a": [
  2
 ],
 "x": [
  "MSELoss is for regression.",
  "BCELoss is for binary classification.",
  "Correct. CTC (Connectionist Temporal Classification) aligns unaligned sequence data.",
  "L1Loss is for regression."
 ],
 "e": "CTCLoss handles unaligned input and target sequences.",
 "ref": "Module 4.6 · Loss functions"
},
{
 "id": "d4-p093",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 2,
 "q": "In the slide LeNet, what is the output feature map of the first convolutional layer for a 28 × 28 MNIST image?",
 "o": [
  "24 × 24 × 6",
  "14 × 14 × 6",
  "28 × 28 × 1",
  "28 × 28 × 6"
 ],
 "a": [
  3
 ],
 "x": [
  "24 × 24 would result without padding.",
  "14 × 14 × 6 is the output after the first pooling layer.",
  "Six kernels produce six channels, not one.",
  "Correct. Six 5 × 5 kernels with padding 2 and stride 1 keep 28 × 28."
 ],
 "e": "conv1: 28 × 28 × 6.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p094",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of x after the second pooling layer for a batch of 64 MNIST images?",
 "code": "x = torch.randn(64, 1, 28, 28)\nx = net.pool(net.relu(net.conv1(x)))\nx = net.pool(net.sigmoid(net.conv2(x)))\nprint(x.shape)",
 "o": [
  "[64, 16, 5, 5]",
  "[64, 16, 10, 10]",
  "[64, 6, 5, 5]",
  "[64, 16, 4, 4]"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. conv2 gives [64, 16, 10, 10]; 2 × 2 pooling with stride 2 halves it to 5 × 5.",
  "[64, 16, 10, 10] is the output of conv2 before pooling.",
  "After conv2 there are 16 channels, not 6.",
  "4 × 4 would be the result without padding in conv1 (24 → 12 → 8 → 4)."
 ],
 "e": "Shapes: 28 → 28 → 14 → 10 → 5.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p095",
 "d": 4,
 "mod": "4.7",
 "t": "fill",
 "diff": 3,
 "q": "In the slide LeNet, x.view(-1, 16*5*5) turns each sample into a vector of ______ values.",
 "a": [
  "400"
 ],
 "e": "16 × 5 × 5 = 400, the input size of fc1.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p096",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of y?",
 "code": "x = torch.randn(64, 16, 5, 5)\ny = x.view(-1, 16*5*5)",
 "o": [
  "[400, 64]",
  "[64, 400]",
  "[1, 25600]",
  "[64, 16, 25]"
 ],
 "a": [
  1
 ],
 "x": [
  "-1 is in the first position, so it becomes the inferred row count, 64.",
  "Correct. 64 × 16 × 5 × 5 = 25,600 values reshaped with 400 columns gives 64 rows.",
  "The second argument fixes 400 columns, not 25,600.",
  "view(-1, 400) produces a 2-D tensor."
 ],
 "e": "-1 lets PyTorch infer that dimension.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p097",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 2,
 "q": "Which pooling layer does the slide LeNet code define?",
 "o": [
  "nn.MaxPool2d(kernel_size=2, stride=2)",
  "nn.AvgPool2d(kernel_size=5, stride=1)",
  "nn.AvgPool2d(kernel_size=2, stride=2)",
  "nn.AdaptiveAvgPool2d(1)"
 ],
 "a": [
  2
 ],
 "x": [
  "Max pooling is introduced elsewhere in the course, but the LeNet code uses average pooling; the shapes would be the same.",
  "The window is 2 × 2 with stride 2, not 5 × 5.",
  "Correct. self.pool = nn.AvgPool2d(kernel_size=2, stride=2), consistent with the text on average pooling.",
  "Adaptive pooling is not used in the slide LeNet."
 ],
 "e": "Slide LeNet: AvgPool2d(2, 2), reused twice.",
 "ref": "Module 4.7 · Defining the layers: __init__"
},
{
 "id": "d4-p098",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "How many parameters does fc1 = nn.Linear(16*5*5, 120) have?",
 "o": [
  "48,000",
  "10,164",
  "400",
  "48,120"
 ],
 "a": [
  3
 ],
 "x": [
  "48,000 omits the 120 biases.",
  "10,164 is fc2 (120 × 84 + 84).",
  "400 is the input size, not the parameter count.",
  "Correct. 400 × 120 + 120 = 48,120."
 ],
 "e": "fc1 holds about 78% of LeNet's 61,706 parameters.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p099",
 "d": 4,
 "mod": "4.7",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following statements about the slide LeNet forward method are correct?",
 "o": [
  "ReLU is applied after conv1.",
  "Sigmoid is applied after conv2.",
  "ReLU is applied after fc1 and fc2.",
  "Softmax is applied after fc3 before returning."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. x = self.relu(self.conv1(x)) precedes the first pooling.",
  "Correct. The code calls self.sigmoid after conv2, although the text says ReLU follows the convolutions.",
  "Correct. Both hidden fully connected layers use ReLU.",
  "Incorrect. forward returns raw logits; CrossEntropyLoss applies log-softmax internally."
 ],
 "e": "Read the code: relu, pool, conv2, sigmoid, pool, view, fc1, relu, fc2, relu, fc3.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-p100",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "After transforms.ToTensor() and transforms.Normalize((0.1307,), (0.3081,)), what value does a white MNIST pixel (255) take, approximately?",
 "code": "transform = transforms.Compose([\n    transforms.ToTensor(),\n    transforms.Normalize((0.1307,), (0.3081,))\n])",
 "o": [
  "2.82",
  "1.00",
  "−0.42",
  "827.2"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. ToTensor gives 1.0; (1.0 − 0.1307)/0.3081 ≈ 2.82.",
  "1.00 is the value after ToTensor only.",
  "−0.42 is the normalized value of a black pixel (0).",
  "827.2 applies Normalize to 255 without ToTensor scaling."
 ],
 "e": "ToTensor scales to [0, 1]; Normalize computes (x − mean)/std.",
 "ref": "Module 4.7 · Pre-processing and loading MNIST"
},
{
 "id": "d4-p101",
 "d": 4,
 "mod": "4.7",
 "t": "tf",
 "diff": 2,
 "q": "In the MNIST transform, Normalize((0.1307,), (0.3081,)) is the step that scales raw pixel values from 0–255 into the range [0, 1].",
 "a": [
  1
 ],
 "x": [
  "This would be true of ToTensor, which performs the scaling.",
  "False. ToTensor scales to [0, 1] and reorders to C × H × W; Normalize then standardizes using the MNIST mean 0.1307 and standard deviation 0.3081."
 ],
 "e": "ToTensor scales; Normalize standardizes.",
 "ref": "Module 4.7 · Pre-processing and loading MNIST"
},
{
 "id": "d4-p102",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "In the slide training loop with batch_size=64 on the 60,000-image MNIST training set, how many times is the loss printed in one epoch?",
 "code": "for i, data in enumerate(trainloader, 0):\n    ...\n    if i % 100 == 99:\n        print(f'[Epoch {epoch+1}, Batch {i+1}] loss: {running_loss/100:.3f}')\n        running_loss = 0.0",
 "o": [
  "10",
  "9",
  "938",
  "6"
 ],
 "a": [
  1
 ],
 "x": [
  "A tenth print would need i = 999, beyond the last batch index 937.",
  "Correct. There are 938 batches (i = 0 to 937); i % 100 == 99 is true for i = 99, 199, ..., 899.",
  "938 is the number of batches, not the number of prints.",
  "6 does not follow from 938 batches and a 100-batch interval."
 ],
 "e": "Count batch indices satisfying i % 100 == 99.",
 "ref": "Module 4.7 · Training the network, line by line"
},
{
 "id": "d4-p103",
 "d": 4,
 "mod": "4.7",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following settings appear in the slide's LeNet-on-MNIST code?",
 "o": [
  "Training DataLoader with batch_size=64 and shuffle=True",
  "Test DataLoader with batch_size=1000 and shuffle=False",
  "optim.SGD with lr=0.01 and momentum=0.9",
  "Training for 10 epochs",
  "optim.Adam with lr=0.001"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. Training DataLoader with batch_size=64 and shuffle=True is stated in the course material for this topic.",
  "Correct. Test DataLoader with batch_size=1000 and shuffle=False is stated in the course material for this topic.",
  "Correct. Optim.SGD with lr=0.01 and momentum=0.9 is stated in the course material for this topic.",
  "Correct. for epoch in range(10).",
  "Incorrect. The case study uses SGD with momentum, not Adam."
 ],
 "e": "LeNet case: SGD(lr=0.01, momentum=0.9), 10 epochs, batches 64/1000.",
 "ref": "Module 4.7 · Training the network, line by line"
},
{
 "id": "d4-p104",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "Which code correctly restores the model saved with torch.save(net.state_dict(), 'lenet_mnist.pth') for inference?",
 "o": [
  "net = torch.load_state_dict('lenet_mnist.pth'); net.eval()",
  "net = LeNet.load('lenet_mnist.pth'); net.train()",
  "net = LeNet(); net.load_state_dict(torch.load('lenet_mnist.pth')); net.eval()",
  "net = torch.load('lenet_mnist.pth'); net.eval() with no class instance needed"
 ],
 "a": [
  2
 ],
 "x": [
  "There is no torch.load_state_dict function; load_state_dict is a method of the model instance.",
  "nn.Module has no load class method, and train() is the wrong mode for inference.",
  "Correct. Instantiate the architecture, load the parameter dictionary, then switch to eval mode.",
  "A state_dict file contains only tensors; torch.load returns a dictionary, not a model."
 ],
 "e": "state_dict: create instance → load_state_dict → eval().",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-p105",
 "d": 4,
 "mod": "4.7",
 "t": "fill",
 "diff": 2,
 "q": "In PyTorch, the dictionary that maps each layer to its parameter tensors, saved with torch.save(net.______(), path), is called the state dictionary.",
 "a": [
  "state_dict"
 ],
 "e": "net.state_dict() returns the parameters as an ordered dictionary.",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-p106",
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "How many keys does net.state_dict() contain for the slide LeNet?",
 "code": "net = LeNet()\nprint(len(net.state_dict()))",
 "o": [
  "5",
  "13",
  "8",
  "10"
 ],
 "a": [
  3
 ],
 "x": [
  "5 counts layers, but each layer has two entries.",
  "13 wrongly includes pool, relu and sigmoid, which have no parameters.",
  "8 omits one layer's weight and bias.",
  "Correct. conv1, conv2, fc1, fc2 and fc3 each contribute a weight and a bias."
 ],
 "e": "Only layers with parameters appear in the state dictionary.",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-p107",
 "d": 4,
 "mod": "4.7",
 "t": "tf",
 "diff": 3,
 "q": "In PyTorch 2.6 and later, torch.load defaults to weights_only=True, so loading a model saved with torch.save(net, path) requires weights_only=False.",
 "a": [
  0
 ],
 "x": [
  "True. The safe default refuses arbitrary pickled objects; a full model needs weights_only=False and only trusted files should be loaded.",
  "This would be false for older PyTorch releases, where weights_only defaulted to False as in the slide code."
 ],
 "e": "Prefer saving state_dict; full-model loading needs weights_only=False in current PyTorch.",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-p108",
 "d": 4,
 "mod": "4.7",
 "t": "tf",
 "diff": 2,
 "q": "Calling net.eval() disables gradient computation for all subsequent operations.",
 "a": [
  1
 ],
 "x": [
  "This would be true of torch.no_grad(), which disables gradient tracking.",
  "False. eval() switches layers such as dropout and batch normalization to inference behaviour; gradients are still tracked unless torch.no_grad() is used."
 ],
 "e": "eval() changes layer behaviour; no_grad() disables autograd.",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-p109",
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 1,
 "q": "How many images does the flower dataset used in the HCIA-AI ResNet-50 example contain?",
 "o": [
  "3,670",
  "3,760",
  "5,000",
  "60,000"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. 633 + 898 + 641 + 699 + 799 = 3,670.",
  "3,760 swaps digits of the correct total.",
  "5,000 confuses the five classes with the image count.",
  "60,000 is the size of MNIST or CIFAR-10."
 ],
 "e": "Flowers: 3,670 images, five classes.",
 "ref": "Module 4.8 · Example: ResNet-50 for flower classification"
},
{
 "id": "d4-p110",
 "d": 4,
 "mod": "4.8",
 "t": "fill",
 "diff": 2,
 "q": "In the HCIA-AI flower dataset, the class with the most images (898) is ______.",
 "a": [
  "dandelion",
  "dandelions"
 ],
 "e": "Daisies 633, dandelions 898, roses 641, sunflowers 699, tulips 799.",
 "ref": "Module 4.8 · Example: ResNet-50 for flower classification"
},
{
 "id": "d4-p111",
 "d": 4,
 "mod": "4.8",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about ResNet-50 in HCIA-AI are correct?",
 "o": [
  "It was proposed by Kaiming He in 2015.",
  "It won first place in the ILSVRC 2015 image classification competition.",
  "Residual connections mitigate the degradation problem.",
  "It was the first network to use convolution."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. It was proposed by Kaiming He in 2015 is stated in the course material for this topic.",
  "Correct. It won first place in the ILSVRC 2015 image classification competition is stated in the course material for this topic.",
  "Correct. This enables deeper networks.",
  "Incorrect. Convolutional networks such as LeNet long predate ResNet."
 ],
 "e": "ResNet: residual learning, 2015, ILSVRC 2015 winner.",
 "ref": "Module 4.8 · ResNet and model training"
},
{
 "id": "d4-p112",
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 3,
 "q": "When fine-tuning an ImageNet-pretrained ResNet-50 for the five flower classes, which line correctly replaces the final layer?",
 "code": "model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)\n# replace the classification head",
 "o": [
  "model.fc = nn.Linear(5, 2048)",
  "model.fc = nn.Linear(model.fc.in_features, 5)",
  "model.conv1 = nn.Conv2d(3, 5, kernel_size=7)",
  "model.fc = nn.Softmax(dim=5)"
 ],
 "a": [
  1
 ],
 "x": [
  "The arguments are reversed; in_features must be 2,048.",
  "Correct. The new layer maps the 2,048 features to 5 class logits.",
  "Fine-tuning modifies the last layer, not the first convolution.",
  "Softmax has no learnable parameters and dim=5 does not exist for [N, 2048] input."
 ],
 "e": "Replace the last layer so its output size equals the number of new classes.",
 "ref": "Module 4.8 · ResNet and model training"
},
{
 "id": "d4-p113",
 "d": 4,
 "mod": "4.8",
 "t": "tf",
 "diff": 2,
 "q": "Model inference does not update the model weight parameters, so its hardware requirements are lower than those of training.",
 "a": [
  0
 ],
 "x": [
  "True. That is the slide's conclusion about deployment.",
  "This would be false if inference stored gradients and updated weights, which only training does."
 ],
 "e": "Inference uses fixed weights.",
 "ref": "Module 4.8 · Model deployment"
},
{
 "id": "d4-p114",
 "d": 4,
 "mod": "4.8",
 "t": "tf",
 "diff": 2,
 "q": "In knowledge distillation, useful information is extracted from a small network and migrated to a larger complex network.",
 "a": [
  1
 ],
 "x": [
  "This would be true only if the roles were reversed; the large network is the teacher.",
  "False. Distillation migrates knowledge from the large complex network (teacher) to the smaller network (student)."
 ],
 "e": "Teacher = large network; student = small network.",
 "ref": "Module 4.8 · Compression methods: pruning and knowledge distillation"
},
{
 "id": "d4-p115",
 "d": 4,
 "mod": "4.8",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about knowledge distillation are correct?",
 "o": [
  "It is a model compression technology based on transfer learning.",
  "The large complex network acts as the teacher.",
  "The small network can achieve similar performance with fewer computing resources.",
  "It works by setting the teacher's weights to zero."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. It is a model compression technology based on transfer learning is stated in the course material for this topic.",
  "Correct. The small network is the student.",
  "Correct. That is the goal.",
  "Incorrect. Zeroing weights describes pruning."
 ],
 "e": "Distillation: teacher to student knowledge transfer.",
 "ref": "Module 4.8 · Compression methods: pruning and knowledge distillation"
},
{
 "id": "d4-p116",
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 2,
 "q": "A government office wants to run a quantized open-source LLM on a CPU-only server without installing PyTorch or TensorFlow. Which tool from HCIA-AI fits?",
 "o": [
  "TFX",
  "torch.jit",
  "Llama.cpp",
  "ModelArts training jobs"
 ],
 "a": [
  2
 ],
 "x": [
  "TFX is a TensorFlow production pipeline platform.",
  "torch.jit is part of PyTorch, which the office wants to avoid.",
  "Correct. Llama.cpp is a C++ LLM inference tool that needs no AI framework.",
  "ModelArts is a cloud platform; it does not meet the on-premises, framework-free requirement."
 ],
 "e": "Llama.cpp: C++, LLM inference, no AI framework required.",
 "ref": "Module 4.8 · Deployment tool: Llama.cpp"
},
{
 "id": "d4-p117",
 "d": 4,
 "mod": "4.8",
 "t": "fill",
 "diff": 1,
 "q": "If no local development environment is available, HCIA-AI recommends Huawei Cloud's ______ platform for development, training and deployment.",
 "a": [
  "ModelArts",
  "Model Arts"
 ],
 "e": "ModelArts manages the entire AI workflow.",
 "ref": "Module 4.8 · Example: ResNet-50 for flower classification"
},
{
 "id": "d4-p118",
 "d": 4,
 "mod": "4.8",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following are effects of increasing the number of model parameters described in HCIA-AI?",
 "o": [
  "Data-transfer overhead grows when memory bandwidth is limited.",
  "If video RAM is insufficient, the model may have to run on the CPU, lowering performance.",
  "More storage, compute and video RAM are needed, raising deployment cost.",
  "Inference no longer requires a model file."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. An inference performance effect.",
  "Correct. An inference performance effect.",
  "Correct. A deployment cost effect.",
  "Incorrect. Inference always needs the model weights."
 ],
 "e": "Bigger models hurt inference performance and raise deployment cost, motivating compression.",
 "ref": "Module 4.8 · Why model compression is needed"
},
{
 "id": "d4-p119",
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 2,
 "q": "In the AI application development process, which step comes immediately after model training in the model stage?",
 "o": [
  "Hyper-parameter definition",
  "Data collection",
  "Model prediction",
  "Model saving"
 ],
 "a": [
  3
 ],
 "x": [
  "Hyper-parameters are defined before training.",
  "Data collection belongs to data preparation, before modelling.",
  "Prediction happens after deployment.",
  "Correct. The order is hyper-parameter definition, structure building, training, saving, testing."
 ],
 "e": "Model stage order: hyper-parameters, structure, training, saving, testing.",
 "ref": "Module 4.8 · The AI application development process"
},
{
 "id": "d4-p120",
 "d": 4,
 "mod": "4.8",
 "t": "tf",
 "diff": 1,
 "q": "Image classification is described in HCIA-AI as the most basic computer vision application and falls into the supervised learning category.",
 "a": [
  0
 ],
 "x": [
  "True. That is how the slide introduces the ResNet-50 example.",
  "This would be false if image classification were unsupervised; it learns from labelled images."
 ],
 "e": "Image classification = supervised.",
 "ref": "Module 4.8 · Example: ResNet-50 for flower classification"
}
);
