window.IMAGES = window.IMAGES || {};
Object.assign(window.IMAGES, {
 "3.1": [
  {
   "src": "assets/img/3-1-mark-i-perceptron.png",
   "alt": "Photograph of the Mark I Perceptron machine with labelled panels and camera",
   "caption": "Rosenblatt's Mark I Perceptron (about 1960): a camera fed pixels to association units whose weights were set by hardware. The perceptron began as a real machine.",
   "credit": "John C. Hay, Albert E. Murray",
   "license": "Public domain",
   "source": "https://commons.wikimedia.org/wiki/File:Mark_I_Perceptron,_Figure_2_of_operator%27s_manual.png",
   "after": 1,
   "hero": true
  },
  {
   "src": "assets/img/3-1-perceptron-unit.png",
   "alt": "Diagram of a single perceptron unit with inputs, weights, a summation and an activation",
   "caption": "One perceptron: each input is multiplied by its weight, the products are summed with the bias, and a step activation decides whether the output is 1 or 0.",
   "credit": "MartinThoma",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Perceptron-unit.svg",
   "after": 2
  },
  {
   "src": "assets/img/3-1-xor-not-separable.png",
   "alt": "XOR truth points on a plane that cannot be split by one straight line",
   "caption": "XOR: no single straight line separates the two classes. This is why one single-layer perceptron fails and a second layer is needed.",
   "credit": "Alex Krainov",
   "license": "Public domain",
   "source": "https://commons.wikimedia.org/wiki/File:Perceptron_XOR_task.svg",
   "after": 4
  }
 ],
 "3.2": [
  {
   "src": "assets/img/3-2-neural-network.png",
   "alt": "Feedforward neural network with input, hidden and output layers",
   "caption": "A feedforward network: input layer, hidden layer, output layer. Signals flow one way only, and each node connects to every node in the next layer.",
   "credit": "Phlsph7",
   "license": "CC BY-SA 3.0",
   "source": "https://commons.wikimedia.org/wiki/File:Artificial_neural_network_colored.svg",
   "after": 2,
   "hero": true
  },
  {
   "src": "assets/img/3-2-sigmoid.png",
   "alt": "S-shaped graph of the sigmoid function",
   "caption": "Sigmoid squashes any input into (0, 1). Note the flat ends: there the gradient is near zero, which causes vanishing gradients in deep networks.",
   "credit": "MartinThoma",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Sigmoid-function-2.svg",
   "after": 7
  },
  {
   "src": "assets/img/3-2-swish.png",
   "alt": "Graph of the Swish activation function for several beta values",
   "caption": "Swish(x) = x · sigmoid(βx): smooth, non-monotonic and unbounded above. Changing β moves it between a linear function and something close to ReLU.",
   "credit": "Romain Mondon-Cancel",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Swish.svg",
   "after": 11
  }
 ],
 "3.3": [
  {
   "src": "assets/img/3-3-gradient-descent.png",
   "alt": "Contour lines of a loss surface with arrows stepping towards the minimum",
   "caption": "Gradient descent on a loss surface: each step moves against the gradient, perpendicular to the contour lines, towards the minimum. Step size is the learning rate.",
   "credit": "Eviatar Bach",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Gradient_descent_arrows.svg",
   "after": 4,
   "hero": true
  }
 ],
 "3.4": [
  {
   "src": "assets/img/3-4-momentum.png",
   "alt": "Two descent paths on contour lines, one zig-zagging and one smoother with moving averages",
   "caption": "Without momentum the path zig-zags; with an exponentially weighted moving average of past gradients (momentum) the steps line up and reach the minimum faster.",
   "credit": "Babayaga94",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Gradient_descent_with_momentum.svg",
   "after": 1,
   "hero": true
  }
 ],
 "3.5": [
  {
   "src": "assets/img/3-5-overfitting-boundary.png",
   "alt": "Two classes of points split by a smooth black boundary and a wiggly green boundary",
   "caption": "The wiggly green boundary fits every training point (overfitting); the smooth black one generalises better. Regularisation pushes the model towards the black line.",
   "credit": "Chabacano",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Overfitting.svg",
   "after": 1,
   "hero": true
  },
  {
   "src": "assets/img/3-5-early-stopping-curve.png",
   "alt": "Training error falling steadily while validation error falls then rises",
   "caption": "Blue: training error keeps falling. Red: validation error turns upwards. Early stopping halts training at the marked point, where validation error is lowest.",
   "credit": "Gringer",
   "license": "CC BY 3.0",
   "source": "https://commons.wikimedia.org/wiki/File:Overfitting_svg.svg",
   "after": 4
  },
  {
   "src": "assets/img/3-5-dropout.png",
   "alt": "A full neural network beside the same network with some neurons removed",
   "caption": "Dropout randomly switches off neurons in each training step, so the network cannot rely on any single node. All neurons are used again at test time.",
   "credit": "Mads Dyrmann",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Neural_Network_Dropout.svg",
   "after": 5
  }
 ],
 "3.6": [
  {
   "src": "assets/img/3-6-convolution-example.png",
   "alt": "Worked example of a 3x3 kernel sliding over an image and producing one output value",
   "caption": "One convolution step: multiply the kernel with the patch under it element by element, then add. Slide by the stride and repeat to build the feature map.",
   "credit": "Daniel Voigt Godoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Convolutional_neural_network,_convolution_worked_example.png",
   "after": 3
  },
  {
   "src": "assets/img/3-6-max-pooling.png",
   "alt": "Max pooling diagram keeping the largest value from each window",
   "caption": "Max pooling keeps only the largest value in each window. It shrinks the feature map, has no weights to learn, and adds tolerance to small shifts.",
   "credit": "Daniel Voigt Godoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Convolutional_neural_network,_maxpooling.png",
   "after": 6
  },
  {
   "src": "assets/img/3-6-typical-cnn.png",
   "alt": "Typical CNN pipeline from input image through convolution and subsampling to fully connected output",
   "caption": "The classic CNN order: convolution, pooling (subsampling), repeat, then fully-connected layers to the output. Know this sequence for the exam.",
   "credit": "Aphex34",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Typical_cnn.png",
   "after": 8,
   "hero": true
  }
 ],
 "3.7": [
  {
   "src": "assets/img/3-7-rnn-unfold.png",
   "alt": "A recurrent cell with a loop, and the same cell unfolded across time steps",
   "caption": "Left: an RNN cell with its loop. Right: the same cell unfolded over time, sharing one set of weights. BPTT back-propagates through this unrolled chain.",
   "credit": "fdeloche",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Recurrent_neural_network_unfold.svg",
   "after": 1,
   "hero": true
  },
  {
   "src": "assets/img/3-7-lstm-cell.png",
   "alt": "Internal diagram of an LSTM cell showing gates and the cell state",
   "caption": "Inside an LSTM cell: forget, input and output gates control the cell state that runs along the top. This gated path eases the vanishing-gradient problem.",
   "credit": "Guillaume Chevalier",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:LSTM_Cell.svg",
   "after": 4
  }
 ],
 "3.8": [
  {
   "src": "assets/img/3-8-seq2seq-attention.png",
   "alt": "RNN encoder-decoder with an attention block linking every encoder state to the decoder",
   "caption": "Seq2seq with attention: instead of one fixed context vector, the decoder looks back at all encoder states and weights them at every output step.",
   "credit": "Daniel Voigt Godoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Seq2seq_RNN_encoder-decoder_with_attention_mechanism,_training.png",
   "after": 4
  },
  {
   "src": "assets/img/3-8-transformer.png",
   "alt": "The Transformer architecture with encoder stack on the left and decoder stack on the right",
   "caption": "The Transformer: encoder (left) and decoder (right), each built from multi-head attention and feed-forward layers, with positional encoding added to the inputs.",
   "credit": "Yuening Jia",
   "license": "CC BY-SA 3.0",
   "source": "https://commons.wikimedia.org/wiki/File:The-Transformer-model-architecture.png",
   "after": 7,
   "hero": true
  },
  {
   "src": "assets/img/3-8-multihead-attention.png",
   "alt": "Block diagram of several attention heads whose outputs are concatenated and projected",
   "caption": "Multi-head attention runs several scaled dot-product attention heads in parallel, concatenates their outputs and applies a final linear projection.",
   "credit": "dvgodoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Multiheaded_attention,_block_diagram.png",
   "after": 9
  }
 ],
 "3.9": [
  {
   "src": "assets/img/3-9-gpt-architecture.png",
   "alt": "GPT architecture: stacked decoder blocks with masked multi-head self-attention",
   "caption": "GPT is decoder-only: stacked blocks of masked self-attention and feed-forward layers that predict the next token from left to right.",
   "credit": "Original: Marxav, Vectorization: Mrmw",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Full_GPT_architecture.svg",
   "after": 2,
   "hero": true
  },
  {
   "src": "assets/img/3-9-bert-mlm.png",
   "alt": "BERT masked language modelling, predicting hidden tokens from both sides",
   "caption": "BERT is encoder-only and bidirectional: it is pre-trained by masking tokens and predicting them from context on both sides (masked language modelling).",
   "credit": "Daniel Voigt Godoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:BERT_masked_language_modelling_task.png",
   "after": 3
  }
 ],
 "4.1": [
  {
   "src": "assets/img/4-1-tpu-v3.jpg",
   "alt": "Google TPU v3 board with four liquid-cooled chips",
   "caption": "A TPU v3 board. Frameworks hide hardware like this behind one API, compiling and scheduling operators onto CPUs, GPUs, TPUs or Ascend NPUs.",
   "credit": "Zinskauf",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Tensor_Processing_Unit_3.0.jpg",
   "after": 4,
   "hero": true
  },
  {
   "src": "assets/img/4-1-nersc-technician.jpg",
   "alt": "Technician with a laptop working at a server rack in a data centre",
   "caption": "Training and deployment run on clusters like this. Frameworks support distributed training across many machines and export models for deployment.",
   "credit": "Derrick Coetzee from Berkeley, CA, USA",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Technician_with_laptop_working_on_server_rack_at_NERSC.jpg",
   "after": 5
  }
 ],
 "4.2": [
  {
   "src": "assets/img/4-2-tensorflow-logo.png",
   "alt": "TensorFlow logo",
   "caption": "TensorFlow, released by Google in 2015. Remember: Google builds TensorFlow and JAX; PyTorch came from Facebook (Meta).",
   "credit": "Google LLC",
   "license": "Public domain",
   "source": "https://commons.wikimedia.org/wiki/File:TensorFlow_logo.svg",
   "after": 3,
   "hero": true
  },
  {
   "src": "assets/img/4-2-keras-logo.png",
   "alt": "Keras logo",
   "caption": "Keras is the high-level API built into TensorFlow 2.x (tf.keras), used to build and train models in a few lines.",
   "credit": "François Chollet. Re-created by Modelizame",
   "license": "Public domain",
   "source": "https://commons.wikimedia.org/wiki/File:Keras_logo.svg",
   "after": 3
  }
 ],
 "4.3": [
  {
   "src": "assets/img/4-3-tensor-rank.png",
   "alt": "Scalar, vector, matrix and 3D tensor shown as boxes of numbers with ranks 0 to 3",
   "caption": "Rank = number of dimensions: scalar is rank 0, vector rank 1, matrix rank 2, a cube of numbers rank 3. A batch of colour images is rank 4.",
   "credit": "MikeRun",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Tensor-rank_EN.svg",
   "after": 0,
   "hero": true
  },
  {
   "src": "assets/img/4-3-rgb-channels.png",
   "alt": "Colour photograph split into separate red, green and blue channel images",
   "caption": "A colour image is three channels (R, G, B). NCHW puts channels before height and width (PyTorch); NHWC puts them last (TensorFlow default).",
   "credit": "Ricardo Cancho Niemietz",
   "license": "Public domain",
   "source": "https://commons.wikimedia.org/wiki/File:RGB_channels_separation.png",
   "after": 4
  }
 ],
 "4.4": [
  {
   "src": "assets/img/4-4-computation-graph.png",
   "alt": "Small computational graph computing x = 2*5 and y = 5*7, then x + y",
   "caption": "A computational graph: nodes are operators, edges carry tensors. Independent branches (x and y) can run in parallel before x + y.",
   "credit": "BrentPrinciple",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Computation_graph_example.svg",
   "after": 0,
   "hero": true
  }
 ],
 "4.5": [
  {
   "src": "assets/img/4-5-fashion-mnist.png",
   "alt": "Grid of Fashion-MNIST clothing images in ten classes",
   "caption": "Fashion-MNIST, one of the ready-made datasets in torchvision.datasets: 28 x 28 greyscale images of clothing in ten classes.",
   "credit": "Yuzamei",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:FashionMNIST.png",
   "after": 1,
   "hero": true
  }
 ],
 "4.6": [
  {
   "src": "assets/img/4-6-padding-boundary.png",
   "alt": "Convolution boundary conditions showing an image with and without padding",
   "caption": "Padding adds a border around the input so the kernel can cover edge pixels. In nn.Conv2d, the padding argument controls this and so the output size.",
   "credit": "Daniel Voigt Godoy",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Convolutional_neural_network,_boundary_conditions.png",
   "after": 1,
   "hero": true
  },
  {
   "src": "assets/img/4-6-relu-gelu.png",
   "alt": "Graph comparing ReLU and GELU activation curves",
   "caption": "ReLU (nn.ReLU) outputs max(0, x): zero for negatives, identity for positives. GELU is a smooth variant used in Transformers.",
   "credit": "Ringdongdang",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:ReLU_and_GELU.svg",
   "after": 4
  }
 ],
 "4.7": [
  {
   "src": "assets/img/4-7-lenet-5.png",
   "alt": "LeNet-5 layers from 28x28 input through convolution, pooling and dense layers",
   "caption": "LeNet-5: two convolution and pooling stages, then fully-connected layers ending in 10 outputs, one per digit. Trace the tensor shapes layer by layer.",
   "credit": "Zhang, Aston and Lipton, Zachary C. and Li, Mu and Smola, Alexander J.",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:LeNet-5_architecture.svg",
   "after": 0,
   "hero": true
  },
  {
   "src": "assets/img/4-7-mnist-samples.png",
   "alt": "Grid of handwritten digit samples from the MNIST dataset",
   "caption": "MNIST: 60,000 training and 10,000 test images of handwritten digits, each 28 x 28 greyscale. Pixels are converted to tensors and normalised before training.",
   "credit": "Josef Steppan",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:MnistExamples.png",
   "after": 3
  }
 ],
 "4.8": [
  {
   "src": "assets/img/4-8-resblock.png",
   "alt": "Residual block: two layers compute F(x) and a skip connection adds x",
   "caption": "A residual block outputs x + F(x). The skip connection lets gradients flow straight through, so very deep networks such as ResNet-50 can be trained.",
   "credit": "Cosmia Nebula",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:ResBlock-stream.svg",
   "after": 3
  },
  {
   "src": "assets/img/4-8-compression-techniques.png",
   "alt": "Three panels illustrating pruning, quantization and PCA",
   "caption": "Ways to shrink a model: pruning cuts unimportant connections; quantization stores weights with fewer bits. Smaller models deploy on phones and edge devices.",
   "credit": "J6ancmvs",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Neural_network_compression_techniques.png",
   "after": 6,
   "hero": true
  },
  {
   "src": "assets/img/4-8-knowledge-distillation.png",
   "alt": "Flow from data preparation and teacher modelling through distillation to a student model",
   "caption": "Knowledge distillation: a large teacher model is trained first, then a small student learns to imitate it, keeping much of the accuracy at a fraction of the size.",
   "credit": "Sajjad Abbasi, Mohsen Hajabdollahi, Nader Karimi, Shadrokh Samavi",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Knowledge-distillation.png",
   "after": 7
  }
 ],
 "5.1": [
  {
   "src": "assets/img/5-1-crisp-dm.png",
   "alt": "CRISP-DM cycle from business understanding to deployment around central data",
   "caption": "CRISP-DM, the industry cycle that Huawei's seven steps resemble: understand the need, prepare data, model, evaluate, deploy, and loop back.",
   "credit": "Kenneth Jensen",
   "license": "CC BY-SA 3.0",
   "source": "https://commons.wikimedia.org/wiki/File:CRISP-DM_Process_Diagram.png",
   "after": 0,
   "hero": true
  },
  {
   "src": "assets/img/5-1-precision-recall.png",
   "alt": "Diagram of true and false positives and negatives defining precision and recall",
   "caption": "Precision = TP / (TP + FP): how many selected items are right. Recall = TP / (TP + FN): how many right items were found.",
   "credit": "Walber",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Precisionrecall.svg",
   "after": 5
  }
 ],
 "5.2": [
  {
   "src": "assets/img/5-2-datacenter-racks.jpg",
   "alt": "Rows of server racks in a data centre",
   "caption": "Large models with billions of parameters cannot fit on one device; they are trained across racks of servers like these.",
   "credit": "Carl Lender from Sunrise, USA",
   "license": "CC BY 2.0",
   "source": "https://commons.wikimedia.org/wiki/File:Datacenter_Server_Racks_(22370909788).jpg",
   "after": 1,
   "hero": true
  },
  {
   "src": "assets/img/5-2-nvidia-dgx.jpg",
   "alt": "NVIDIA HGX B200 board with eight GPU modules",
   "caption": "An eight-accelerator server board. In data parallelism, each accelerator holds a full model copy, processes a different slice of the batch, and gradients are averaged.",
   "credit": "Pokiiri",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:Nvidia_DGX-B200-HGX.jpg",
   "after": 5
  }
 ],
 "5.3": [
  {
   "src": "assets/img/5-3-llm-training-stages.png",
   "alt": "Flowchart of LLM training: pretraining, supervised fine-tuning, then RLHF",
   "caption": "Pretraining, then SFT, then RLHF. The lesson splits RLHF into reward modelling and reinforcement learning, giving four stages in total.",
   "credit": "Kjerish",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Three-stage_large_language_model_training_workflow.svg",
   "after": 0,
   "hero": true
  }
 ],
 "5.4": [
  {
   "src": "assets/img/5-4-rl-loop.png",
   "alt": "Agent taking actions in an environment and receiving state and reward",
   "caption": "Reinforcement learning: an agent acts, the environment returns a new state and a reward. In RLHF the LLM is the agent and the reward model scores its answers.",
   "credit": "Megajuice",
   "license": "CC0",
   "source": "https://commons.wikimedia.org/wiki/File:Reinforcement_learning_diagram.svg",
   "after": 3
  },
  {
   "src": "assets/img/5-4-rlhf.png",
   "alt": "RLHF flow: prompt data trains a supervised model, humans rank outputs, a reward model guides PPO",
   "caption": "RLHF in three steps: SFT on prompt-response pairs, a reward model trained on human rankings, then PPO optimises the policy against that reward.",
   "credit": "PopoDameron",
   "license": "CC BY-SA 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:RLHF_diagram.svg",
   "after": 4,
   "hero": true
  }
 ],
 "5.5": [
  {
   "src": "assets/img/5-5-mmlu-scale.png",
   "alt": "Scatter chart of MMLU benchmark score against training compute for many models",
   "caption": "MMLU, a multi-subject benchmark: scores climb from near random (25%) as training compute grows. Benchmarks let models be compared on the same test.",
   "credit": "Epoch AI",
   "license": "CC BY 4.0",
   "source": "https://commons.wikimedia.org/wiki/File:MMLU_performance_vs_AI_scale.png",
   "after": 2,
   "hero": true
  }
 ]
});
