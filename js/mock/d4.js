window.MOCKQB = window.MOCKQB || [];
window.MOCKQB.push(
{
 "id": "d4-m001",
 "m": 1,
 "d": 4,
 "mod": "4.1",
 "t": "single",
 "diff": 2,
 "q": "Which function of an AI development framework compiles user code and implements high-performance training through full-stack hardware-software synergy?",
 "o": [
  "Compiling and execution",
  "Development APIs",
  "Data pre-processing",
  "Debugging and tuning"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. That is function 04 as described on the slide.",
  "Development APIs provide integrated full-process APIs for developers.",
  "Data pre-processing converts and enhances audio, video, image and text data.",
  "Debugging and tuning provides visualized views of training."
 ],
 "e": "Compiling and execution = code compilation plus hardware-software synergy for training speed.",
 "ref": "Module 4.1 · The five core functions"
},
{
 "id": "d4-m002",
 "m": 1,
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 1,
 "q": "Which organization designed TensorFlow?",
 "o": [
  "Meta",
  "Google",
  "Baidu",
  "Huawei"
 ],
 "a": [
  1
 ],
 "x": [
  "Meta released PyTorch.",
  "Correct. TensorFlow is Google's end-to-end open-source ML platform.",
  "Baidu developed PaddlePaddle.",
  "Huawei developed MindSpore."
 ],
 "e": "TensorFlow and JAX come from Google.",
 "ref": "Module 4.2 · TensorFlow"
},
{
 "id": "d4-m003",
 "m": 1,
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "A DataLoader yields MNIST batches. What is the shape of images?",
 "code": "loader = DataLoader(torchvision.datasets.MNIST('./data', train=True, download=True,\n                    transform=transforms.ToTensor()), batch_size=32)\nimages, labels = next(iter(loader))\nprint(images.shape)",
 "o": [
  "[32, 28, 28, 1]",
  "[32, 28, 28]",
  "[32, 1, 28, 28]",
  "[1, 32, 28, 28]"
 ],
 "a": [
  2
 ],
 "x": [
  "NHWC is TensorFlow's default; PyTorch uses NCHW.",
  "ToTensor keeps the channel axis even for grayscale images.",
  "Correct. ToTensor gives [1, 28, 28] per image in C × H × W order; batching adds N = 32 in front.",
  "The batch dimension comes first, not second."
 ],
 "e": "PyTorch image batches are NCHW.",
 "ref": "Module 4.3 · Data format after loading: NCHW and NHWC"
},
{
 "id": "d4-m004",
 "m": 1,
 "d": 4,
 "mod": "4.4",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following statements about computational graphs are correct?",
 "o": [
  "A computational graph is a standardized way for frameworks to express neural network models.",
  "It helps the framework quickly perform automatic differentiation.",
  "It helps find network parallelism and optimization points.",
  "Its nodes represent data flows and its edges represent operations."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. It represents mathematical functions in graph theory language.",
  "Correct. Gradients follow the graph edges.",
  "Correct. The structure reveals independent operations that can run in parallel.",
  "Incorrect. It is reversed: nodes are operations, edges are data flows."
 ],
 "e": "Graphs speed autodiff and expose parallelism and optimization points.",
 "ref": "Module 4.4 · What a computational graph is"
},
{
 "id": "d4-m005",
 "m": 1,
 "d": 4,
 "mod": "4.5",
 "t": "tf",
 "diff": 2,
 "q": "torch.utils.data.DataLoader provides batch loading, data shuffling and multi-process data loading, and a Dataset object must be passed to it.",
 "a": [
  0
 ],
 "x": [
  "True. Those are the functions and the requirement stated on the slide.",
  "This would be false if DataLoader could generate data without a Dataset, which it cannot."
 ],
 "e": "DataLoader wraps a Dataset.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-m006",
 "m": 1,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of out?",
 "code": "block = nn.Sequential(\n    nn.Conv2d(5, 10, kernel_size=3, padding=1),\n    nn.ReLU(),\n    nn.MaxPool2d(2)\n)\nout = block(torch.randn(2, 5, 14, 14))",
 "o": [
  "[2, 10, 14, 14]",
  "[2, 10, 8, 8]",
  "[2, 5, 7, 7]",
  "[2, 10, 7, 7]"
 ],
 "a": [
  3
 ],
 "x": [
  "This omits the pooling step.",
  "8 would need ceil rounding on an odd size; 14/2 is exactly 7.",
  "Pooling does not change the channel count; conv produces 10 channels.",
  "Correct. conv keeps 14 × 14 (padding 1, kernel 3); MaxPool2d(2) halves it to 7 × 7 with 10 channels."
 ],
 "e": "Conv with k=3, p=1 preserves size; MaxPool2d(2) halves it.",
 "ref": "Module 4.6 · Pooling: nn.MaxPool2d and nn.AvgPool2d"
},
{
 "id": "d4-m007",
 "m": 1,
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are arguments of torch.nn.RNN with the default values given in HCIA-AI?",
 "o": [
  "num_layers=1",
  "nonlinearity='tanh'",
  "batch_first=False",
  "bidirectional=True"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Num_layers=1 is stated in the course material for this topic.",
  "Correct. Nonlinearity='tanh' is stated in the course material for this topic.",
  "Correct. Batch_first=False is stated in the course material for this topic.",
  "Incorrect. bidirectional defaults to False."
 ],
 "e": "nn.RNN defaults: one layer, tanh, sequence-first layout, unidirectional.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-m008",
 "m": 1,
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 2,
 "q": "In the slide LeNet, the second convolutional layer is defined as nn.Conv2d(6, 16, kernel_size=5, stride=1). Why must its first argument be 6?",
 "o": [
  "Because conv1 outputs 6 channels, which become conv2's input channels",
  "Because MNIST images have 6 colour channels",
  "Because the pooling layer creates 6 channels",
  "Because there are 6 fully connected layers"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. in_channels must equal the previous layer's out_channels.",
  "MNIST images are grayscale with 1 channel.",
  "Pooling keeps the channel count; it does not create channels.",
  "LeNet has three fully connected layers in the code, and their number does not determine conv2's input."
 ],
 "e": "Channel counts must chain from layer to layer.",
 "ref": "Module 4.7 · Defining the layers: __init__"
},
{
 "id": "d4-m009",
 "m": 1,
 "d": 4,
 "mod": "4.7",
 "t": "tf",
 "diff": 2,
 "q": "In the slide LeNet, the self.pool layer can be reused after both convolutional layers because pooling has no learnable parameters.",
 "a": [
  0
 ],
 "x": [
  "True. AvgPool2d holds no weights, so one object serves both positions.",
  "This would be false if pooling had weights that would be shared unintentionally."
 ],
 "e": "Parameter-free layers such as pooling and ReLU can be reused.",
 "ref": "Module 4.7 · Defining the layers: __init__"
},
{
 "id": "d4-m010",
 "m": 1,
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 2,
 "q": "After deployment, which two settings does HCIA-AI specify for running PyTorch inference on test data?",
 "o": [
  "Enable model.train() and call optimizer.step()",
  "Disable gradient calculation with torch.no_grad() and enable eval mode with model.eval()",
  "Use torch.jit.trace and set requires_grad=True",
  "Call loss.backward() and zero_grad()"
 ],
 "a": [
  1
 ],
 "x": [
  "Training mode and parameter updates are not part of inference.",
  "Correct. Both are listed under model loading and prediction.",
  "Tracing is optional optimization, and requiring gradients is unnecessary for inference.",
  "Backward and zero_grad belong to training."
 ],
 "e": "Inference: model.eval() plus torch.no_grad().",
 "ref": "Module 4.8 · Model loading and prediction"
},
{
 "id": "d4-m011",
 "m": 1,
 "d": 4,
 "mod": "4.2",
 "t": "fill",
 "diff": 2,
 "q": "JAX is compiled for CPUs, GPUs and TPUs using the ______ compiler from TensorFlow.",
 "a": [
  "XLA",
  "Accelerated Linear Algebra"
 ],
 "e": "JAX = NumPy-like API + Autograd + XLA.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-m012",
 "m": 1,
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following pairings of torchvision module and task are correct?",
 "o": [
  "torchvision.utils: create an image grid to visualize a batch",
  "torchvision.transforms: random flips and colour conversion for augmentation",
  "torchvision.models: load a pre-trained DenseNet for transfer learning",
  "torchvision.datasets: save tensors as image files"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. make_grid and save_image live in torchvision.utils.",
  "Correct. Augmentation and pre-processing are in torchvision.transforms.",
  "Correct. Pre-trained architectures are in torchvision.models.",
  "Incorrect. Saving tensors as images is a torchvision.utils function; datasets provides data such as MNIST and COCO."
 ],
 "e": "torchvision: datasets (data), transforms (pre-processing), models (networks), utils (visualization).",
 "ref": "Module 4.5 · torchvision"
},
{
 "id": "d4-m013",
 "m": 2,
 "d": 4,
 "mod": "4.1",
 "t": "tf",
 "diff": 1,
 "q": "With an AI framework, developers can focus on the service logic of applications without worrying about the underlying mathematical and computing details.",
 "a": [
  0
 ],
 "x": [
  "True. That is a direct statement from the front-end interface slide.",
  "This would be false only if frameworks exposed raw hardware programming, which they abstract away."
 ],
 "e": "Frameworks encapsulate CNN, RNN and other components.",
 "ref": "Module 4.1 · Front-end programming interface"
},
{
 "id": "d4-m014",
 "m": 2,
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "Which TensorFlow tool is used to create and manage a production machine learning pipeline when moving trained models from research to production?",
 "o": [
  "TensorFlow Lite",
  "TensorFlow.js",
  "TensorFlow Extended (TFX)",
  "Distribution Strategy API"
 ],
 "a": [
  2
 ],
 "x": [
  "TensorFlow Lite is for on-device inference.",
  "TensorFlow.js targets JavaScript environments.",
  "Correct. TFX is the end-to-end production pipeline platform.",
  "The Distribution Strategy API is for distributed training."
 ],
 "e": "Production pipelines: TFX.",
 "ref": "Module 4.2 · TensorFlow"
},
{
 "id": "d4-m015",
 "m": 2,
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "What does the code print?",
 "code": "t = torch.tensor([[1.0, 2.0, 3.0], [4.0, 5.0, 6.0]])\nprint(t.dim(), t.numel(), t.dtype)",
 "o": [
  "6 2 torch.float32",
  "2 6 torch.int64",
  "3 6 torch.float64",
  "2 6 torch.float32"
 ],
 "a": [
  3
 ],
 "x": [
  "The values are swapped: rank is 2, element count is 6.",
  "The list contains floats, so the dtype is float32, not int64.",
  "The rank is 2 and the default floating dtype is float32.",
  "Correct. Shape [2, 3] gives dim() = 2 and numel() = 6; 1.0-style literals give float32."
 ],
 "e": "Rank counts axes; numel counts elements.",
 "ref": "Module 4.3 · Tensor attributes"
},
{
 "id": "d4-m016",
 "m": 2,
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 2,
 "q": "In TensorFlow 1.x, which mode is used by default?",
 "o": [
  "Static graph mode",
  "Dynamic graph mode",
  "Eager mode via tf.function",
  "TorchScript mode"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. TF 1.x builds a static graph and runs it in a Session.",
  "Dynamic mode is the default in TF 2.x.",
  "tf.function creates static graphs in TF 2.x; it is not eager mode.",
  "TorchScript is PyTorch's static graph format."
 ],
 "e": "TF 1.x static; TF 2.x dynamic.",
 "ref": "Module 4.4 · Graph modes in TensorFlow and PyTorch"
},
{
 "id": "d4-m017",
 "m": 2,
 "d": 4,
 "mod": "4.4",
 "t": "multi",
 "diff": 3,
 "q": "A team compares graph modes for a mobile banking app's on-device model. Which of the following considerations are consistent with HCIA-AI?",
 "o": [
  "Static graphs usually give higher runtime performance on mobile devices.",
  "Static graphs can be exported in a framework-independent format.",
  "Dynamic graphs make it easier to debug during development.",
  "Dynamic graphs can always be optimized more thoroughly than static graphs."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Consistent. Deployment-friendliness is a static-graph advantage.",
  "Consistent. Portability is a static-graph advantage.",
  "Consistent. Easy debugging is a dynamic-graph advantage.",
  "Inconsistent. Dynamic graphs cannot be optimized as thoroughly."
 ],
 "e": "Develop dynamically, deploy statically.",
 "ref": "Module 4.4 · Static versus dynamic graphs"
},
{
 "id": "d4-m018",
 "m": 2,
 "d": 4,
 "mod": "4.5",
 "t": "single",
 "diff": 3,
 "q": "What does len(ds) return?",
 "code": "class Pairs(Dataset):\n    def __init__(self):\n        self.x = torch.tensor([[1., 2.], [3., 4.], [5., 6.]])\n        self.labels = torch.tensor([0, 1, 0])\n    def __len__(self):\n        return len(self.labels)\n    def __getitem__(self, i):\n        return self.x[i], self.labels[i]\nds = Pairs()",
 "o": [
  "6",
  "3",
  "2",
  "1"
 ],
 "a": [
  1
 ],
 "x": [
  "6 is the total number of feature values, not samples.",
  "Correct. __len__ returns len(self.labels), which is 3.",
  "2 is the number of features per sample.",
  "1 would be the DataLoader default batch size, unrelated to len(ds)."
 ],
 "e": "__len__ defines the number of samples in a Dataset.",
 "ref": "Module 4.5 · Dataset and DataLoader"
},
{
 "id": "d4-m019",
 "m": 2,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What does the code print?",
 "code": "import math\nsm = nn.Softmax(dim=1)\nprint(sm(torch.tensor([[0.0, math.log(3)]])))",
 "o": [
  "tensor([[0.5000, 0.5000]])",
  "tensor([[0.0000, 1.0000]])",
  "tensor([[0.2500, 0.7500]])",
  "tensor([[0.0000, 1.0986]])"
 ],
 "a": [
  2
 ],
 "x": [
  "Equal probabilities would need equal inputs.",
  "Softmax never gives exactly 0 for finite inputs.",
  "Correct. e^0 = 1 and e^(ln 3) = 3, so softmax gives 1/4 and 3/4.",
  "That is the input itself; ln 3 ≈ 1.0986."
 ],
 "e": "softmax(x)_i = e^(x_i) / Σ e^(x_j).",
 "ref": "Module 4.6 · Activation functions"
},
{
 "id": "d4-m020",
 "m": 2,
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 2,
 "q": "nn.PReLU differs from nn.LeakyReLU because its negative slope is a learnable parameter.",
 "a": [
  0
 ],
 "x": [
  "True. PReLU learns its slope (initialized to 0.25); LeakyReLU uses a fixed negative_slope, 0.01 by default.",
  "This would be false if both used fixed slopes, but only LeakyReLU does."
 ],
 "e": "PReLU: learnable slope; LeakyReLU: fixed slope.",
 "ref": "Module 4.6 · Activation functions"
},
{
 "id": "d4-m021",
 "m": 2,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What value does w hold after the code runs?",
 "code": "w = torch.tensor(0.80, requires_grad=True)\nopt = torch.optim.SGD([w], lr=0.01)\nloss = 0.5 * w       # d(loss)/dw = 0.5\nopt.zero_grad()\nloss.backward()\nopt.step()",
 "o": [
  "0.805",
  "0.750",
  "0.300",
  "0.795"
 ],
 "a": [
  3
 ],
 "x": [
  "0.805 adds the step instead of subtracting it.",
  "0.750 uses lr = 0.1.",
  "0.300 uses lr = 1.0.",
  "Correct. With lr = 0.01 and gradient 0.5, w ← 0.80 − 0.005 = 0.795."
 ],
 "e": "SGD: w ← w − lr · grad.",
 "ref": "Module 4.6 · Optimizers and their defaults"
},
{
 "id": "d4-m022",
 "m": 2,
 "d": 4,
 "mod": "4.7",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following are slide inconsistencies in the LeNet case study that a careful reader should note?",
 "o": [
  "The text says ReLU follows the convolutional layers, but the code applies sigmoid after conv2.",
  "The final line calls model.eval() although the variable is named net.",
  "The slide names the 400 → 120 stage Conv3, while the code implements it as fc1.",
  "The code applies a softmax layer before CrossEntropyLoss."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. forward uses self.sigmoid after conv2.",
  "Correct. It should be net.eval().",
  "Correct. The convolution with 120 5 × 5 kernels is equivalent to the fully connected fc1.",
  "Incorrect. The code returns raw logits; no softmax is applied."
 ],
 "e": "Read code and text separately; answer code questions from the code.",
 "ref": "Module 4.7 · The task and the network design"
},
{
 "id": "d4-m023",
 "m": 2,
 "d": 4,
 "mod": "4.8",
 "t": "fill",
 "diff": 2,
 "q": "In knowledge distillation, the large complex network is called the teacher and the small network is called the ______.",
 "a": [
  "student"
 ],
 "e": "Distillation transfers knowledge from teacher to student.",
 "ref": "Module 4.8 · Compression methods: pruning and knowledge distillation"
},
{
 "id": "d4-m024",
 "m": 2,
 "d": 4,
 "mod": "4.3",
 "t": "multi",
 "diff": 3,
 "q": "An engineer runs the following export code. Which of the following statements are correct?",
 "code": "model.eval()\ndummy = torch.randn(1, 1, 28, 28)\ntorch.onnx.export(model, dummy, 'lenet.onnx',\n                  input_names=['input'], output_names=['logits'])",
 "o": [
  "The resulting .onnx file can be used to migrate the model to another framework or to an inference engine such as TensorRT.",
  "The dummy input supplies an example of the expected input shape for the export.",
  "The export uses the torch.onnx module described among the common PyTorch modules.",
  "The .onnx file is PyTorch's default format for resuming interrupted training."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. ONNX is a general model expression for migration between frameworks and inference engines.",
  "Correct. The exporter runs the model on the example input to record the graph.",
  "Correct. torch.onnx exports and loads models in the ONNX format.",
  "Incorrect. Resuming training is associated with checkpoints; PyTorch's default format is .pt/.pth."
 ],
 "e": "ONNX = cross-framework exchange format produced by torch.onnx.export.",
 "ref": "Module 4.3 · Model file formats"
},
{
 "id": "d4-m025",
 "m": 3,
 "d": 4,
 "mod": "4.1",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following steps belong to the 'computing optimization and scheduling' work performed by an AI framework?",
 "o": [
  "Converting the model into a computational graph",
  "Graph optimization",
  "Memory management",
  "Writing requirement specifications"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Converting the model into a computational graph is stated in the course material for this topic.",
  "Correct. Graph optimization is stated in the course material for this topic.",
  "Correct. Memory management is stated in the course material for this topic.",
  "Incorrect. Requirement analysis is a human project activity, not framework scheduling."
 ],
 "e": "Graph conversion, optimization, scheduling, memory management, hardware-based training.",
 "ref": "Module 4.1 · Computing optimization and scheduling"
},
{
 "id": "d4-m026",
 "m": 3,
 "d": 4,
 "mod": "4.2",
 "t": "tf",
 "diff": 2,
 "q": "Compared with TensorFlow 2.x, JAX provides functional programming APIs and higher computing efficiency.",
 "a": [
  0
 ],
 "x": [
  "True. Both points appear on the JAX slide.",
  "This would be false if JAX were object-oriented and slower, which contradicts the slide."
 ],
 "e": "JAX: functional APIs, higher efficiency.",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-m027",
 "m": 3,
 "d": 4,
 "mod": "4.2",
 "t": "single",
 "diff": 2,
 "q": "A data scientist installs JAX with GPU support on a Linux server with CUDA 12. Which command from HCIA-AI is appropriate?",
 "o": [
  "pip install -U \"jax[cuda12]\"",
  "pip install jax-tpu",
  "pip install torch jax",
  "pip install tensorflow-jax"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. The slide shows this command for GPU installation.",
  "This is not the command shown; the CPU command is pip install jax.",
  "Installing PyTorch is unrelated to JAX GPU support.",
  "No such package is listed."
 ],
 "e": "CPU: pip install jax; GPU: pip install -U \"jax[cuda12]\".",
 "ref": "Module 4.2 · JAX"
},
{
 "id": "d4-m028",
 "m": 3,
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 2,
 "q": "Why do formats such as TFRecord improve training throughput on large datasets?",
 "o": [
  "They compress model weights to int8",
  "They reduce disk and network I/O by storing serialized data in linearly readable files",
  "They convert NHWC tensors into NCHW",
  "They store gradients for resuming training"
 ],
 "a": [
  1
 ],
 "x": [
  "Weight compression is a deployment technique, not a data format.",
  "Correct. Fewer, sequential reads cut I/O overhead.",
  "Layout conversion is done with permute, not by the file format.",
  "Resuming training uses checkpoints."
 ],
 "e": "Serialized data formats cut I/O.",
 "ref": "Module 4.3 · TFRecord and serialized data"
},
{
 "id": "d4-m029",
 "m": 3,
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "In the slide's TensorFlow static-graph code, what is the role of feed_dict={x: input_data.eval()}?",
 "code": "with tf.Session() as sess:\n    sess.run(tf.global_variables_initializer())\n    for _ in range(iterations):\n        sess.run(y, feed_dict={x: input_data.eval()})",
 "o": [
  "It initializes the variable W",
  "It converts the static graph into eager mode",
  "It supplies actual values to the placeholder x when the graph is run",
  "It defines the shape of x"
 ],
 "a": [
  2
 ],
 "x": [
  "W is initialized by tf.global_variables_initializer().",
  "feed_dict does not change execution mode.",
  "Correct. Placeholders receive data through feed_dict at sess.run time.",
  "The shape is defined in tf.placeholder(..., shape=[None, 1024])."
 ],
 "e": "Static graph: placeholder declared, data fed at run time.",
 "ref": "Module 4.4 · TensorFlow static graph example, line by line"
},
{
 "id": "d4-m030",
 "m": 3,
 "d": 4,
 "mod": "4.5",
 "t": "fill",
 "diff": 2,
 "q": "The torchvision dataset class that assumes all files in one folder belong to the same category is called ______.",
 "a": [
  "ImageFolder",
  "torchvision.datasets.ImageFolder"
 ],
 "e": "ImageFolder maps sub-folders to classes.",
 "ref": "Module 4.5 · Other ways to construct datasets"
},
{
 "id": "d4-m031",
 "m": 3,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What is the shape of output?",
 "code": "rnn = nn.RNN(input_size=8, hidden_size=12, bidirectional=True)\noutput, hn = rnn(torch.randn(7, 4, 8))",
 "o": [
  "[4, 7, 24]",
  "[7, 4, 12]",
  "[2, 4, 12]",
  "[7, 4, 24]"
 ],
 "a": [
  3
 ],
 "x": [
  "That would be the batch_first=True layout.",
  "Bidirectional output concatenates both directions, doubling the hidden size.",
  "That is the shape of hn, not output.",
  "Correct. batch_first is False, so output is [seq_len, batch, D × hidden] = [7, 4, 2 × 12]."
 ],
 "e": "Bidirectional RNN output last axis = 2 × hidden_size.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-m032",
 "m": 3,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "The developer runs this code and gets an error. What is the cause?",
 "code": "rnn = nn.RNN(input_size=10, hidden_size=20, num_layers=1, batch_first=True)\ninputs = torch.randn(5, 3, 10)\nh0 = torch.zeros(1, 3, 20)\noutput, hn = rnn(inputs, h0)",
 "o": [
  "h0 declares batch size 3, but with batch_first=True the input's batch size is 5",
  "input_size must equal hidden_size",
  "nn.RNN does not accept an initial hidden state",
  "batch_first must be False when h0 is passed"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. With batch_first=True, (5, 3, 10) is read as batch 5, sequence 3, so h0 must be (1, 5, 20).",
  "input_size and hidden_size may differ (10 and 20 are valid).",
  "nn.RNN accepts an optional h0.",
  "h0 can be passed with either layout; its shape is always [layers × D, batch, hidden]."
 ],
 "e": "batch_first changes how the input is read, so h0 must match the batch on axis 0 of the input.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-m033",
 "m": 3,
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 2,
 "q": "torch.nn.L1Loss computes the average of the squared differences between the predicted and actual values.",
 "a": [
  1
 ],
 "x": [
  "This would be true of MSELoss, which averages squared differences.",
  "False. L1Loss averages absolute differences."
 ],
 "e": "L1 = mean absolute error; MSE = mean squared error.",
 "ref": "Module 4.6 · Loss functions"
},
{
 "id": "d4-m034",
 "m": 3,
 "d": 4,
 "mod": "4.7",
 "t": "multi",
 "diff": 3,
 "q": "A model was saved with torch.save(net, 'lenet_mnist.pth'). Which of the following statements are correct?",
 "o": [
  "The file contains the pickled model object, including structure and parameters.",
  "The LeNet class definition must still be importable when loading.",
  "In PyTorch 2.6 and later, loading needs torch.load(path, weights_only=False).",
  "The file can be loaded by any framework without PyTorch."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Saving the entire model pickles the object.",
  "Correct. Pickle stores a reference to the class, not its source code.",
  "Correct. The default weights_only=True rejects arbitrary pickled objects.",
  "Incorrect. A pickled PyTorch model needs PyTorch; ONNX serves cross-framework use."
 ],
 "e": "Full-model saves are convenient but fragile; state_dict is recommended.",
 "ref": "Module 4.7 · Saving and loading the model"
},
{
 "id": "d4-m035",
 "m": 3,
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "If conv1 in the slide LeNet were changed to nn.Conv2d(1, 6, kernel_size=5, stride=1) with no padding, what would the input size of fc1 need to be?",
 "o": [
  "16*5*5 = 400",
  "16*4*4 = 256",
  "16*6*6 = 576",
  "6*4*4 = 96"
 ],
 "a": [
  1
 ],
 "x": [
  "400 corresponds to the original design with padding 2.",
  "Correct. 28 → 24 (conv1) → 12 (pool) → 8 (conv2) → 4 (pool), with 16 channels.",
  "6 × 6 does not follow from the layer arithmetic.",
  "conv2 outputs 16 channels, not 6."
 ],
 "e": "Recompute shapes layer by layer when any layer changes.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-m036",
 "m": 3,
 "d": 4,
 "mod": "4.8",
 "t": "single",
 "diff": 2,
 "q": "Which statement about Llama.cpp is correct?",
 "o": [
  "It is a Python framework for pre-training large models.",
  "It is a TensorFlow tool for browser deployment.",
  "It implements LLM inference in C++ without the need for an AI framework.",
  "It requires PyTorch at run time to load weights."
 ],
 "a": [
  2
 ],
 "x": [
  "It is for inference, not training, and is written in C++.",
  "Browser deployment is TensorFlow.js.",
  "Correct. That is the slide description.",
  "It does not need an AI framework."
 ],
 "e": "Llama.cpp: C++ LLM inference, minimal setup, many devices.",
 "ref": "Module 4.8 · Deployment tool: Llama.cpp"
},
{
 "id": "d4-m037",
 "m": 4,
 "d": 4,
 "mod": "4.1",
 "t": "single",
 "diff": 2,
 "q": "Which function of an AI framework implements model delivery and computing scheduling and maximizes the computing power of AI chips?",
 "o": [
  "Compiling and execution",
  "Development APIs",
  "Data pre-processing",
  "Inference deployment"
 ],
 "a": [
  3
 ],
 "x": [
  "Compiling and execution focuses on compiling code and high-performance training.",
  "Development APIs provide programming interfaces.",
  "Data pre-processing handles data conversion and enhancement.",
  "Correct. That is function 05."
 ],
 "e": "Inference deployment: model delivery, scheduling, quick deployment.",
 "ref": "Module 4.1 · The five core functions"
},
{
 "id": "d4-m038",
 "m": 4,
 "d": 4,
 "mod": "4.2",
 "t": "multi",
 "diff": 2,
 "q": "Which pairings of framework and description are correct?",
 "o": [
  "PyTorch: dynamic computational graphs by default",
  "TensorFlow: Keras high-level APIs",
  "JAX: NumPy-like APIs with Autograd and XLA",
  "PaddlePaddle: Meta's foundation model framework"
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. PyTorch: dynamic computational graphs by default is stated in the course material for this topic.",
  "Correct. TensorFlow: Keras high-level APIs is stated in the course material for this topic.",
  "Correct. JAX: NumPy-like APIs with Autograd and XLA is stated in the course material for this topic.",
  "Incorrect. PaddlePaddle is Baidu's framework; Meta released PyTorch."
 ],
 "e": "Know each framework's origin and signature feature.",
 "ref": "Module 4.2 · Comparing the main frameworks"
},
{
 "id": "d4-m039",
 "m": 4,
 "d": 4,
 "mod": "4.3",
 "t": "tf",
 "diff": 2,
 "q": "In TensorFlow, the default format of received image tensors is [N, H, W, C].",
 "a": [
  0
 ],
 "x": [
  "True. TensorFlow is channels-last by default.",
  "This would be false for PyTorch, which defaults to [N, C, H, W]."
 ],
 "e": "TensorFlow NHWC; PyTorch NCHW.",
 "ref": "Module 4.3 · Data format after loading: NCHW and NHWC"
},
{
 "id": "d4-m040",
 "m": 4,
 "d": 4,
 "mod": "4.3",
 "t": "single",
 "diff": 3,
 "q": "A model with 25.6 million parameters is stored in int8 instead of float32. What is the approximate weight size in each format?",
 "o": [
  "About 102 MB in float32 and 26 MB in int8",
  "About 51 MB in float32 and 13 MB in int8",
  "About 26 MB in float32 and 102 MB in int8",
  "About 205 MB in float32 and 51 MB in int8"
 ],
 "a": [
  0
 ],
 "x": [
  "Correct. 25.6 M × 4 bytes ≈ 102 MB; 25.6 M × 1 byte ≈ 26 MB.",
  "These use 2 bytes and 0.5 bytes per parameter.",
  "The formats are swapped; int8 is smaller.",
  "These use 8 bytes (float64) and 2 bytes."
 ],
 "e": "float32 = 4 bytes, float16/bf16 = 2 bytes, int8 = 1 byte.",
 "ref": "Module 4.3 · Data types"
},
{
 "id": "d4-m041",
 "m": 4,
 "d": 4,
 "mod": "4.4",
 "t": "single",
 "diff": 3,
 "q": "A model's forward method contains if x.sum() > 0: ... else: .... Which conversion keeps both branches in the resulting static graph?",
 "o": [
  "torch.jit.trace(model, example_input)",
  "torch.jit.script(model)",
  "model.eval()",
  "torch.no_grad()"
 ],
 "a": [
  1
 ],
 "x": [
  "Tracing records only the branch taken for the example input.",
  "Correct. Scripting compiles the source and preserves control flow.",
  "eval() changes layer behaviour; it does not create a graph.",
  "no_grad disables gradient tracking; it does not create a graph."
 ],
 "e": "Use script for data-dependent control flow.",
 "ref": "Module 4.4 · Graph modes in TensorFlow and PyTorch"
},
{
 "id": "d4-m042",
 "m": 4,
 "d": 4,
 "mod": "4.5",
 "t": "multi",
 "diff": 2,
 "q": "Which of the following datasets can be loaded directly through torchvision.datasets according to HCIA-AI?",
 "o": [
  "MNIST",
  "CIFAR10",
  "CIFAR100",
  "ImageNet",
  "TFRecord"
 ],
 "a": [
  0,
  1,
  2,
  3
 ],
 "x": [
  "Correct. MNIST is stated in the course material for this topic.",
  "Correct. CIFAR10 is stated in the course material for this topic.",
  "Correct. CIFAR100 is stated in the course material for this topic.",
  "Correct. ImageNet is stated in the course material for this topic.",
  "Incorrect. TFRecord is a TensorFlow file format, not a dataset."
 ],
 "e": "torchvision.datasets includes MNIST, CIFAR10/100, Fashion-MNIST, ImageNet, COCO.",
 "ref": "Module 4.5 · Other ways to construct datasets"
},
{
 "id": "d4-m043",
 "m": 4,
 "d": 4,
 "mod": "4.6",
 "t": "single",
 "diff": 3,
 "q": "What does the code print?",
 "code": "rnn = nn.RNN(input_size=10, hidden_size=20)\nprint(sum(p.numel() for p in rnn.parameters()))",
 "o": [
  "600",
  "420",
  "640",
  "1240"
 ],
 "a": [
  2
 ],
 "x": [
  "600 omits the two bias vectors.",
  "420 uses 20 × 10 for both weight matrices and counts only one bias vector (200 + 200 + 20).",
  "Correct. W_ih 20 × 10 = 200, W_hh 20 × 20 = 400, two biases of 20 = 40.",
  "1240 double-counts W_hh."
 ],
 "e": "RNN params = h·i + h·h + 2h per layer and direction.",
 "ref": "Module 4.6 · Recurrent layer: nn.RNN"
},
{
 "id": "d4-m044",
 "m": 4,
 "d": 4,
 "mod": "4.6",
 "t": "tf",
 "diff": 2,
 "q": "In torch.optim.AdamW, the default weight_decay is 0, the same as in torch.optim.Adam.",
 "a": [
  1
 ],
 "x": [
  "This would be true only for Adam; AdamW has a non-zero default.",
  "False. AdamW defaults to weight_decay=0.01, while Adam defaults to 0."
 ],
 "e": "AdamW: weight_decay 0.01 by default.",
 "ref": "Module 4.6 · Optimizers and their defaults"
},
{
 "id": "d4-m045",
 "m": 4,
 "d": 4,
 "mod": "4.6",
 "t": "multi",
 "diff": 3,
 "q": "Which of the following statements about model.eval() and torch.no_grad() are correct?",
 "o": [
  "model.eval() switches dropout and batch normalization to inference behaviour.",
  "torch.no_grad() stops autograd from recording operations, saving memory.",
  "They are complementary and are usually used together for inference.",
  "model.eval() alone prevents any gradient from being computed."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. Model.eval() switches dropout and batch normalization to inference behaviour is stated in the course material for this topic.",
  "Correct. Torch.no_grad() stops autograd from recording operations, saving memory is stated in the course material for this topic.",
  "Correct. They are complementary and are usually used together for inference is stated in the course material for this topic.",
  "Incorrect. Gradients are still tracked after eval() unless no_grad() is used."
 ],
 "e": "eval() = layer behaviour; no_grad() = autograd off.",
 "ref": "Module 4.6 · Putting it together: the training loop"
},
{
 "id": "d4-m046",
 "m": 4,
 "d": 4,
 "mod": "4.7",
 "t": "single",
 "diff": 3,
 "q": "What is the total number of learnable parameters in the slide LeNet?",
 "o": [
  "60,000",
  "48,120",
  "62,006",
  "61,706"
 ],
 "a": [
  3
 ],
 "x": [
  "60,000 is the size of the MNIST training set.",
  "48,120 is fc1 alone.",
  "62,006 adds 300 parameters that do not exist; pooling and activations have none.",
  "Correct. 156 + 2,416 + 48,120 + 10,164 + 850 = 61,706."
 ],
 "e": "LeNet parameters are dominated by fc1.",
 "ref": "Module 4.7 · The forward computation and the shapes"
},
{
 "id": "d4-m047",
 "m": 4,
 "d": 4,
 "mod": "4.7",
 "t": "fill",
 "diff": 2,
 "q": "In the MNIST pre-processing code, transforms.Normalize((0.1307,), (0.3081,)) uses 0.1307 as the ______ of the pixel values.",
 "a": [
  "mean",
  "average"
 ],
 "e": "0.1307 is the mean and 0.3081 the standard deviation of MNIST pixels.",
 "ref": "Module 4.7 · Pre-processing and loading MNIST"
},
{
 "id": "d4-m048",
 "m": 4,
 "d": 4,
 "mod": "4.8",
 "t": "multi",
 "diff": 3,
 "q": "A team fine-tunes an ImageNet-pretrained ResNet-50 on the five-class flower dataset with the code below. Which statements are correct?",
 "code": "model = models.resnet50(weights=models.ResNet50_Weights.IMAGENET1K_V1)\nfor p in model.parameters():\n    p.requires_grad = False\nmodel.fc = nn.Linear(model.fc.in_features, 5)",
 "o": [
  "The last layer is replaced because the pre-trained output (1001 ImageNet classes on the slide) does not match the 5 flower classes.",
  "Only the new fc layer has trainable parameters after this code runs.",
  "The new fc layer has 10,245 parameters.",
  "Freezing the backbone means the residual connections are removed."
 ],
 "a": [
  0,
  1,
  2
 ],
 "x": [
  "Correct. The output layer must match the number of new classes.",
  "Correct. All existing parameters are frozen before the new layer is created, and new layers require gradients by default.",
  "Correct. 2,048 × 5 + 5 = 10,245.",
  "Incorrect. Freezing stops weight updates; the architecture, including residual connections, is unchanged."
 ],
 "e": "Fine-tuning: freeze the backbone, replace the head, train the head.",
 "ref": "Module 4.8 · ResNet and model training"
}
);
