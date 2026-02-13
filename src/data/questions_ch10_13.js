export const questionsCh10to13 = [
  {
    "id": 441,
    "chapter": 10,
    "section": "10.1",
    "question": "What is the key idea behind convolutional neural networks?",
    "answer": "Convolutional layers apply the same set of weights (kernel) at every spatial position, exploiting translational structure in data like images.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "convolution",
      "CNN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 442,
    "chapter": 10,
    "section": "10.1",
    "question": "What is translational equivariance in CNNs?",
    "answer": "If the input shifts by some amount, the output shifts by the same amount. Convolutional layers are equivariant to translation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "equivariance",
      "translation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 443,
    "chapter": 10,
    "section": "10.1",
    "question": "How does a convolutional layer differ from a fully connected layer?",
    "answer": "A convolutional layer uses shared weights applied locally at each position, while a fully connected layer has unique weights connecting every input to every output.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "convolution",
      "fully-connected"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 444,
    "chapter": 10,
    "section": "10.2",
    "question": "What is a convolution kernel (filter)?",
    "answer": "A small matrix of learnable weights that is slid across the input to compute a weighted sum at each position, producing a feature map.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "kernel",
      "filter"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 445,
    "chapter": 10,
    "section": "10.2",
    "question": "What is the stride in a convolution?",
    "answer": "The number of positions the kernel moves between successive applications. Stride 1 moves one position at a time; stride 2 skips every other position.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "stride",
      "convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 446,
    "chapter": 10,
    "section": "10.2",
    "question": "What is padding in convolutions?",
    "answer": "Adding extra values (usually zeros) around the input borders so the kernel can be applied at edge positions, controlling output spatial dimensions.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "padding",
      "zero-padding"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 447,
    "chapter": 10,
    "section": "10.2",
    "question": "What is 'valid' padding?",
    "answer": "No padding is added; the kernel is only applied where it fully overlaps the input, resulting in a smaller output than the input.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "valid-padding"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 448,
    "chapter": 10,
    "section": "10.2",
    "question": "What is 'same' padding?",
    "answer": "Enough zero-padding is added so the output has the same spatial dimensions as the input (with stride 1).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "same-padding"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 449,
    "chapter": 10,
    "section": "10.2",
    "question": "What are channels in a convolutional network?",
    "answer": "Multiple feature maps at each spatial position. The input may have channels (e.g., RGB=3), and each convolutional layer produces multiple output channels.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "channels",
      "feature-maps"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 450,
    "chapter": 10,
    "section": "10.2",
    "question": "How many parameters does a convolutional layer with kernel K×K, Cᵢ input and Cₒ output channels have?",
    "answer": "Cᵢ × Cₒ × K × K weights plus Cₒ biases.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "parameters",
      "convolution"
    ],
    "equation": "C_i \\times C_o \\times K \\times K + C_o",
    "figure": null
  },
  {
    "id": 451,
    "chapter": 10,
    "section": "10.2",
    "question": "What is the receptive field of a hidden unit?",
    "answer": "The region of the original input that feeds into (affects) that hidden unit. It grows with network depth.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "receptive-field"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 452,
    "chapter": 10,
    "section": "10.2",
    "question": "How does receptive field size grow with depth?",
    "answer": "For a network with kernel size K and stride 1, each layer adds K-1 to the receptive field. After L layers, the receptive field is L(K-1)+1.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "receptive-field",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 453,
    "chapter": 10,
    "section": "10.2",
    "question": "What is a 1D convolution?",
    "answer": "A convolution where the kernel slides along one dimension (e.g., time series, audio). Each output is a weighted sum of K neighboring inputs.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "1D-convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 454,
    "chapter": 10,
    "section": "10.3",
    "question": "What is a 2D convolution?",
    "answer": "A convolution where a K×K kernel slides across both height and width of a 2D input (e.g., images), computing weighted sums at each position.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "2D-convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 455,
    "chapter": 10,
    "section": "10.3",
    "question": "How is convolution applied to an RGB image?",
    "answer": "The kernel has dimensions K×K×3 (one slice per channel). It computes a weighted sum over all 3 channels at each K×K spatial patch.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "RGB",
      "2D-convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 456,
    "chapter": 10,
    "section": "10.4",
    "question": "What is max pooling?",
    "answer": "A downsampling operation that retains the maximum value from each non-overlapping patch (e.g., 2×2). It reduces spatial dimensions and adds some translation invariance.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "max-pooling",
      "downsampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 457,
    "chapter": 10,
    "section": "10.4",
    "question": "What is average (mean) pooling?",
    "answer": "A downsampling operation that computes the average of values in each patch, reducing spatial dimensions.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "average-pooling",
      "downsampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 458,
    "chapter": 10,
    "section": "10.4",
    "question": "What is the difference between max pooling and average pooling?",
    "answer": "Max pooling keeps the strongest activation (more robust to small translations). Average pooling smooths activations (preserves more information but less invariance).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "max-pooling",
      "average-pooling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 459,
    "chapter": 10,
    "section": "10.4",
    "question": "What is a 1×1 convolution?",
    "answer": "A convolution with kernel size 1 that mixes channels at each position without spatial pooling. Equivalent to applying the same fully connected layer at every spatial position.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "1x1-convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 460,
    "chapter": 10,
    "section": "10.4",
    "question": "What are three methods for downsampling in CNNs?",
    "answer": "1) Strided convolution (stride > 1). 2) Max pooling. 3) Average pooling.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "downsampling",
      "methods"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 461,
    "chapter": 10,
    "section": "10.4",
    "question": "What is transposed convolution?",
    "answer": "An upsampling operation that reverses a strided convolution. Each input contributes to multiple outputs, with the weight matrix being the transpose of the downsampling matrix.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "transposed-convolution",
      "upsampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 462,
    "chapter": 10,
    "section": "10.4",
    "question": "What is bilinear interpolation for upsampling?",
    "answer": "Filling in missing values between existing points using linear interpolation in both spatial dimensions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "bilinear-interpolation",
      "upsampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 463,
    "chapter": 10,
    "section": "10.5",
    "question": "What was AlexNet and why was it significant?",
    "answer": "The first deep CNN to perform well on ImageNet (2012). It had 8 layers, used ReLU activations, and achieved 16.4% top-5 error, kick-starting the modern deep learning era.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "AlexNet",
      "ImageNet"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 464,
    "chapter": 10,
    "section": "10.5",
    "question": "How many parameters did AlexNet have?",
    "answer": "Approximately 60 million parameters, most in the fully connected layers.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "AlexNet",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 465,
    "chapter": 10,
    "section": "10.5",
    "question": "What was the VGG network's key contribution?",
    "answer": "Showing that deeper networks (up to 19 layers) with small 3×3 kernels perform better than shallower networks with larger kernels. Achieved 6.8% top-5 error on ImageNet.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VGG",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 466,
    "chapter": 10,
    "section": "10.5",
    "question": "What is the typical architecture pattern in CNNs for classification?",
    "answer": "Alternating convolutional layers and pooling layers where spatial dimensions decrease and channels increase, followed by fully connected layers for the final classification.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "architecture",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 467,
    "chapter": 10,
    "section": "10.5",
    "question": "What is YOLO (You Only Look Once)?",
    "answer": "A proposal-free object detection method that processes the entire image in one pass, predicting bounding boxes and class probabilities on a grid.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "YOLO",
      "object-detection"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 468,
    "chapter": 10,
    "section": "10.5",
    "question": "How does YOLO perform object detection?",
    "answer": "It divides the image into a 7×7 grid. For each cell, it predicts class probabilities and bounding boxes (center, width, height, confidence) in a single forward pass.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "YOLO",
      "bounding-boxes"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 469,
    "chapter": 10,
    "section": "10.5",
    "question": "What is semantic segmentation?",
    "answer": "Assigning a label to each pixel in an image according to which object it belongs to. The output is the same spatial size as the input.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "semantic-segmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 470,
    "chapter": 10,
    "section": "10.5",
    "question": "What is an encoder-decoder architecture for segmentation?",
    "answer": "The encoder downsamples the image to extract features; the decoder upsamples back to the original resolution to produce per-pixel predictions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "encoder-decoder",
      "segmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 471,
    "chapter": 10,
    "section": "10.2",
    "question": "What is a dilated (atrous) convolution?",
    "answer": "A convolution where the kernel elements are spaced apart by a dilation rate, increasing the receptive field without increasing parameters or reducing resolution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "dilated-convolution",
      "atrous"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 472,
    "chapter": 10,
    "section": "10.2",
    "question": "What is depthwise separable convolution?",
    "answer": "A convolution factored into: 1) depthwise convolution (separate filter per channel), then 2) pointwise 1×1 convolution to mix channels. Much fewer parameters than standard convolution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "depthwise-separable",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 473,
    "chapter": 10,
    "section": "10.4",
    "question": "Why does max pooling provide some translation invariance?",
    "answer": "If the input shifts by one pixel, many max values within 2×2 blocks remain the same, making the representation less sensitive to small translations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "max-pooling",
      "invariance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 474,
    "chapter": 10,
    "section": "10.5",
    "question": "What data augmentation techniques were used in AlexNet?",
    "answer": "Spatial transformations (cropping, flipping) and color/intensity modifications. At test time, 5 crops and mirrors were averaged.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "data-augmentation",
      "AlexNet"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 475,
    "chapter": 10,
    "section": "10.2",
    "question": "How does a convolutional layer reduce the number of parameters compared to fully connected?",
    "answer": "By sharing weights across spatial positions (same kernel everywhere) and using local connectivity (each output only depends on a small neighborhood).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "weight-sharing",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 476,
    "chapter": 10,
    "section": "10.5",
    "question": "What is the difference between proposal-based and proposal-free object detection?",
    "answer": "Proposal-based (R-CNN): first proposes regions, then classifies them. Proposal-free (YOLO): predicts everything in one pass, faster but potentially less accurate.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "object-detection",
      "R-CNN",
      "YOLO"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 477,
    "chapter": 10,
    "section": "10.3",
    "question": "For a 2D convolution with kernel 3×3, 64 input channels, and 128 output channels, how many weights are needed?",
    "answer": "64 × 128 × 3 × 3 = 73,728 weights plus 128 biases.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "parameters",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 478,
    "chapter": 10,
    "section": "10.2",
    "question": "What happens to spatial dimensions with stride 2 convolution on a 32×32 input?",
    "answer": "The output is roughly 16×16 (halved in each dimension), depending on padding.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "stride",
      "dimensions"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 479,
    "chapter": 10,
    "section": "10.5",
    "question": "What is top-5 error rate in ImageNet classification?",
    "answer": "The percentage of test images where the correct class is NOT among the model's 5 most confident predictions.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "top-5",
      "ImageNet"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 480,
    "chapter": 10,
    "section": "10.2",
    "question": "Why do CNNs work well for images?",
    "answer": "Images have spatial structure: nearby pixels are correlated, and the same features (edges, textures) can appear anywhere. CNNs exploit this with local connectivity and weight sharing.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "CNN",
      "inductive-bias"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 481,
    "chapter": 10,
    "section": "10.4",
    "question": "What is checkerboard artifact in transposed convolutions?",
    "answer": "Regular grid-like patterns in the output caused by uneven overlap of the transposed convolution kernel at different positions.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "transposed-convolution",
      "artifacts"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 482,
    "chapter": 10,
    "section": "10.2",
    "question": "What is the output size formula for 1D convolution?",
    "answer": "Output size = (Input size - Kernel size + 2×Padding) / Stride + 1",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "output-size",
      "formula"
    ],
    "equation": "\\text{output} = \\frac{\\text{input} - K + 2P}{S} + 1",
    "figure": null
  },
  {
    "id": 483,
    "chapter": 10,
    "section": "10.5",
    "question": "What is feature pyramid network (FPN)?",
    "answer": "An architecture that combines features from multiple scales by creating a top-down pathway with lateral connections, improving detection of objects at different sizes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "FPN",
      "multi-scale"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 484,
    "chapter": 10,
    "section": "10.4",
    "question": "How does downsampling by a factor of 2 affect channels?",
    "answer": "Channels typically stay the same (pooling is applied per-channel). However, it's common to double the number of channels at each downsampling step.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "downsampling",
      "channels"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 485,
    "chapter": 10,
    "section": "10.2",
    "question": "What is the role of the activation function in a convolutional layer?",
    "answer": "Applied element-wise after the convolution and bias, introducing nonlinearity. Typically ReLU: output = max(0, conv_output + bias).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "activation",
      "ReLU"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 486,
    "chapter": 10,
    "section": "10.5",
    "question": "What training techniques were used for AlexNet?",
    "answer": "SGD with momentum (0.9), batch size 128, dropout in FC layers, L2 weight decay, and data augmentation (2048× augmentation factor).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "AlexNet",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 487,
    "chapter": 10,
    "section": "10.5",
    "question": "How did the trend of increasing depth improve ImageNet performance?",
    "answer": "From AlexNet (8 layers, 16.4% error) to VGG (19 layers, 6.8% error), deeper networks consistently performed better, showing depth is important.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "depth",
      "performance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 488,
    "chapter": 10,
    "section": "10.4",
    "question": "What is max unpooling?",
    "answer": "An upsampling method used where max pooling was previously applied. Values are redistributed to the positions they originated from (where the maxima were).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "max-unpooling",
      "upsampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 489,
    "chapter": 10,
    "section": "10.5",
    "question": "What is deconvolution in the context of segmentation networks?",
    "answer": "A transposed convolution without upsampling, used in the decoder part of segmentation networks to reconstruct spatial resolution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "deconvolution",
      "segmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 490,
    "chapter": 10,
    "section": "10.6",
    "question": "Why did increasing network depth beyond a certain point initially fail?",
    "answer": "Very deep networks became difficult to train due to vanishing/exploding gradients, leading to degradation (higher training error than shallower networks). This motivated residual connections.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "depth",
      "degradation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 491,
    "chapter": 11,
    "section": "11.1",
    "question": "What is sequential processing in neural networks?",
    "answer": "Each layer receives the previous layer's output and passes the result to the next: h₁ = f₁[x], h₂ = f₂[h₁], etc.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "sequential",
      "processing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 492,
    "chapter": 11,
    "section": "11.2",
    "question": "What is a residual block?",
    "answer": "A block where the input is added to the output of the transformation: h' = h + f[h,φ]. The network learns the residual (change) rather than the complete transformation.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "residual-block",
      "skip-connection"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 493,
    "chapter": 11,
    "section": "11.2",
    "question": "What is a skip connection (shortcut connection)?",
    "answer": "A direct path that bypasses one or more layers, allowing the input to be added to the output. This is the core of residual blocks.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "skip-connection",
      "residual"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 494,
    "chapter": 11,
    "section": "11.2",
    "question": "Why do residual connections help train deeper networks?",
    "answer": "They provide a direct gradient path from output to input, preventing vanishing gradients. The identity mapping ensures gradients can flow unchanged through skip connections.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual",
      "gradient-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 495,
    "chapter": 11,
    "section": "11.2",
    "question": "Write the equation for a residual block.",
    "answer": "h' = h + f[h, φ], where f[h, φ] is the residual function learned by the layers, and h is the input passed through the skip connection.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual-block",
      "equation"
    ],
    "equation": "h' = h + f[h, \\phi]",
    "figure": null
  },
  {
    "id": 496,
    "chapter": 11,
    "section": "11.3",
    "question": "What is batch normalization?",
    "answer": "A technique that normalizes the activations of each layer to have zero mean and unit variance across the batch, then applies a learned scale and shift.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 497,
    "chapter": 11,
    "section": "11.3",
    "question": "What are the four steps of batch normalization?",
    "answer": "1) Compute batch mean. 2) Compute batch variance. 3) Normalize: (x - mean)/√(var + ε). 4) Scale and shift: γ·x_norm + β, where γ and β are learned.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "steps"
    ],
    "equation": "\\hat{x} = \\frac{x - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}}, \\quad y = \\gamma\\hat{x} + \\beta",
    "figure": null
  },
  {
    "id": 498,
    "chapter": 11,
    "section": "11.3",
    "question": "Why does batch normalization help training?",
    "answer": "It reduces internal covariate shift (changing distribution of layer inputs), smooths the loss landscape, allows higher learning rates, and acts as mild regularization.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "benefits"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 499,
    "chapter": 11,
    "section": "11.3",
    "question": "How does batch normalization behave differently at training vs. test time?",
    "answer": "Training: uses batch statistics (mean, variance). Test: uses running averages of training statistics, making predictions deterministic for single inputs.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "inference"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 500,
    "chapter": 11,
    "section": "11.3",
    "question": "What is layer normalization?",
    "answer": "Normalizes across features for each individual example (rather than across the batch). Computes mean and variance over all features of a single input.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "layer-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 501,
    "chapter": 11,
    "section": "11.3",
    "question": "When is layer normalization preferred over batch normalization?",
    "answer": "For sequence models (RNNs, Transformers) where batch statistics are less meaningful, and when batch sizes are small or variable.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "layer-normalization",
      "use-cases"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 502,
    "chapter": 11,
    "section": "11.3",
    "question": "What is group normalization?",
    "answer": "Divides channels into groups and normalizes within each group for each example. Works well with small batch sizes, between layer norm and instance norm.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "group-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 503,
    "chapter": 11,
    "section": "11.4",
    "question": "What is ResNet?",
    "answer": "A residual network architecture that uses skip connections to train very deep networks (up to 152+ layers). Won ImageNet 2015 with 3.6% top-5 error.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "ResNet",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 504,
    "chapter": 11,
    "section": "11.4",
    "question": "How many layers did the original ResNet variants have?",
    "answer": "ResNet-18, ResNet-34, ResNet-50, ResNet-101, and ResNet-152. The number indicates the total layers.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "ResNet",
      "variants"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 505,
    "chapter": 11,
    "section": "11.4",
    "question": "What is the bottleneck residual block?",
    "answer": "A 3-layer block: 1×1 conv (reduce channels) → 3×3 conv → 1×1 conv (restore channels). More efficient than two 3×3 convs for deeper networks.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "bottleneck",
      "ResNet"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 506,
    "chapter": 11,
    "section": "11.2",
    "question": "What happens at a residual block when the spatial dimensions change?",
    "answer": "A projection shortcut (1×1 convolution with appropriate stride) is used to match dimensions, allowing the addition of input and output.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual",
      "dimension-matching"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 507,
    "chapter": 11,
    "section": "11.4",
    "question": "What was the training error observation that motivated ResNet?",
    "answer": "Deeper plain networks (without skip connections) had HIGHER training error than shallower ones - a degradation problem, not just overfitting.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "degradation",
      "motivation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 508,
    "chapter": 11,
    "section": "11.5",
    "question": "What is DenseNet?",
    "answer": "A network where each layer receives feature maps from ALL preceding layers (not just the previous one) via concatenation rather than addition.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DenseNet",
      "dense-connections"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 509,
    "chapter": 11,
    "section": "11.5",
    "question": "How does DenseNet differ from ResNet?",
    "answer": "ResNet adds the input to the output (h' = h + f[h]). DenseNet concatenates: each layer receives all previous feature maps as input, promoting feature reuse.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DenseNet",
      "ResNet",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 510,
    "chapter": 11,
    "section": "11.5",
    "question": "What is U-Net?",
    "answer": "An encoder-decoder architecture with skip connections between corresponding encoder and decoder layers, originally designed for biomedical image segmentation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "segmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 511,
    "chapter": 11,
    "section": "11.5",
    "question": "How do skip connections work in U-Net?",
    "answer": "Feature maps from each encoder level are concatenated with the corresponding decoder level, combining low-level spatial detail with high-level semantic information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "skip-connections"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 512,
    "chapter": 11,
    "section": "11.2",
    "question": "What would happen to a very deep network without residual connections?",
    "answer": "Training would likely fail due to vanishing gradients and the degradation problem. The network may perform worse than a shallower version.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "degradation",
      "deep-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 513,
    "chapter": 11,
    "section": "11.3",
    "question": "What is the ε (epsilon) in batch normalization?",
    "answer": "A small constant (e.g., 10⁻⁵) added for numerical stability to prevent division by zero when the variance is very small.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "batch-normalization",
      "epsilon"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 514,
    "chapter": 11,
    "section": "11.3",
    "question": "What are γ and β in batch normalization?",
    "answer": "Learned parameters: γ (scale) and β (shift). They allow the network to undo the normalization if needed, recovering the original representation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 515,
    "chapter": 11,
    "section": "11.4",
    "question": "What is the pre-activation residual block?",
    "answer": "A variant where batch normalization and activation come BEFORE the convolution: BN→ReLU→Conv→BN→ReLU→Conv, rather than after.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "pre-activation",
      "ResNet"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 516,
    "chapter": 11,
    "section": "11.2",
    "question": "Why is learning the residual easier than the full mapping?",
    "answer": "If the optimal function is close to identity, it's easier to push the residual toward zero than to learn an identity mapping through multiple nonlinear layers.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "residual",
      "identity-mapping"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 517,
    "chapter": 11,
    "section": "11.3",
    "question": "What is instance normalization?",
    "answer": "Normalizes each channel of each example independently. Used mainly in style transfer where the style information is encoded in feature statistics.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "instance-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 518,
    "chapter": 11,
    "section": "11.4",
    "question": "What did ResNet demonstrate about network depth?",
    "answer": "With proper residual connections, performance consistently improves with depth (up to 152 layers), solving the degradation problem of plain networks.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "ResNet",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 519,
    "chapter": 11,
    "section": "11.5",
    "question": "What is the encoder path in U-Net?",
    "answer": "A contracting path that uses convolutions and max pooling to downsample, increasing channels while decreasing spatial resolution, similar to a classification CNN.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "encoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 520,
    "chapter": 11,
    "section": "11.5",
    "question": "What is the decoder path in U-Net?",
    "answer": "An expanding path that uses transposed convolutions to upsample, decreasing channels while increasing spatial resolution back to the original input size.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "decoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 521,
    "chapter": 11,
    "section": "11.2",
    "question": "Can a residual block learn the identity function easily?",
    "answer": "Yes - by setting the residual function f[h,φ] to zero (all weights to zero), the block outputs h' = h + 0 = h, which is the identity.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual",
      "identity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 522,
    "chapter": 11,
    "section": "11.3",
    "question": "How does batch normalization act as regularization?",
    "answer": "The batch statistics add noise to each example's normalization (depending on other examples in the batch), acting similarly to dropout.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "batch-normalization",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 523,
    "chapter": 11,
    "section": "11.5",
    "question": "What is a feature pyramid in the context of residual networks?",
    "answer": "A multi-scale representation where features at different levels of the network capture different scales of information, useful for detecting objects at various sizes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "feature-pyramid",
      "multi-scale"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 524,
    "chapter": 11,
    "section": "11.4",
    "question": "How does ResNet-50 differ from ResNet-34?",
    "answer": "ResNet-50 uses bottleneck blocks (1×1→3×3→1×1) instead of simple 2-layer blocks, enabling more depth with manageable parameters.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ResNet-50",
      "bottleneck"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 525,
    "chapter": 11,
    "section": "11.3",
    "question": "What problem did batch normalization originally aim to solve?",
    "answer": "Internal covariate shift - the changing distribution of layer inputs during training that slows convergence and requires careful initialization.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "covariate-shift"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 526,
    "chapter": 11,
    "section": "11.2",
    "question": "What is the gradient through a residual block?",
    "answer": "∂h'/∂h = I + ∂f[h,φ]/∂h. The identity term I ensures the gradient is at least 1, preventing vanishing.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "residual",
      "gradient"
    ],
    "equation": "\\frac{\\partial h'}{\\partial h} = I + \\frac{\\partial f}{\\partial h}",
    "figure": null
  },
  {
    "id": 527,
    "chapter": 11,
    "section": "11.5",
    "question": "What applications is U-Net commonly used for?",
    "answer": "Biomedical image segmentation, satellite image analysis, and any task requiring precise spatial segmentation with limited training data.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "U-Net",
      "applications"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 528,
    "chapter": 11,
    "section": "11.5",
    "question": "What is a dense block in DenseNet?",
    "answer": "A group of layers where each layer receives concatenated feature maps from all previous layers in the block, followed by a transition layer for downsampling.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DenseNet",
      "dense-block"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 529,
    "chapter": 11,
    "section": "11.3",
    "question": "What is the running mean in batch normalization?",
    "answer": "An exponential moving average of batch means computed during training, used at test time for normalization instead of batch statistics.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "running-mean"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 530,
    "chapter": 11,
    "section": "11.2",
    "question": "What is the typical structure inside a residual block?",
    "answer": "Conv→BatchNorm→ReLU→Conv→BatchNorm→(add skip)→ReLU. Two convolutional layers with normalization and activation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual-block",
      "structure"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 531,
    "chapter": 11,
    "section": "11.4",
    "question": "What ImageNet error rate did ResNet-152 achieve?",
    "answer": "3.6% top-5 error rate, surpassing human-level performance (~5.1%) on this benchmark.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ResNet",
      "performance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 532,
    "chapter": 11,
    "section": "11.5",
    "question": "What advantage does DenseNet have over ResNet in terms of parameters?",
    "answer": "DenseNet reuses features through concatenation, requiring fewer parameters per layer since each layer can be narrower (fewer channels).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "DenseNet",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 533,
    "chapter": 11,
    "section": "11.3",
    "question": "Can batch normalization be used in recurrent networks?",
    "answer": "It's difficult because sequences have varying lengths. Layer normalization is preferred for RNNs and Transformers.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "RNN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 534,
    "chapter": 11,
    "section": "11.5",
    "question": "What is the growth rate in DenseNet?",
    "answer": "The number of new feature maps each layer adds. With growth rate k, layer l has k₀ + k×(l-1) input channels, where k₀ is the initial channels.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "DenseNet",
      "growth-rate"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 535,
    "chapter": 11,
    "section": "11.2",
    "question": "What is the degradation problem in deep networks?",
    "answer": "Adding more layers to a plain network causes TRAINING error to increase, not just test error. This is not overfitting but a training difficulty.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "degradation",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 536,
    "chapter": 11,
    "section": "11.3",
    "question": "What is the difference between batch normalization and weight normalization?",
    "answer": "Batch norm normalizes activations using batch statistics. Weight normalization reparameterizes the weight vectors to decouple magnitude and direction.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "weight-normalization",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 537,
    "chapter": 11,
    "section": "11.5",
    "question": "How does U-Net preserve fine-grained spatial details?",
    "answer": "Through skip connections that directly pass high-resolution feature maps from the encoder to the decoder, bypassing the information bottleneck.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "spatial-detail"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 538,
    "chapter": 11,
    "section": "11.4",
    "question": "What is a residual network's effective depth?",
    "answer": "Due to skip connections, residual networks behave like ensembles of many shallower networks. The effective depth may be much less than the total number of layers.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ResNet",
      "effective-depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 539,
    "chapter": 11,
    "section": "11.3",
    "question": "How many learnable parameters does a batch normalization layer with C channels have?",
    "answer": "2C parameters: C scale parameters (γ) and C shift parameters (β).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "batch-normalization",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 540,
    "chapter": 11,
    "section": "11.5",
    "question": "What is a transition layer in DenseNet?",
    "answer": "A 1×1 convolution followed by 2×2 average pooling between dense blocks, used to reduce the number of channels and spatial dimensions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DenseNet",
      "transition-layer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 541,
    "chapter": 12,
    "section": "12.1",
    "question": "What is the self-attention mechanism?",
    "answer": "A mechanism where each element in a sequence attends to all other elements to compute a weighted representation. It captures dependencies regardless of distance.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "self-attention",
      "transformers"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 542,
    "chapter": 12,
    "section": "12.1",
    "question": "What are queries, keys, and values in attention?",
    "answer": "Queries (Q) represent what we're looking for, keys (K) represent what each position offers, and values (V) are the information to be retrieved. Attention weights are computed from Q and K.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "queries",
      "keys",
      "values"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 543,
    "chapter": 12,
    "section": "12.1",
    "question": "Write the scaled dot-product attention formula.",
    "answer": "Attention(Q,K,V) = softmax(QK^T / √dₖ)V, where dₖ is the dimension of the keys.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "dot-product-attention",
      "formula"
    ],
    "equation": "\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right)V",
    "figure": null
  },
  {
    "id": 544,
    "chapter": 12,
    "section": "12.1",
    "question": "Why is the dot product scaled by √dₖ in attention?",
    "answer": "Without scaling, dot products grow large with dimension dₖ, pushing softmax into regions with very small gradients. Scaling by √dₖ keeps values in a moderate range.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "scaling",
      "dot-product"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 545,
    "chapter": 12,
    "section": "12.2",
    "question": "What is multi-head attention?",
    "answer": "Running multiple attention operations in parallel with different learned projections, then concatenating and projecting the results. This allows attending to different types of relationships.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "multi-head-attention"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 546,
    "chapter": 12,
    "section": "12.2",
    "question": "How does multi-head attention work computationally?",
    "answer": "Input is projected into h different Q,K,V sets (each of dimension d/h). Attention is computed independently for each head. Results are concatenated and linearly projected.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "multi-head-attention",
      "computation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 547,
    "chapter": 12,
    "section": "12.3",
    "question": "Why do transformers need positional encoding?",
    "answer": "Self-attention is permutation equivariant - it treats input positions identically. Positional encoding adds position information so the model can distinguish word order.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "positional-encoding",
      "order"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 548,
    "chapter": 12,
    "section": "12.3",
    "question": "What is sinusoidal positional encoding?",
    "answer": "Encoding position using sine and cosine functions of different frequencies: PE(pos,2i) = sin(pos/10000^(2i/d)), PE(pos,2i+1) = cos(pos/10000^(2i/d)).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "positional-encoding",
      "sinusoidal"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 549,
    "chapter": 12,
    "section": "12.4",
    "question": "What are the main components of a transformer encoder block?",
    "answer": "1) Multi-head self-attention. 2) Add & normalize (residual + layer norm). 3) Feed-forward network. 4) Add & normalize again.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "transformer-encoder",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 550,
    "chapter": 12,
    "section": "12.4",
    "question": "What is the feed-forward network in a transformer block?",
    "answer": "A two-layer MLP applied independently to each position: FFN(x) = ReLU(xW₁ + b₁)W₂ + b₂. Same weights at every position.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "feed-forward",
      "transformer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 551,
    "chapter": 12,
    "section": "12.5",
    "question": "What is the transformer decoder?",
    "answer": "A variant that uses masked self-attention (can only attend to previous positions) plus cross-attention to the encoder output. Used for generation tasks.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "transformer-decoder",
      "generation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 552,
    "chapter": 12,
    "section": "12.5",
    "question": "What is masked self-attention?",
    "answer": "Self-attention where each position can only attend to itself and previous positions, not future ones. Implemented by setting future attention weights to negative infinity before softmax.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "masked-attention",
      "causal"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 553,
    "chapter": 12,
    "section": "12.5",
    "question": "What is cross-attention in the decoder?",
    "answer": "Attention where the queries come from the decoder and the keys/values come from the encoder output, allowing the decoder to attend to the input sequence.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "cross-attention",
      "encoder-decoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 554,
    "chapter": 12,
    "section": "12.6",
    "question": "What is BERT?",
    "answer": "Bidirectional Encoder Representations from Transformers. A pre-trained transformer encoder that uses masked language modeling and next sentence prediction.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "BERT",
      "pre-training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 555,
    "chapter": 12,
    "section": "12.6",
    "question": "How is BERT pre-trained?",
    "answer": "1) Masked Language Modeling: randomly mask 15% of tokens and predict them. 2) Next Sentence Prediction: predict if two sentences follow each other.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "BERT",
      "MLM"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 556,
    "chapter": 12,
    "section": "12.6",
    "question": "What is GPT?",
    "answer": "Generative Pre-trained Transformer. Uses a transformer decoder with masked (causal) self-attention, trained to predict the next token autoregressively.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "GPT",
      "autoregressive"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 557,
    "chapter": 12,
    "section": "12.6",
    "question": "What is the key difference between BERT and GPT?",
    "answer": "BERT uses bidirectional attention (sees both left and right context). GPT uses causal attention (only sees previous tokens), making it suitable for generation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "BERT",
      "GPT",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 558,
    "chapter": 12,
    "section": "12.7",
    "question": "What is the Vision Transformer (ViT)?",
    "answer": "A transformer applied to images by splitting the image into patches, linearly embedding each patch, and processing the sequence of patch embeddings with a standard transformer.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ViT",
      "vision-transformer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 559,
    "chapter": 12,
    "section": "12.7",
    "question": "How does ViT convert an image to a sequence?",
    "answer": "The image is divided into fixed-size patches (e.g., 16×16). Each patch is flattened and linearly projected to create a sequence of patch embeddings.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ViT",
      "patches"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 560,
    "chapter": 12,
    "section": "12.1",
    "question": "What is the computational complexity of self-attention?",
    "answer": "O(n²·d) where n is sequence length and d is dimension. The n² comes from each position attending to all n positions.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "complexity",
      "self-attention"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 561,
    "chapter": 12,
    "section": "12.1",
    "question": "Why is self-attention powerful for capturing long-range dependencies?",
    "answer": "Every position directly attends to every other position in one layer, unlike CNNs (limited receptive field) or RNNs (sequential processing).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "long-range",
      "dependencies"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 562,
    "chapter": 12,
    "section": "12.4",
    "question": "What is the role of layer normalization in transformers?",
    "answer": "Stabilizes training by normalizing activations. Applied after each sub-layer (attention, FFN) in combination with residual connections.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "layer-normalization",
      "transformers"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 563,
    "chapter": 12,
    "section": "12.4",
    "question": "What is the residual connection pattern in transformers?",
    "answer": "output = LayerNorm(x + SubLayer(x)). The input is added to the sublayer output, then normalized. This aids gradient flow.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "residual",
      "transformer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 564,
    "chapter": 12,
    "section": "12.6",
    "question": "What is tokenization in NLP transformers?",
    "answer": "Breaking text into tokens (words, subwords, or characters) that form the input sequence. Common methods include BPE, WordPiece, and SentencePiece.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "tokenization",
      "NLP"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 565,
    "chapter": 12,
    "section": "12.6",
    "question": "What is Byte Pair Encoding (BPE)?",
    "answer": "A subword tokenization algorithm that iteratively merges the most frequent pair of adjacent tokens, building a vocabulary of common subword units.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "BPE",
      "tokenization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 566,
    "chapter": 12,
    "section": "12.7",
    "question": "What is the [CLS] token in BERT/ViT?",
    "answer": "A special classification token prepended to the input. Its final representation is used as the aggregate sequence representation for classification tasks.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "CLS-token",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 567,
    "chapter": 12,
    "section": "12.1",
    "question": "What does the attention weight matrix represent?",
    "answer": "A matrix of soft weights (rows sum to 1) where entry (i,j) indicates how much position i attends to position j. It captures pairwise relationships.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "attention-weights",
      "matrix"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 568,
    "chapter": 12,
    "section": "12.2",
    "question": "If a transformer has 8 attention heads and model dimension 512, what is each head's dimension?",
    "answer": "512/8 = 64. Each head operates on a 64-dimensional subspace.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "multi-head",
      "dimension"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 569,
    "chapter": 12,
    "section": "12.3",
    "question": "What is learned positional encoding?",
    "answer": "Instead of fixed sinusoidal functions, the position embeddings are learned parameters that are optimized during training.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "positional-encoding",
      "learned"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 570,
    "chapter": 12,
    "section": "12.4",
    "question": "How many parameters does a transformer block with dimension d have (approximately)?",
    "answer": "Approximately 12d² (from 4 weight matrices in multi-head attention: Q,K,V,O, each d×d, plus 2 matrices in FFN of sizes d×4d and 4d×d).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "parameters",
      "transformer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 571,
    "chapter": 12,
    "section": "12.6",
    "question": "What is fine-tuning a pre-trained transformer?",
    "answer": "Taking a model pre-trained on a large corpus and continuing training on a smaller task-specific dataset, often with a task-specific head added.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "fine-tuning",
      "transfer-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 572,
    "chapter": 12,
    "section": "12.1",
    "question": "What happens when attention weights are uniform?",
    "answer": "Each position receives an equal average of all values - essentially a mean pooling. The model fails to focus on relevant information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "attention",
      "uniform"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 573,
    "chapter": 12,
    "section": "12.6",
    "question": "What is autoregressive generation in GPT?",
    "answer": "Generating text one token at a time, where each new token prediction is conditioned on all previously generated tokens, using masked self-attention.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "autoregressive",
      "GPT"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 574,
    "chapter": 12,
    "section": "12.7",
    "question": "What advantage does ViT have over CNNs for images?",
    "answer": "Global attention from the first layer (no limited receptive field), flexible to input size, and benefits from large-scale pre-training. Better scaling with more data.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ViT",
      "CNN",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 575,
    "chapter": 12,
    "section": "12.5",
    "question": "What is teacher forcing in transformer training?",
    "answer": "During training, the decoder receives the ground truth previous tokens as input (rather than its own predictions), speeding up training.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "teacher-forcing",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 576,
    "chapter": 12,
    "section": "12.2",
    "question": "Why use multiple attention heads instead of one?",
    "answer": "Different heads can learn different types of relationships (syntactic, semantic, positional). This increases the model's expressive power.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "multi-head",
      "diversity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 577,
    "chapter": 12,
    "section": "12.4",
    "question": "What is the typical hidden dimension of the FFN relative to model dimension?",
    "answer": "The FFN inner dimension is typically 4× the model dimension (e.g., model dim 512, FFN dim 2048).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "FFN",
      "dimension"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 578,
    "chapter": 12,
    "section": "12.6",
    "question": "What is the difference between encoder-only and decoder-only transformers?",
    "answer": "Encoder-only (BERT): bidirectional attention, good for understanding tasks. Decoder-only (GPT): causal attention, good for generation. Encoder-decoder: for sequence-to-sequence.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "encoder",
      "decoder",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 579,
    "chapter": 12,
    "section": "12.7",
    "question": "What is a patch embedding in ViT?",
    "answer": "A linear projection that maps a flattened image patch (e.g., 16×16×3 = 768 values) to the model dimension, creating one token per patch.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "patch-embedding",
      "ViT"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 580,
    "chapter": 12,
    "section": "12.1",
    "question": "What is the softmax temperature in attention?",
    "answer": "The scaling factor (√dₖ) acts like an inverse temperature. Larger values make the distribution more uniform; smaller values make it peakier.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "softmax-temperature",
      "attention"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 581,
    "chapter": 12,
    "section": "12.6",
    "question": "What problem does masked language modeling solve?",
    "answer": "It creates a self-supervised pre-training objective: predict randomly masked tokens from context, forcing the model to learn bidirectional language understanding.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "MLM",
      "self-supervised"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 582,
    "chapter": 12,
    "section": "12.4",
    "question": "What is pre-norm vs post-norm in transformers?",
    "answer": "Pre-norm: LayerNorm before sublayer, output = x + SubLayer(LayerNorm(x)). Post-norm: LayerNorm after, output = LayerNorm(x + SubLayer(x)). Pre-norm often trains more stably.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "pre-norm",
      "post-norm"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 583,
    "chapter": 12,
    "section": "12.7",
    "question": "How many tokens does ViT produce from a 224×224 image with 16×16 patches?",
    "answer": "(224/16) × (224/16) = 14 × 14 = 196 patch tokens, plus 1 [CLS] token = 197 total.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ViT",
      "tokens",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 584,
    "chapter": 12,
    "section": "12.6",
    "question": "What is the context window of a transformer?",
    "answer": "The maximum sequence length the model can process. Limited by memory (O(n²) attention). Typical values: 512-2048 for early models, up to 100K+ for modern ones.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "context-window",
      "sequence-length"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 585,
    "chapter": 12,
    "section": "12.1",
    "question": "Can self-attention capture relative positions without positional encoding?",
    "answer": "No. Self-attention is permutation equivariant - it cannot distinguish different orderings of the same set of tokens without position information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "self-attention",
      "position"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 586,
    "chapter": 12,
    "section": "12.4",
    "question": "What is the purpose of residual connections in transformers?",
    "answer": "Enable gradient flow through deep networks, prevent degradation, and allow each layer to learn only the incremental change needed.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "residual",
      "gradient-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 587,
    "chapter": 12,
    "section": "12.6",
    "question": "What is the difference between pre-training and fine-tuning?",
    "answer": "Pre-training: learning general representations on a large unlabeled corpus. Fine-tuning: adapting the pre-trained model to a specific downstream task with labeled data.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "pre-training",
      "fine-tuning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 588,
    "chapter": 12,
    "section": "12.2",
    "question": "What is the output projection in multi-head attention?",
    "answer": "After concatenating all heads' outputs, a linear projection W_O maps the concatenated result back to the model dimension.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "output-projection",
      "multi-head"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 589,
    "chapter": 12,
    "section": "12.5",
    "question": "What is the attention mask in causal transformers?",
    "answer": "A triangular matrix that prevents positions from attending to future positions by setting those attention scores to -∞ before softmax.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "attention-mask",
      "causal"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 590,
    "chapter": 12,
    "section": "12.7",
    "question": "What is a SWIN transformer?",
    "answer": "A Vision Transformer that uses shifted windows for local attention, reducing computational cost from O(n²) to O(n) while maintaining global information flow.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "SWIN",
      "efficient-attention"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 591,
    "chapter": 13,
    "section": "13.1",
    "question": "What is a graph neural network (GNN)?",
    "answer": "A neural network designed to operate on graph-structured data, where nodes are connected by edges. GNNs learn representations that respect the graph topology.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "GNN",
      "graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 592,
    "chapter": 13,
    "section": "13.1",
    "question": "What are the components of a graph?",
    "answer": "Nodes (vertices) representing entities, edges representing relationships between nodes, and optionally node features, edge features, and edge weights.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "nodes",
      "edges",
      "graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 593,
    "chapter": 13,
    "section": "13.1",
    "question": "What is the adjacency matrix?",
    "answer": "A matrix A where entry Aᵢⱼ = 1 if there is an edge between nodes i and j, and 0 otherwise. For weighted graphs, entries are the edge weights.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "adjacency-matrix"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 594,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the message passing framework in GNNs?",
    "answer": "Each node updates its representation by aggregating 'messages' from its neighbors. Typically: 1) compute messages, 2) aggregate (sum/mean/max), 3) update node features.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "message-passing",
      "aggregation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 595,
    "chapter": 13,
    "section": "13.2",
    "question": "What is a graph convolution?",
    "answer": "By analogy with image convolution, a graph convolution aggregates features from a node's neighborhood using shared weights, producing updated node representations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "graph-convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 596,
    "chapter": 13,
    "section": "13.2",
    "question": "Write the basic equation for a graph convolutional layer.",
    "answer": "h'ᵢ = σ(Σⱼ∈N(i) (1/cᵢⱼ)·Whⱼ + b), where N(i) are neighbors of node i, W are shared weights, and cᵢⱼ is a normalization constant.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GCN",
      "equation"
    ],
    "equation": "h'_i = \\sigma\\left(\\sum_{j \\in \\mathcal{N}(i)} \\frac{1}{c_{ij}} W h_j + b\\right)",
    "figure": null
  },
  {
    "id": 597,
    "chapter": 13,
    "section": "13.2",
    "question": "What is permutation equivariance in GNNs?",
    "answer": "The output changes consistently with the ordering of nodes - relabeling nodes produces the same relabeling in outputs. GNNs should not depend on arbitrary node ordering.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "permutation-equivariance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 598,
    "chapter": 13,
    "section": "13.2",
    "question": "Why must GNN operations be permutation equivariant?",
    "answer": "Graphs have no inherent ordering of nodes. The same graph with nodes in different order should produce equivalent (appropriately reordered) outputs.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "permutation-equivariance",
      "invariance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 599,
    "chapter": 13,
    "section": "13.2",
    "question": "What aggregation functions are commonly used in GNNs?",
    "answer": "Sum, mean, and max. Sum captures neighborhood size information. Mean normalizes by degree. Max captures the most prominent feature.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "aggregation",
      "functions"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 600,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the difference between sum and mean aggregation?",
    "answer": "Sum preserves information about how many neighbors contribute (proportional to degree). Mean normalizes by the number of neighbors, losing degree information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "sum-aggregation",
      "mean-aggregation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 601,
    "chapter": 13,
    "section": "13.3",
    "question": "What is a Graph Convolutional Network (GCN)?",
    "answer": "A specific GNN architecture by Kipf & Welling that uses a symmetric normalization of the adjacency matrix: H' = σ(D̃⁻¹/²ÃD̃⁻¹/²HW).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GCN",
      "Kipf-Welling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 602,
    "chapter": 13,
    "section": "13.3",
    "question": "What is the degree matrix in GNNs?",
    "answer": "A diagonal matrix D where Dᵢᵢ equals the degree (number of connections) of node i. Used for normalizing the adjacency matrix.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "degree-matrix"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 603,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the over-smoothing problem in GNNs?",
    "answer": "As more GNN layers are stacked, node representations become increasingly similar (converge to the same value), losing distinguishing information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "over-smoothing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 604,
    "chapter": 13,
    "section": "13.2",
    "question": "Why does over-smoothing occur in deep GNNs?",
    "answer": "Each layer mixes information from increasingly distant neighborhoods. After many layers, every node's representation depends on the entire graph, making them all similar.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "over-smoothing",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 605,
    "chapter": 13,
    "section": "13.3",
    "question": "What is the self-loop in GCN?",
    "answer": "Adding identity to the adjacency matrix (Ã = A + I) so each node also considers its own features during aggregation, not just neighbors.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "self-loop",
      "GCN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 606,
    "chapter": 13,
    "section": "13.4",
    "question": "What is graph pooling?",
    "answer": "Operations that reduce the number of nodes in a graph (analogous to spatial pooling in CNNs). Used for graph-level predictions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "graph-pooling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 607,
    "chapter": 13,
    "section": "13.4",
    "question": "What is global mean/sum pooling for graphs?",
    "answer": "Averaging or summing all node representations to create a single vector representing the entire graph. Used for graph classification.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "global-pooling",
      "graph-classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 608,
    "chapter": 13,
    "section": "13.1",
    "question": "What are common applications of GNNs?",
    "answer": "Molecular property prediction, social network analysis, recommendation systems, traffic prediction, knowledge graphs, and drug discovery.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "applications",
      "GNN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 609,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the receptive field of a GNN node after K layers?",
    "answer": "All nodes within K hops in the graph. After K layers of message passing, a node has aggregated information from its K-hop neighborhood.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "receptive-field",
      "K-hop"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 610,
    "chapter": 13,
    "section": "13.2",
    "question": "How do edge features get incorporated in GNNs?",
    "answer": "Edge features can modify messages (e.g., multiply or concatenate with node features before aggregation), condition the weight matrix, or be treated as additional message components.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "edge-features"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 611,
    "chapter": 13,
    "section": "13.3",
    "question": "What is GraphSAGE?",
    "answer": "A GNN that samples a fixed number of neighbors and learns aggregation functions (mean, LSTM, or pooling), enabling inductive learning on unseen nodes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GraphSAGE",
      "sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 612,
    "chapter": 13,
    "section": "13.3",
    "question": "What is Graph Attention Network (GAT)?",
    "answer": "A GNN that uses attention mechanisms to weigh neighbor contributions differently, rather than using fixed weights based on graph structure.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "GAT",
      "attention"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 613,
    "chapter": 13,
    "section": "13.3",
    "question": "How does GAT compute attention weights?",
    "answer": "Using a shared attention mechanism: αᵢⱼ = softmax(LeakyReLU(a^T[Whᵢ ∥ Whⱼ])), where ∥ is concatenation and a is a learned attention vector.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GAT",
      "attention-weights"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 614,
    "chapter": 13,
    "section": "13.1",
    "question": "What is a directed vs undirected graph?",
    "answer": "Undirected: edges have no direction (A is symmetric). Directed: edges go from one node to another (A may not be symmetric).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "directed",
      "undirected"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 615,
    "chapter": 13,
    "section": "13.4",
    "question": "What is hierarchical graph pooling?",
    "answer": "Progressively coarsening the graph by clustering nodes into supernodes, reducing graph size while preserving structure for multi-level analysis.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "hierarchical-pooling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 616,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the difference between spectral and spatial GNN methods?",
    "answer": "Spectral methods operate in the frequency domain using graph Fourier transform. Spatial methods directly aggregate neighbor features in the graph domain.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "spectral",
      "spatial"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 617,
    "chapter": 13,
    "section": "13.1",
    "question": "What types of predictions can GNNs make?",
    "answer": "Node-level (classify each node), edge-level (predict edge properties), and graph-level (classify entire graphs) predictions.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "predictions",
      "node",
      "edge",
      "graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 618,
    "chapter": 13,
    "section": "13.2",
    "question": "What is a message function in message passing?",
    "answer": "A function that computes the message from node j to node i, typically based on the features of both nodes and the edge between them.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "message-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 619,
    "chapter": 13,
    "section": "13.2",
    "question": "What is an update function in message passing?",
    "answer": "A function that combines the aggregated messages with the node's own features to produce the updated node representation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "update-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 620,
    "chapter": 13,
    "section": "13.2",
    "question": "How many layers do most practical GNNs use?",
    "answer": "Typically 2-5 layers, due to the over-smoothing problem. More layers cause all node representations to converge, reducing performance.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "layers",
      "over-smoothing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 621,
    "chapter": 13,
    "section": "13.3",
    "question": "What is the Weisfeiler-Leman (WL) test?",
    "answer": "A graph isomorphism test that iteratively hashes node labels based on their neighborhoods. GNNs with sum aggregation are as powerful as the 1-WL test.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "WL-test",
      "expressiveness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 622,
    "chapter": 13,
    "section": "13.3",
    "question": "What limits the expressiveness of standard GNNs?",
    "answer": "Standard message-passing GNNs cannot distinguish certain non-isomorphic graphs that the 1-WL test cannot distinguish.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "expressiveness",
      "WL-test"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 623,
    "chapter": 13,
    "section": "13.1",
    "question": "How is a molecule represented as a graph?",
    "answer": "Atoms are nodes (with features like atom type, charge) and chemical bonds are edges (with features like bond type, length).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "molecular-graph",
      "chemistry"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 624,
    "chapter": 13,
    "section": "13.2",
    "question": "What is a heterogeneous graph?",
    "answer": "A graph with different types of nodes and/or edges. For example, a social network with user nodes, post nodes, and different relationship edges.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "heterogeneous-graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 625,
    "chapter": 13,
    "section": "13.4",
    "question": "What is graph isomorphism?",
    "answer": "Two graphs are isomorphic if there exists a one-to-one mapping between their nodes that preserves all edges. Determining this is computationally hard in general.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "graph-isomorphism"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 626,
    "chapter": 13,
    "section": "13.2",
    "question": "What is neighborhood normalization in GCN?",
    "answer": "Dividing the aggregated neighbor features by a function of the node degrees to prevent nodes with many neighbors from having disproportionately large representations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "normalization",
      "degree"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 627,
    "chapter": 13,
    "section": "13.3",
    "question": "What are skip connections in GNNs?",
    "answer": "Adding the input node features to the output of a GNN layer (like ResNet), helping mitigate over-smoothing and preserving original node information.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "skip-connections",
      "GNN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 628,
    "chapter": 13,
    "section": "13.1",
    "question": "What is a knowledge graph?",
    "answer": "A directed graph where nodes are entities and edges are labeled relationships (e.g., 'Paris' -capitalOf-> 'France'). Used for reasoning and question answering.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "knowledge-graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 629,
    "chapter": 13,
    "section": "13.2",
    "question": "What is permutation invariance in graph-level tasks?",
    "answer": "The graph-level prediction should be the same regardless of how nodes are ordered. Achieved by using invariant aggregation (sum, mean, max) over all nodes.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "permutation-invariance",
      "graph-level"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 630,
    "chapter": 13,
    "section": "13.3",
    "question": "What is graph normalization?",
    "answer": "Analogous to batch/layer normalization but for graphs. Normalizes node features across nodes in a graph or across graphs in a batch.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "graph-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 631,
    "chapter": 13,
    "section": "13.4",
    "question": "What is a graph transformer?",
    "answer": "A transformer architecture adapted for graphs, using attention over all nodes (or neighbors) with optional structural encoding to capture graph topology.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "graph-transformer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 632,
    "chapter": 13,
    "section": "13.2",
    "question": "How do GNNs handle graphs of different sizes?",
    "answer": "Through aggregation operations (sum/mean/max) that produce fixed-size outputs regardless of the number of neighbors or nodes, making GNNs flexible to varying graph sizes.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "variable-size",
      "aggregation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 633,
    "chapter": 13,
    "section": "13.1",
    "question": "What is node embedding?",
    "answer": "Learning a low-dimensional vector representation for each node that captures its structural role and feature information in the graph.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "node-embedding",
      "representation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 634,
    "chapter": 13,
    "section": "13.3",
    "question": "What is the difference between transductive and inductive GNNs?",
    "answer": "Transductive: trained and tested on the same graph. Inductive: can generalize to unseen nodes or entirely new graphs (e.g., GraphSAGE).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "transductive",
      "inductive"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 635,
    "chapter": 13,
    "section": "13.4",
    "question": "What is DiffPool?",
    "answer": "A differentiable graph pooling method that learns a soft assignment of nodes to clusters, enabling hierarchical graph-level representations.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "DiffPool",
      "pooling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 636,
    "chapter": 13,
    "section": "13.2",
    "question": "What is the relation between GNNs and the Laplacian matrix?",
    "answer": "The graph Laplacian L = D - A appears in spectral GNN methods. Its eigenvalues/vectors define the graph Fourier transform used in spectral convolutions.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Laplacian",
      "spectral"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 637,
    "chapter": 13,
    "section": "13.1",
    "question": "What is a bipartite graph?",
    "answer": "A graph whose nodes can be divided into two disjoint sets such that edges only connect nodes from different sets. Used in recommendation systems.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "bipartite-graph"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 638,
    "chapter": 13,
    "section": "13.2",
    "question": "What is jumping knowledge in GNNs?",
    "answer": "A technique where the final node representation aggregates intermediate representations from all layers, allowing each node to select the best scope of information.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "jumping-knowledge"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 639,
    "chapter": 13,
    "section": "13.2",
    "question": "How does a 2-layer GNN compare to a 2-hop neighborhood aggregation?",
    "answer": "They are equivalent. After K layers of message passing, each node has aggregated information from all nodes within K hops.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "layers",
      "hops"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 640,
    "chapter": 13,
    "section": "13.1",
    "question": "Why can't standard CNNs be applied to graph data?",
    "answer": "CNNs assume a regular grid structure (fixed neighborhood). Graphs have irregular topology with varying numbers of neighbors per node.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "CNN",
      "graph",
      "comparison"
    ],
    "equation": null,
    "figure": null
  }
];
