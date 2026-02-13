export const questionsCh1to5 = [
  {
    "id": 1,
    "chapter": 1,
    "section": "1.1",
    "question": "What are the three main types of machine learning discussed in this book?",
    "answer": "Supervised learning, unsupervised learning, and reinforcement learning.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "introduction",
      "machine-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 2,
    "chapter": 1,
    "section": "1.1",
    "question": "In supervised learning, what is the relationship between inputs and outputs?",
    "answer": "The model learns a mapping from input data x to output predictions y using labeled training examples.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "supervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 3,
    "chapter": 1,
    "section": "1.1",
    "question": "What is the difference between regression and classification in supervised learning?",
    "answer": "In regression, the output y is a continuous number (e.g., predicting age). In classification, the output is a discrete category (e.g., predicting whether an image contains a cat or dog).",
    "page": 2,
    "difficulty": "easy",
    "tags": [
      "regression",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 4,
    "chapter": 1,
    "section": "1.1",
    "question": "Give three real-world examples of supervised learning tasks.",
    "answer": "(1) Predicting house prices from features (regression), (2) classifying emails as spam/not-spam (binary classification), (3) recognizing handwritten digits (multiclass classification).",
    "page": 2,
    "difficulty": "easy",
    "tags": [
      "supervised-learning",
      "applications"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 5,
    "chapter": 1,
    "section": "1.1",
    "question": "What is a model in the context of supervised learning?",
    "answer": "A model is a mathematical function f[x, φ] that maps inputs x to outputs y, parameterized by parameters φ.",
    "page": 3,
    "difficulty": "medium",
    "tags": [
      "model",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 6,
    "chapter": 1,
    "section": "1.1",
    "question": "What role does the loss function play in supervised learning?",
    "answer": "The loss function quantifies the mismatch between the model predictions and the ground truth training outputs. Training aims to find parameters that minimize this loss.",
    "page": 4,
    "difficulty": "medium",
    "tags": [
      "loss-function",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 7,
    "chapter": 1,
    "section": "1.1",
    "question": "What is the training process in supervised learning?",
    "answer": "The training process searches for model parameters φ that minimize the loss function, using optimization algorithms like gradient descent on a training dataset of input/output pairs.",
    "page": 4,
    "difficulty": "medium",
    "tags": [
      "training",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 8,
    "chapter": 1,
    "section": "1.1",
    "question": "After training a supervised learning model, how is it used for new data?",
    "answer": "During inference, we pass a new input x through the trained model f[x, φ̂] to get the predicted output ŷ. The model uses the learned parameters φ̂.",
    "page": 5,
    "difficulty": "easy",
    "tags": [
      "inference",
      "prediction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 9,
    "chapter": 1,
    "section": "1.1",
    "question": "What does it mean for a model to generalize well?",
    "answer": "A model generalizes well when it performs accurately on new, unseen test data, not just on the training data it was fitted to.",
    "page": 5,
    "difficulty": "medium",
    "tags": [
      "generalization",
      "test-data"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 10,
    "chapter": 1,
    "section": "1.1",
    "question": "Why might a model perform well on training data but poorly on test data?",
    "answer": "This is called overfitting. The model memorizes idiosyncrasies and noise in the training data rather than learning the true underlying pattern, so it fails to generalize.",
    "page": 5,
    "difficulty": "medium",
    "tags": [
      "overfitting",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 11,
    "chapter": 1,
    "section": "1.2",
    "question": "What is unsupervised learning?",
    "answer": "Unsupervised learning builds models from input data x without associated output labels y. It aims to learn the structure or distribution of the data.",
    "page": 7,
    "difficulty": "easy",
    "tags": [
      "unsupervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 12,
    "chapter": 1,
    "section": "1.2",
    "question": "What is a generative model?",
    "answer": "A generative model learns the probability distribution Pr(x) of the data and can generate new synthetic data examples by sampling from this distribution.",
    "page": 7,
    "difficulty": "medium",
    "tags": [
      "generative-model",
      "probability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 13,
    "chapter": 1,
    "section": "1.2",
    "question": "What are latent variables in the context of generative models?",
    "answer": "Latent variables z are hidden/unobserved variables that explain the structure in the data. They represent a low-dimensional description of high-dimensional data.",
    "page": 8,
    "difficulty": "medium",
    "tags": [
      "latent-variables",
      "generative-model"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 14,
    "chapter": 1,
    "section": "1.2",
    "question": "What is the manifold hypothesis?",
    "answer": "The manifold hypothesis states that high-dimensional data (like images) actually lies on or near a lower-dimensional manifold embedded in the high-dimensional space.",
    "page": 8,
    "difficulty": "hard",
    "tags": [
      "manifold",
      "dimensionality"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 15,
    "chapter": 1,
    "section": "1.2",
    "question": "How can latent variables be used for data interpolation?",
    "answer": "By finding the latent representations z₁ and z₂ of two real examples, we can interpolate between them in latent space and decode intermediate points back to data space to create smooth transitions.",
    "page": 9,
    "difficulty": "hard",
    "tags": [
      "latent-variables",
      "interpolation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 16,
    "chapter": 1,
    "section": "1.2",
    "question": "Name two major types of generative models covered in this book.",
    "answer": "Generative adversarial networks (GANs), variational autoencoders (VAEs), normalizing flows, and diffusion models.",
    "page": 9,
    "difficulty": "medium",
    "tags": [
      "generative-model",
      "GANs",
      "VAEs"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 17,
    "chapter": 1,
    "section": "1.2",
    "question": "How can generative models with latent variables benefit supervised learning?",
    "answer": "They can learn structured outputs. For example, mapping text to image latent variables produces plausible images, requires fewer paired examples, and allows diverse outputs by introducing randomness.",
    "page": 10,
    "difficulty": "hard",
    "tags": [
      "generative-model",
      "supervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 18,
    "chapter": 1,
    "section": "1.3",
    "question": "What distinguishes reinforcement learning from supervised learning?",
    "answer": "In reinforcement learning, an agent learns by interacting with an environment and receiving rewards, rather than learning from labeled input/output pairs. The agent must discover which actions maximize cumulative reward.",
    "page": 11,
    "difficulty": "medium",
    "tags": [
      "reinforcement-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 19,
    "chapter": 1,
    "section": "1.3",
    "question": "What is the exploration-exploitation trade-off in reinforcement learning?",
    "answer": "The agent must balance exploring new actions to discover potentially better strategies (exploration) versus using the currently known best strategy to maximize reward (exploitation).",
    "page": 11,
    "difficulty": "hard",
    "tags": [
      "reinforcement-learning",
      "exploration"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 20,
    "chapter": 1,
    "section": "1.4",
    "question": "Name three ethical concerns related to deep learning discussed in the book.",
    "answer": "(1) Algorithmic bias and fairness, (2) deepfakes and intentional misuse, (3) surveillance and privacy, (4) environmental impact of training large models, (5) job displacement.",
    "page": 12,
    "difficulty": "medium",
    "tags": [
      "ethics",
      "bias",
      "fairness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 21,
    "chapter": 1,
    "section": "1.4",
    "question": "What is algorithmic bias in machine learning?",
    "answer": "Algorithmic bias occurs when a model systematically produces unfair outcomes for certain groups, often because the training data reflects historical biases or underrepresents certain populations.",
    "page": 13,
    "difficulty": "medium",
    "tags": [
      "ethics",
      "bias"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 22,
    "chapter": 1,
    "section": "1.4",
    "question": "Why is the environmental impact of deep learning a concern?",
    "answer": "Training large deep learning models requires enormous computational resources, consuming significant energy and producing substantial carbon emissions.",
    "page": 14,
    "difficulty": "easy",
    "tags": [
      "ethics",
      "environment"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 23,
    "chapter": 1,
    "section": "1.5",
    "question": "How is the book structured in terms of its main parts?",
    "answer": "Part I (Ch 2-9): Core deep learning pipeline. Part II (Ch 10-13): Specialized architectures. Part III (Ch 14-18): Generative models. Part IV (Ch 19): Reinforcement learning. Part V (Ch 20-21): Theory and ethics.",
    "page": 15,
    "difficulty": "easy",
    "tags": [
      "book-structure"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 24,
    "chapter": 1,
    "section": "1.7",
    "question": "What mathematical prerequisites are needed for the first part of the book?",
    "answer": "Introductory linear algebra, calculus, and probability. These are reviewed in the appendices.",
    "page": 16,
    "difficulty": "easy",
    "tags": [
      "prerequisites",
      "mathematics"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 25,
    "chapter": 2,
    "section": "2.1",
    "question": "What are the three components needed to define a supervised learning problem?",
    "answer": "(1) A model that maps inputs to outputs, (2) a loss function that quantifies prediction quality, and (3) an optimization algorithm to find the best parameters.",
    "page": 17,
    "difficulty": "easy",
    "tags": [
      "supervised-learning",
      "model",
      "loss"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 26,
    "chapter": 2,
    "section": "2.1",
    "question": "What is a training dataset in supervised learning?",
    "answer": "A training dataset is a collection of I input/output pairs {xᵢ, yᵢ} that are used to learn the model parameters.",
    "page": 17,
    "difficulty": "easy",
    "tags": [
      "training-data"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 27,
    "chapter": 2,
    "section": "2.1",
    "question": "What is the difference between model parameters and hyperparameters?",
    "answer": "Parameters (φ) are learned from data during training (e.g., weights). Hyperparameters are set before training and control the model structure or learning process (e.g., number of hidden layers, learning rate).",
    "page": 17,
    "difficulty": "medium",
    "tags": [
      "parameters",
      "hyperparameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 28,
    "chapter": 2,
    "section": "2.2",
    "question": "Write the equation for a 1D linear regression model.",
    "answer": "y = φ₀ + φ₁x, where φ₀ is the y-intercept (bias) and φ₁ is the slope.",
    "page": 18,
    "difficulty": "easy",
    "tags": [
      "linear-regression"
    ],
    "equation": "y = \\phi_0 + \\phi_1 x",
    "figure": null
  },
  {
    "id": 29,
    "chapter": 2,
    "section": "2.2",
    "question": "In linear regression y = φ₀ + φ₁x, what do φ₀ and φ₁ represent geometrically?",
    "answer": "φ₀ is the y-intercept (the value of y when x = 0), and φ₁ is the slope (how much y changes for a unit change in x).",
    "page": 18,
    "difficulty": "easy",
    "tags": [
      "linear-regression",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 30,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the least squares loss function for linear regression?",
    "answer": "L[φ] = Σᵢ(f[xᵢ, φ] - yᵢ)² = Σᵢ(φ₀ + φ₁xᵢ - yᵢ)². It sums the squared differences between predicted and actual outputs.",
    "page": 19,
    "difficulty": "medium",
    "tags": [
      "loss-function",
      "least-squares"
    ],
    "equation": "L[\\phi] = \\sum_{i=1}^{I}(\\phi_0 + \\phi_1 x_i - y_i)^2",
    "figure": null
  },
  {
    "id": 31,
    "chapter": 2,
    "section": "2.2",
    "question": "Why do we square the differences in the least squares loss rather than using absolute differences?",
    "answer": "Squaring (1) penalizes larger errors more, (2) is differentiable everywhere (unlike absolute value), which makes optimization easier, and (3) has a probabilistic justification via the normal distribution.",
    "page": 19,
    "difficulty": "hard",
    "tags": [
      "loss-function",
      "least-squares"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 32,
    "chapter": 2,
    "section": "2.2",
    "question": "For a 1D linear regression model, how many parameters are there?",
    "answer": "Two parameters: φ₀ (intercept/bias) and φ₁ (slope).",
    "page": 18,
    "difficulty": "easy",
    "tags": [
      "linear-regression",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 33,
    "chapter": 2,
    "section": "2.2",
    "question": "Can the least squares loss function for linear regression have multiple minima?",
    "answer": "No. The loss function for linear regression is convex (bowl-shaped), so it has a single global minimum. This means any local minimum is also the global minimum.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "convexity",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 34,
    "chapter": 2,
    "section": "2.2",
    "question": "What does it mean for a loss function to be convex?",
    "answer": "A function is convex if every chord (line segment between two points on the surface) lies above the function. Convex functions have a single global minimum with no local minima.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "convexity",
      "loss-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 35,
    "chapter": 2,
    "section": "2.2",
    "question": "How can the optimal parameters of linear regression be found analytically?",
    "answer": "By setting the derivatives of the loss with respect to each parameter to zero and solving the resulting system of linear equations (the normal equations).",
    "page": 20,
    "difficulty": "hard",
    "tags": [
      "linear-regression",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 36,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the closed-form solution for linear regression called?",
    "answer": "The normal equations (or ordinary least squares solution): φ̂ = (X^TX)⁻¹X^Ty.",
    "page": 21,
    "difficulty": "hard",
    "tags": [
      "linear-regression",
      "normal-equations"
    ],
    "equation": "\\hat{\\phi} = (X^T X)^{-1} X^T y",
    "figure": null
  },
  {
    "id": 37,
    "chapter": 2,
    "section": "2.2",
    "question": "If we have 100 training data points for 1D linear regression, is the model likely to pass through all data points?",
    "answer": "No. A linear model with 2 parameters can only fit a straight line. With 100 points, it finds the best-fitting line, but most points will not lie exactly on it.",
    "page": 19,
    "difficulty": "easy",
    "tags": [
      "linear-regression",
      "fitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 38,
    "chapter": 2,
    "section": "2.3",
    "question": "Why is a linear regression model insufficient for most real-world problems?",
    "answer": "Linear regression can only represent straight-line relationships. Most real-world data has nonlinear patterns that cannot be captured by a linear function.",
    "page": 22,
    "difficulty": "easy",
    "tags": [
      "linear-regression",
      "limitations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 39,
    "chapter": 2,
    "section": "2.1",
    "question": "What is inference in the context of a trained supervised learning model?",
    "answer": "Inference is the process of using the trained model to make predictions on new, unseen data by computing ŷ = f[x, φ̂].",
    "page": 18,
    "difficulty": "easy",
    "tags": [
      "inference",
      "prediction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 40,
    "chapter": 2,
    "section": "2.2",
    "question": "In the loss landscape of 1D linear regression, what do the two axes represent?",
    "answer": "The two axes represent the two parameters φ₀ (intercept) and φ₁ (slope). The height at each point represents the loss value for those parameter values.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "loss-landscape",
      "visualization"
    ],
    "equation": null,
    "figure": "Figure 2.3"
  },
  {
    "id": 41,
    "chapter": 2,
    "section": "2.1",
    "question": "What happens if you minimize the loss function perfectly on the training set?",
    "answer": "The model fits the training data exactly, but this does not guarantee good performance on new test data. If the model is too flexible, it may overfit.",
    "page": 22,
    "difficulty": "medium",
    "tags": [
      "overfitting",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 42,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the geometric interpretation of the least squares loss function for linear regression?",
    "answer": "Each individual loss term (φ₀ + φ₁xᵢ - yᵢ)² represents the squared vertical distance between the predicted line and the data point. The total loss sums all these squared distances.",
    "page": 19,
    "difficulty": "medium",
    "tags": [
      "least-squares",
      "geometry"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 43,
    "chapter": 3,
    "section": "3.1",
    "question": "Write the equation for a shallow neural network with one input, three hidden units, and one output.",
    "answer": "f[x, φ] = φ₀ + φ₁·a[θ₁₀ + θ₁₁x] + φ₂·a[θ₂₀ + θ₂₁x] + φ₃·a[θ₃₀ + θ₃₁x], where a[·] is the ReLU activation function.",
    "page": 25,
    "difficulty": "medium",
    "tags": [
      "shallow-network",
      "ReLU"
    ],
    "equation": "f[x, \\phi] = \\phi_0 + \\phi_1 a[\\theta_{10} + \\theta_{11}x] + \\phi_2 a[\\theta_{20} + \\theta_{21}x] + \\phi_3 a[\\theta_{30} + \\theta_{31}x]",
    "figure": null
  },
  {
    "id": 44,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the ReLU (Rectified Linear Unit) activation function?",
    "answer": "ReLU(z) = max(0, z). It returns z if z > 0 and 0 otherwise. It clips negative values to zero.",
    "page": 26,
    "difficulty": "easy",
    "tags": [
      "ReLU",
      "activation-function"
    ],
    "equation": "a[z] = \\text{ReLU}[z] = \\max(0, z)",
    "figure": null
  },
  {
    "id": 45,
    "chapter": 3,
    "section": "3.1",
    "question": "How many parameters does a shallow neural network with 1 input, D hidden units, and 1 output have?",
    "answer": "3D + 1 parameters: D slopes θ and D intercepts θ for the hidden units (2D), plus D output weights φ and 1 output bias φ₀ (D+1). Total = 3D + 1.",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "parameters",
      "shallow-network"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 46,
    "chapter": 3,
    "section": "3.1",
    "question": "What type of function does a shallow neural network with ReLU activations compute?",
    "answer": "A continuous piecewise linear function. The function is made of connected linear segments, with \"joints\" where the slope changes.",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "piecewise-linear",
      "ReLU"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 47,
    "chapter": 3,
    "section": "3.1",
    "question": "In a shallow network with D hidden units and ReLU activation, how many linear regions can the function have?",
    "answer": "At most D+1 linear regions for a 1D input. Each hidden unit contributes one potential \"joint\" (breakpoint).",
    "page": 28,
    "difficulty": "medium",
    "tags": [
      "linear-regions",
      "capacity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 48,
    "chapter": 3,
    "section": "3.1",
    "question": "What determines the position of each \"joint\" in the piecewise linear function of a shallow network?",
    "answer": "The joint of the kth hidden unit occurs at x = -θₖ₀/θₖ₁. This is where the pre-activation θₖ₀ + θₖ₁x equals zero, and the ReLU switches between its two regimes.",
    "page": 27,
    "difficulty": "hard",
    "tags": [
      "joints",
      "ReLU",
      "parameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 49,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the role of the bias parameters θₖ₀ in the hidden layer?",
    "answer": "They shift the activation function horizontally, controlling where each ReLU unit \"turns on\" (where the joint occurs).",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "bias",
      "hidden-layer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 50,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the role of the slope parameters θₖ₁ in the hidden layer?",
    "answer": "They control the rate of change (slope) of the linear function before the ReLU clips it. Together with the output weights φₖ, they determine the slope of each linear segment.",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "weights",
      "hidden-layer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 51,
    "chapter": 3,
    "section": "3.2",
    "question": "What does the universal approximation theorem state?",
    "answer": "Any continuous function on a compact domain can be approximated to arbitrary precision by a shallow neural network with enough hidden units (using various activation functions including ReLU).",
    "page": 29,
    "difficulty": "hard",
    "tags": [
      "universal-approximation",
      "theory"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 52,
    "chapter": 3,
    "section": "3.2",
    "question": "Does the universal approximation theorem guarantee that we can always find the right parameters?",
    "answer": "No. It only states that a sufficiently large network can represent any function. It does not guarantee that we can find the optimal parameters through training, nor does it say how many hidden units are needed.",
    "page": 29,
    "difficulty": "hard",
    "tags": [
      "universal-approximation",
      "limitations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 53,
    "chapter": 3,
    "section": "3.2",
    "question": "If the universal approximation theorem holds for shallow networks, why do we need deep networks?",
    "answer": "While shallow networks can represent any function, they may need an exponentially large number of hidden units. Deep networks can represent the same functions much more efficiently with fewer total parameters.",
    "page": 29,
    "difficulty": "hard",
    "tags": [
      "universal-approximation",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 54,
    "chapter": 3,
    "section": "3.3",
    "question": "How does the shallow neural network equation generalize to multivariate inputs?",
    "answer": "For D-dimensional input x, each hidden unit computes a[θₖ₀ + θₖ₁ᵀx], where θₖ₁ is now a vector. This creates a hyperplane in input space rather than a point.",
    "page": 30,
    "difficulty": "medium",
    "tags": [
      "multivariate",
      "inputs"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 55,
    "chapter": 3,
    "section": "3.3",
    "question": "For a shallow network with Dᵢ inputs and D hidden units, how many parameters are in the input-to-hidden layer?",
    "answer": "D × (Dᵢ + 1) parameters: each of D hidden units has Dᵢ weights plus 1 bias.",
    "page": 31,
    "difficulty": "medium",
    "tags": [
      "parameters",
      "multivariate"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 56,
    "chapter": 3,
    "section": "3.3",
    "question": "How does a shallow network handle multiple outputs?",
    "answer": "Each output is a separate linear combination of the hidden unit activations. If there are Dₒ outputs, the output layer has Dₒ × (D + 1) parameters.",
    "page": 31,
    "difficulty": "medium",
    "tags": [
      "multiple-outputs",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 57,
    "chapter": 3,
    "section": "3.3",
    "question": "For a shallow network with 10 inputs, 50 hidden units, and 3 outputs, how many parameters are there in total?",
    "answer": "Input→hidden: 50×(10+1) = 550. Hidden→output: 3×(50+1) = 153. Total = 703 parameters.",
    "page": 32,
    "difficulty": "hard",
    "tags": [
      "parameters",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 58,
    "chapter": 3,
    "section": "3.4",
    "question": "Write the general matrix form of a shallow neural network.",
    "answer": "y = β + Ω·a[θ₀ + Θ₁x], where θ₀ is the bias vector, Θ₁ is the weight matrix from input to hidden, a[·] applies ReLU elementwise, Ω is the output weight matrix, and β is the output bias.",
    "page": 33,
    "difficulty": "hard",
    "tags": [
      "matrix-notation",
      "shallow-network"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 59,
    "chapter": 3,
    "section": "3.5",
    "question": "What is meant by the \"width\" of a neural network?",
    "answer": "The width refers to the number of hidden units in a layer. A wider network has more hidden units per layer.",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "width",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 60,
    "chapter": 3,
    "section": "3.5",
    "question": "What is the \"hidden layer\" in a neural network?",
    "answer": "The hidden layer consists of the intermediate units between the input and output. Their values are neither directly observed as inputs nor directly specified as outputs.",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "hidden-layer",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 61,
    "chapter": 3,
    "section": "3.5",
    "question": "What are \"weights\" and \"biases\" in a neural network?",
    "answer": "Weights are parameters that multiply inputs/activations (the slope terms). Biases are parameters that are added (the intercept terms). Together they form the learnable parameters.",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "weights",
      "biases",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 62,
    "chapter": 3,
    "section": "3.5",
    "question": "What is meant by \"activation\" in a neural network?",
    "answer": "Activation refers to the output value of a hidden unit after applying the activation function. The activation function introduces nonlinearity into the network.",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "activation",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 63,
    "chapter": 3,
    "section": "3.5",
    "question": "Why are activation functions necessary in neural networks?",
    "answer": "Without activation functions, composing multiple linear layers would just produce another linear function. Activation functions introduce nonlinearity, allowing the network to learn complex, nonlinear functions.",
    "page": 35,
    "difficulty": "medium",
    "tags": [
      "activation-function",
      "nonlinearity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 64,
    "chapter": 3,
    "section": "3.1",
    "question": "What would happen if we used a linear activation function (identity) instead of ReLU?",
    "answer": "The network would be equivalent to a single linear model regardless of the number of hidden units, since a linear combination of linear functions is still linear.",
    "page": 35,
    "difficulty": "medium",
    "tags": [
      "activation-function",
      "linearity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 65,
    "chapter": 4,
    "section": "4.1",
    "question": "How is a deep neural network constructed from shallow networks?",
    "answer": "By composing (chaining) multiple shallow network-like transformations. The output of one layer becomes the input to the next layer.",
    "page": 41,
    "difficulty": "easy",
    "tags": [
      "deep-network",
      "composition"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 66,
    "chapter": 4,
    "section": "4.1",
    "question": "What is the key insight behind composing two shallow networks?",
    "answer": "The second network uses the output of the first as its input, creating more complex nonlinear functions than either network could represent alone.",
    "page": 42,
    "difficulty": "medium",
    "tags": [
      "composition",
      "nonlinearity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 67,
    "chapter": 4,
    "section": "4.2",
    "question": "Write the equation for a deep network with K hidden layers.",
    "answer": "h₁ = a[β₀ + Ω₀x], hₖ = a[βₖ₋₁ + Ωₖ₋₁hₖ₋₁] for k=2,...,K, and y = βₖ + Ωₖhₖ. Each hidden layer applies a linear transformation followed by a ReLU activation.",
    "page": 45,
    "difficulty": "hard",
    "tags": [
      "deep-network",
      "equations"
    ],
    "equation": "h_k = a[\\beta_{k-1} + \\Omega_{k-1} h_{k-1}]",
    "figure": null
  },
  {
    "id": 68,
    "chapter": 4,
    "section": "4.2",
    "question": "What is the difference between pre-activations and activations in a deep network?",
    "answer": "Pre-activations fₖ = βₖ + Ωₖhₖ are the values before the activation function. Activations hₖ₊₁ = a[fₖ] are the values after applying the activation function (e.g., ReLU).",
    "page": 46,
    "difficulty": "medium",
    "tags": [
      "pre-activation",
      "activation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 69,
    "chapter": 4,
    "section": "4.3",
    "question": "In a deep network, what is the depth and what is the width?",
    "answer": "Depth is the number of hidden layers K. Width refers to the number of hidden units in each layer Dₖ. A deep network has K ≥ 2 hidden layers.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "depth",
      "width",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 70,
    "chapter": 4,
    "section": "4.3",
    "question": "For a deep network with input dim Dᵢ, K hidden layers each of width D, and output dim Dₒ, how many parameters are there?",
    "answer": "First layer: D(Dᵢ+1). Each of K-1 subsequent hidden layers: D(D+1). Output layer: Dₒ(D+1). Total: D(Dᵢ+1) + (K-1)D(D+1) + Dₒ(D+1).",
    "page": 48,
    "difficulty": "hard",
    "tags": [
      "parameters",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 71,
    "chapter": 4,
    "section": "4.4",
    "question": "Why is matrix notation useful for deep neural networks?",
    "answer": "Matrix notation allows us to express the computations of an entire layer compactly, enables efficient parallel computation on GPUs, and simplifies the derivation of the backpropagation algorithm.",
    "page": 48,
    "difficulty": "medium",
    "tags": [
      "matrix-notation",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 72,
    "chapter": 4,
    "section": "4.5",
    "question": "How does the number of linear regions grow with depth in a deep network vs. a shallow one?",
    "answer": "In a shallow network with D hidden units, there are at most D+1 regions. In a deep network, the number of regions can grow exponentially with depth, up to O(D^K) for K layers of width D.",
    "page": 49,
    "difficulty": "hard",
    "tags": [
      "linear-regions",
      "depth",
      "capacity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 73,
    "chapter": 4,
    "section": "4.5",
    "question": "Why is depth more parameter-efficient than width for creating complex functions?",
    "answer": "A deep network with K layers of D units each can create up to O(D^K) linear regions, while a shallow network needs O(D^K) hidden units (and thus far more parameters) to match the same number of regions.",
    "page": 50,
    "difficulty": "hard",
    "tags": [
      "efficiency",
      "depth",
      "width"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 74,
    "chapter": 4,
    "section": "4.5",
    "question": "How many linear regions can a deep network with 10 layers of 10 units each potentially create?",
    "answer": "Up to approximately 10¹⁰ = 10 billion linear regions. In contrast, a shallow network would need 10¹⁰ - 1 hidden units (10 billion parameters) for the same expressive power.",
    "page": 50,
    "difficulty": "hard",
    "tags": [
      "linear-regions",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 75,
    "chapter": 4,
    "section": "4.5",
    "question": "What does the depth of a network correspond to in terms of function composition?",
    "answer": "Each layer applies a function that bends/folds the input space. Multiple layers allow the network to create increasingly complex foldings, resulting in a highly nonlinear overall function.",
    "page": 51,
    "difficulty": "medium",
    "tags": [
      "depth",
      "function-composition"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 76,
    "chapter": 4,
    "section": "4.3",
    "question": "What happens at each hidden layer of a deep neural network?",
    "answer": "Each hidden layer: (1) applies a linear transformation (multiply by weight matrix and add bias), then (2) applies ReLU activation elementwise. This creates a new representation of the data.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "hidden-layer",
      "computation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 77,
    "chapter": 4,
    "section": "4.3",
    "question": "What is the role of the final layer in a deep network used for regression?",
    "answer": "The final layer is typically a linear layer (no activation function) that maps the last hidden representation to the output dimension. For regression, this directly produces the prediction.",
    "page": 47,
    "difficulty": "medium",
    "tags": [
      "output-layer",
      "regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 78,
    "chapter": 5,
    "section": "5.1",
    "question": "What is the maximum likelihood principle for constructing loss functions?",
    "answer": "We choose model parameters φ that maximize the probability (likelihood) of the observed training data under the model. This is equivalent to minimizing the negative log-likelihood.",
    "page": 56,
    "difficulty": "medium",
    "tags": [
      "maximum-likelihood",
      "loss-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 79,
    "chapter": 5,
    "section": "5.1",
    "question": "Why do we minimize negative log-likelihood instead of maximizing likelihood directly?",
    "answer": "(1) Products become sums under the log, making computation easier. (2) Small probabilities can cause numerical underflow, which logs help avoid. (3) Minimization is the convention for loss functions.",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "negative-log-likelihood",
      "numerical-stability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 80,
    "chapter": 5,
    "section": "5.1",
    "question": "Write the negative log-likelihood loss for I independent training examples.",
    "answer": "L[φ] = -Σᵢ log[Pr(yᵢ | xᵢ, φ)]. The negative log of the product of likelihoods becomes a sum of negative log-likelihoods.",
    "page": 58,
    "difficulty": "medium",
    "tags": [
      "negative-log-likelihood"
    ],
    "equation": "L[\\phi] = -\\sum_{i=1}^{I} \\log[\\Pr(y_i | x_i, \\phi)]",
    "figure": null
  },
  {
    "id": 81,
    "chapter": 5,
    "section": "5.2",
    "question": "What is the recipe for constructing a loss function?",
    "answer": "(1) Choose a probability distribution over the output domain. (2) Use the model to predict the parameters of this distribution. (3) Train by finding parameters that minimize the negative log-likelihood of the observed data.",
    "page": 60,
    "difficulty": "medium",
    "tags": [
      "loss-construction",
      "recipe"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 82,
    "chapter": 5,
    "section": "5.3",
    "question": "For univariate regression, what distribution is typically chosen over the output?",
    "answer": "The normal (Gaussian) distribution, Pr(y|μ,σ²) = Norm_y[μ, σ²], where the model predicts the mean μ.",
    "page": 61,
    "difficulty": "medium",
    "tags": [
      "normal-distribution",
      "regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 83,
    "chapter": 5,
    "section": "5.3",
    "question": "Show that the least squares loss follows from assuming normally distributed outputs.",
    "answer": "If Pr(y|x) = Norm[f[x,φ], σ²], the negative log-likelihood is: -Σᵢ log Norm[f[xᵢ,φ], σ²] = const + (1/2σ²)Σᵢ(f[xᵢ,φ]-yᵢ)². Minimizing this is equivalent to minimizing the sum of squared errors.",
    "page": 62,
    "difficulty": "hard",
    "tags": [
      "least-squares",
      "normal-distribution",
      "derivation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 84,
    "chapter": 5,
    "section": "5.3",
    "question": "What is a heteroscedastic regression model?",
    "answer": "A model where the variance σ² of the output depends on the input x. The network predicts both the mean μ(x) and variance σ²(x), allowing uncertainty to vary across the input space.",
    "page": 63,
    "difficulty": "hard",
    "tags": [
      "heteroscedastic",
      "variance"
    ],
    "equation": null,
    "figure": "Figure 5.5"
  },
  {
    "id": 85,
    "chapter": 5,
    "section": "5.4",
    "question": "What distribution is used for binary classification, and what are its parameters?",
    "answer": "The Bernoulli distribution: Pr(y|λ) = λʸ(1-λ)¹⁻ʸ, where y ∈ {0,1} and λ ∈ [0,1] is the probability that y = 1.",
    "page": 64,
    "difficulty": "medium",
    "tags": [
      "Bernoulli",
      "binary-classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 86,
    "chapter": 5,
    "section": "5.4",
    "question": "What is the logistic sigmoid function and why is it needed for binary classification?",
    "answer": "sig[z] = 1/(1+exp[-z]). It maps real numbers to [0,1], ensuring the predicted Bernoulli parameter λ is a valid probability.",
    "page": 66,
    "difficulty": "medium",
    "tags": [
      "sigmoid",
      "binary-classification"
    ],
    "equation": "\\text{sig}[z] = \\frac{1}{1 + \\exp[-z]}",
    "figure": null
  },
  {
    "id": 87,
    "chapter": 5,
    "section": "5.4",
    "question": "What is the binary cross-entropy loss?",
    "answer": "L[φ] = -Σᵢ [(1-yᵢ)log(1-sig[f[xᵢ,φ]]) + yᵢ·log(sig[f[xᵢ,φ]])]. It measures how well the predicted probabilities match the true binary labels.",
    "page": 66,
    "difficulty": "hard",
    "tags": [
      "binary-cross-entropy",
      "loss-function"
    ],
    "equation": "L = -\\sum_{i}[(1-y_i)\\log(1-\\sigma_i) + y_i\\log(\\sigma_i)]",
    "figure": null
  },
  {
    "id": 88,
    "chapter": 5,
    "section": "5.4",
    "question": "What are the properties of the logistic sigmoid? What is sig(0)? What happens as z→+∞ and z→-∞?",
    "answer": "sig(0) = 0.5. As z→+∞, sig(z)→1. As z→-∞, sig(z)→0. The function is S-shaped and monotonically increasing.",
    "page": 66,
    "difficulty": "easy",
    "tags": [
      "sigmoid",
      "properties"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 89,
    "chapter": 5,
    "section": "5.5",
    "question": "What distribution is used for multiclass classification?",
    "answer": "The categorical distribution: Pr(y=k) = λₖ, where λₖ ∈ [0,1] and Σₖλₖ = 1. Each λₖ is the probability of class k.",
    "page": 67,
    "difficulty": "medium",
    "tags": [
      "categorical",
      "multiclass"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 90,
    "chapter": 5,
    "section": "5.5",
    "question": "Write the softmax function and explain its purpose.",
    "answer": "softmax_k[z] = exp(zₖ)/Σⱼexp(zⱼ). It maps K arbitrary real numbers to K non-negative values that sum to one, producing valid probabilities for each class.",
    "page": 68,
    "difficulty": "medium",
    "tags": [
      "softmax",
      "multiclass"
    ],
    "equation": "\\text{softmax}_k[z] = \\frac{\\exp[z_k]}{\\sum_{k\\prime=1}^{K} \\exp[z_{k\\prime}]}",
    "figure": null
  },
  {
    "id": 91,
    "chapter": 5,
    "section": "5.5",
    "question": "What is the multiclass cross-entropy loss?",
    "answer": "L[φ] = -Σᵢ log[softmax_{yᵢ}(f[xᵢ,φ])]. For each example, it takes the negative log of the predicted probability for the true class.",
    "page": 69,
    "difficulty": "hard",
    "tags": [
      "cross-entropy",
      "multiclass"
    ],
    "equation": "L[\\phi] = -\\sum_{i=1}^{I} \\log[\\text{softmax}_{y_i}[f[x_i, \\phi]]]",
    "figure": null
  },
  {
    "id": 92,
    "chapter": 5,
    "section": "5.5",
    "question": "For a multiclass problem with K=10 classes, how many outputs does the network need?",
    "answer": "10 outputs, one for each class. These are passed through the softmax function to produce 10 class probabilities.",
    "page": 68,
    "difficulty": "easy",
    "tags": [
      "multiclass",
      "outputs"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 93,
    "chapter": 5,
    "section": "5.5",
    "question": "How is inference performed in multiclass classification?",
    "answer": "We select the class with the highest probability: ŷ = argmax_k[Pr(y=k | f[x,φ̂])], which corresponds to the class with the largest pre-softmax network output.",
    "page": 69,
    "difficulty": "medium",
    "tags": [
      "inference",
      "multiclass"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 94,
    "chapter": 5,
    "section": "5.6",
    "question": "When making multiple predictions, what independence assumption is typically made?",
    "answer": "The predictions for different outputs are assumed to be independent: Pr(y|f[x,φ]) = Πd Pr(yd|fd[x,φ]). This means each output is modeled with its own distribution.",
    "page": 69,
    "difficulty": "medium",
    "tags": [
      "independence",
      "multiple-outputs"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 95,
    "chapter": 5,
    "section": "5.6",
    "question": "How does the loss function change with multiple independent outputs?",
    "answer": "The negative log of the product becomes a sum: L = -Σᵢ Σd log[Pr(yᵢd|fd[xᵢ,φ])]. The losses for different outputs add together.",
    "page": 70,
    "difficulty": "medium",
    "tags": [
      "multiple-outputs",
      "loss-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 96,
    "chapter": 5,
    "section": "5.7",
    "question": "What is the cross-entropy between two distributions q and p?",
    "answer": "The cross-entropy H(q,p) = -∫q(z)log[p(z)]dz. It measures the average number of bits needed to encode samples from q using distribution p.",
    "page": 71,
    "difficulty": "hard",
    "tags": [
      "cross-entropy",
      "information-theory"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 97,
    "chapter": 5,
    "section": "5.7",
    "question": "Show that minimizing cross-entropy is equivalent to minimizing negative log-likelihood.",
    "answer": "The KL divergence D_KL(q||p) = ∫q log(q/p)dz. Minimizing this w.r.t. model params θ removes the q·log(q) term (constant), leaving -∫q·log(p)dz, which equals the negative log-likelihood when q is the empirical data distribution.",
    "page": 71,
    "difficulty": "hard",
    "tags": [
      "cross-entropy",
      "KL-divergence",
      "equivalence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 98,
    "chapter": 5,
    "section": "5.7",
    "question": "What is the KL divergence between two distributions?",
    "answer": "D_KL(q||p) = ∫q(z)log[q(z)/p(z)]dz. It measures the \"distance\" from distribution p to q. It is non-negative and equals zero only when q = p. It is not symmetric.",
    "page": 71,
    "difficulty": "hard",
    "tags": [
      "KL-divergence",
      "probability"
    ],
    "equation": "D_{KL}(q \\| p) = \\int q(z) \\log \\frac{q(z)}{p(z)} dz",
    "figure": null
  },
  {
    "id": 99,
    "chapter": 5,
    "section": "5.3",
    "question": "In a regression model where we predict both mean and variance, what ensures the predicted variance is positive?",
    "answer": "We can predict log(σ²) instead of σ² directly, and then exponentiate. Since exp maps to positive reals, this guarantees positivity.",
    "page": 63,
    "difficulty": "hard",
    "tags": [
      "heteroscedastic",
      "variance",
      "parameterization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 100,
    "chapter": 5,
    "section": "5.5",
    "question": "What happens to the softmax outputs as the pre-softmax values become very large in magnitude?",
    "answer": "The softmax output approaches a one-hot vector: the class with the largest pre-softmax value gets probability close to 1, and all others get probability close to 0.",
    "page": 68,
    "difficulty": "medium",
    "tags": [
      "softmax",
      "properties"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 101,
    "chapter": 1,
    "section": "1.1",
    "question": "What is the difference between a parametric model and a non-parametric model?",
    "answer": "A parametric model has a fixed number of parameters regardless of training data size (e.g., neural networks). A non-parametric model can grow in complexity with more data (e.g., k-nearest neighbors).",
    "page": 3,
    "difficulty": "medium",
    "tags": [
      "model-types"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 102,
    "chapter": 1,
    "section": "1.2",
    "question": "What is density estimation in unsupervised learning?",
    "answer": "Density estimation is the task of learning the probability distribution Pr(x) of the data. This allows us to evaluate how likely new data points are under the learned distribution.",
    "page": 7,
    "difficulty": "medium",
    "tags": [
      "density-estimation",
      "unsupervised"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 103,
    "chapter": 1,
    "section": "1.1",
    "question": "Name two tasks beyond classification and regression that supervised learning can address.",
    "answer": "Structured prediction (e.g., predicting segmentation masks), sequence-to-sequence tasks (e.g., machine translation), ranking, and detection tasks.",
    "page": 4,
    "difficulty": "medium",
    "tags": [
      "supervised-learning",
      "tasks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 104,
    "chapter": 1,
    "section": "1.2",
    "question": "How do generative models differ from discriminative models?",
    "answer": "Generative models learn the data distribution Pr(x) or joint Pr(x,y) and can generate new samples. Discriminative models learn the conditional Pr(y|x) directly and can only make predictions, not generate data.",
    "page": 7,
    "difficulty": "medium",
    "tags": [
      "generative",
      "discriminative"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 105,
    "chapter": 2,
    "section": "2.2",
    "question": "What does the loss landscape look like for 1D linear regression?",
    "answer": "It is a 2D paraboloid (bowl shape) over the parameters φ₀ and φ₁. The surface is convex with a single minimum at the bottom of the bowl.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "loss-landscape",
      "linear-regression"
    ],
    "equation": null,
    "figure": "Figure 2.3"
  },
  {
    "id": 106,
    "chapter": 2,
    "section": "2.1",
    "question": "Why do we need a separate test set that is not used during training?",
    "answer": "The training set is used to fit the model. A separate test set gives an unbiased estimate of how well the model generalizes to new, unseen data.",
    "page": 22,
    "difficulty": "easy",
    "tags": [
      "test-set",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 107,
    "chapter": 2,
    "section": "2.2",
    "question": "If we add a quadratic term to get y = φ₀ + φ₁x + φ₂x², is this still a linear model?",
    "answer": "Yes, this is still linear in the parameters φ, even though it is nonlinear in x. It can be solved with the same least squares approach by treating x² as a second input feature.",
    "page": 21,
    "difficulty": "hard",
    "tags": [
      "linear-model",
      "polynomial"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 108,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the computational graph of a shallow neural network?",
    "answer": "Input x → linear transformations in parallel (θₖ₀ + θₖ₁x) → ReLU activations → linear combination with output weights (φ₀ + Σ φₖhₖ) → output y.",
    "page": 26,
    "difficulty": "medium",
    "tags": [
      "computational-graph",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 109,
    "chapter": 3,
    "section": "3.1",
    "question": "Can a shallow neural network with ReLU activations represent a quadratic function exactly?",
    "answer": "No. ReLU networks produce piecewise linear functions. They can approximate a quadratic function arbitrarily well with enough hidden units, but never represent it exactly.",
    "page": 28,
    "difficulty": "medium",
    "tags": [
      "piecewise-linear",
      "approximation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 110,
    "chapter": 3,
    "section": "3.2",
    "question": "Does the universal approximation theorem apply to deep networks as well as shallow ones?",
    "answer": "Yes. If a shallow network can approximate any function, then a deep network (which is strictly more expressive) can too. Deep networks may need fewer parameters for the same approximation quality.",
    "page": 29,
    "difficulty": "medium",
    "tags": [
      "universal-approximation",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 111,
    "chapter": 3,
    "section": "3.3",
    "question": "In a shallow network with multivariate input, what geometric shape does each hidden unit define?",
    "answer": "Each hidden unit defines a hyperplane in the input space (the boundary where the ReLU switches between active and inactive). The activation on one side is zero and linear on the other.",
    "page": 30,
    "difficulty": "hard",
    "tags": [
      "hyperplane",
      "geometry"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 112,
    "chapter": 3,
    "section": "3.1",
    "question": "If all weights in a shallow network are set to zero, what function does it compute?",
    "answer": "A constant function: f(x) = φ₀ for all x. The hidden units contribute nothing because their weights are zero.",
    "page": 26,
    "difficulty": "easy",
    "tags": [
      "initialization",
      "zero-weights"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 113,
    "chapter": 3,
    "section": "3.4",
    "question": "What is the difference between fully connected and convolutional layers?",
    "answer": "Fully connected layers connect every input to every hidden unit with separate weights. Convolutional layers use shared, local weight patterns (kernels) that slide across the input.",
    "page": 33,
    "difficulty": "medium",
    "tags": [
      "fully-connected",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 114,
    "chapter": 4,
    "section": "4.1",
    "question": "What is the benefit of composing two shallow networks?",
    "answer": "Composing two networks allows one to fold the input space in ways that a single shallow network cannot, creating more complex decision boundaries with fewer parameters.",
    "page": 42,
    "difficulty": "medium",
    "tags": [
      "composition",
      "expressiveness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 115,
    "chapter": 4,
    "section": "4.5",
    "question": "Why is it harder to train deeper networks compared to shallower ones?",
    "answer": "Deep networks can suffer from vanishing/exploding gradients during backpropagation, making training unstable. They also have more complex, non-convex loss landscapes.",
    "page": 51,
    "difficulty": "medium",
    "tags": [
      "training-difficulty",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 116,
    "chapter": 4,
    "section": "4.3",
    "question": "What is the difference between the \"depth\" and the \"number of layers\" of a network?",
    "answer": "Depth usually refers to the number of hidden layers. The total number of layers includes the input and output layers. A network with K hidden layers has K+2 total layers but depth K.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "depth",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 117,
    "chapter": 4,
    "section": "4.5",
    "question": "A deep network with 5 layers of 20 units each has 20⁵ = 3.2M potential regions. A shallow network needs how many hidden units for similar expressiveness?",
    "answer": "Approximately 3.2 million hidden units in a single hidden layer, requiring vastly more parameters.",
    "page": 50,
    "difficulty": "hard",
    "tags": [
      "comparison",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 118,
    "chapter": 5,
    "section": "5.1",
    "question": "What does the likelihood function Pr(y|x,φ) represent?",
    "answer": "The probability of observing output y given input x and model parameters φ. For the full training set, the likelihood is the product of individual likelihoods (assuming independence).",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "likelihood",
      "probability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 119,
    "chapter": 5,
    "section": "5.3",
    "question": "For regression with a normal distribution model, what is the effect of larger noise variance σ²?",
    "answer": "Larger σ² means the model is less confident about predictions. In the loss function, a larger σ² reduces the weight of the squared error terms, leading to a less tight fit to the data.",
    "page": 62,
    "difficulty": "hard",
    "tags": [
      "variance",
      "regression",
      "noise"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 120,
    "chapter": 5,
    "section": "5.4",
    "question": "Why is the logistic sigmoid used rather than just clipping values to [0,1]?",
    "answer": "The logistic sigmoid is smooth and differentiable everywhere, which is essential for gradient-based optimization. Clipping has zero gradient outside [0,1], preventing learning.",
    "page": 66,
    "difficulty": "medium",
    "tags": [
      "sigmoid",
      "differentiability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 121,
    "chapter": 1,
    "section": "1.1",
    "question": "What is a feature in machine learning?",
    "answer": "A feature is an individual measurable property of the data used as input to the model. Features are the dimensions/components of the input vector x.",
    "page": 2,
    "difficulty": "easy",
    "tags": [
      "features",
      "input"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 122,
    "chapter": 1,
    "section": "1.1",
    "question": "What is the difference between structured and unstructured data?",
    "answer": "Structured data is organized in tables with defined columns (e.g., spreadsheets). Unstructured data includes images, text, and audio that do not fit neatly into tables.",
    "page": 2,
    "difficulty": "easy",
    "tags": [
      "data-types"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 123,
    "chapter": 1,
    "section": "1.2",
    "question": "What is clustering, and is it supervised or unsupervised?",
    "answer": "Clustering groups similar data points together without labels. It is an unsupervised learning task since no output labels are provided.",
    "page": 7,
    "difficulty": "easy",
    "tags": [
      "clustering",
      "unsupervised"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 124,
    "chapter": 1,
    "section": "1.2",
    "question": "What is dimensionality reduction?",
    "answer": "Dimensionality reduction maps high-dimensional data to a lower-dimensional representation while preserving important structure. Examples include PCA and autoencoders.",
    "page": 8,
    "difficulty": "medium",
    "tags": [
      "dimensionality-reduction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 125,
    "chapter": 1,
    "section": "1.3",
    "question": "What is a reward signal in reinforcement learning?",
    "answer": "A reward is a scalar feedback signal from the environment that tells the agent how good or bad its action was. The agent aims to maximize cumulative reward over time.",
    "page": 11,
    "difficulty": "easy",
    "tags": [
      "reward",
      "reinforcement-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 126,
    "chapter": 1,
    "section": "1.3",
    "question": "What is a policy in reinforcement learning?",
    "answer": "A policy π maps states to actions (or distributions over actions). It defines the agent's behavior: what action to take in each state.",
    "page": 11,
    "difficulty": "medium",
    "tags": [
      "policy",
      "reinforcement-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 127,
    "chapter": 1,
    "section": "1.4",
    "question": "What are deepfakes and why are they an ethical concern?",
    "answer": "Deepfakes are AI-generated realistic fake media (images, video, audio). They pose risks of misinformation, fraud, non-consensual content, and erosion of trust in media.",
    "page": 13,
    "difficulty": "easy",
    "tags": [
      "deepfakes",
      "ethics"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 128,
    "chapter": 1,
    "section": "1.4",
    "question": "What is the problem of fairness in machine learning?",
    "answer": "A model may discriminate against certain demographic groups due to biased training data, leading to unequal outcomes. Ensuring fairness requires careful data collection and model evaluation across groups.",
    "page": 13,
    "difficulty": "medium",
    "tags": [
      "fairness",
      "ethics",
      "bias"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 129,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the residual in linear regression?",
    "answer": "The residual for training example i is the difference between the actual output and the predicted output: rᵢ = yᵢ - f[xᵢ, φ]. The loss function penalizes large residuals.",
    "page": 19,
    "difficulty": "easy",
    "tags": [
      "residual",
      "linear-regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 130,
    "chapter": 2,
    "section": "2.2",
    "question": "In the loss landscape for linear regression, what do contour lines represent?",
    "answer": "Contour lines connect parameter values (φ₀, φ₁) that produce the same loss. The minimum is at the center of the elliptical contours.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "contour-lines",
      "loss-landscape"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 131,
    "chapter": 2,
    "section": "2.1",
    "question": "What is the difference between a model and a model instance?",
    "answer": "A model is a family of functions parameterized by φ (e.g., all linear functions). A model instance is a specific function with particular parameter values.",
    "page": 17,
    "difficulty": "medium",
    "tags": [
      "model",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 132,
    "chapter": 2,
    "section": "2.2",
    "question": "If training data has outliers, how does least squares loss respond?",
    "answer": "Least squares is sensitive to outliers because squaring amplifies large errors. A single outlier can significantly shift the fitted line. Robust alternatives include using absolute errors or Huber loss.",
    "page": 19,
    "difficulty": "medium",
    "tags": [
      "outliers",
      "robustness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 133,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the degree of freedom of a 1D linear regression model?",
    "answer": "Two degrees of freedom, corresponding to the two parameters φ₀ (intercept) and φ₁ (slope).",
    "page": 18,
    "difficulty": "easy",
    "tags": [
      "degrees-of-freedom"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 134,
    "chapter": 3,
    "section": "3.1",
    "question": "Describe what happens when a single ReLU hidden unit is active vs. inactive.",
    "answer": "When the pre-activation is positive (active), the unit passes the linear combination through. When negative (inactive, or \"dead\"), the unit outputs zero, effectively disconnecting that path.",
    "page": 26,
    "difficulty": "medium",
    "tags": [
      "ReLU",
      "activation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 135,
    "chapter": 3,
    "section": "3.1",
    "question": "In a shallow network, what happens if we increase the number of hidden units from 3 to 100?",
    "answer": "The function can have up to 101 linear regions instead of 4, allowing it to approximate much more complex functions. However, more parameters also risk overfitting.",
    "page": 28,
    "difficulty": "medium",
    "tags": [
      "capacity",
      "hidden-units"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 136,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the difference between the input layer, hidden layer, and output layer?",
    "answer": "Input layer: receives raw data. Hidden layer: intermediate computations with nonlinear activations. Output layer: produces the final prediction (often without activation for regression).",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "layers",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 137,
    "chapter": 3,
    "section": "3.1",
    "question": "Why is it called a \"shallow\" neural network?",
    "answer": "Because it has only one hidden layer between input and output, in contrast to \"deep\" networks which have multiple hidden layers.",
    "page": 25,
    "difficulty": "easy",
    "tags": [
      "shallow",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 138,
    "chapter": 3,
    "section": "3.3",
    "question": "For a shallow network with 5 inputs and 20 hidden units, how many weights are in the first layer (excluding biases)?",
    "answer": "5 × 20 = 100 weights. Each of the 20 hidden units connects to all 5 inputs.",
    "page": 31,
    "difficulty": "easy",
    "tags": [
      "parameters",
      "weights"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 139,
    "chapter": 4,
    "section": "4.1",
    "question": "If we compose network A (1 input, 3 hidden units, 1 output) with network B (1 input, 3 hidden units, 1 output), how many linear regions can the result have?",
    "answer": "Composing them can create up to (3+1)² = 16 linear regions, compared to at most 4 for either network alone.",
    "page": 43,
    "difficulty": "hard",
    "tags": [
      "composition",
      "linear-regions"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 140,
    "chapter": 4,
    "section": "4.3",
    "question": "What is a \"layer\" in the context of deep neural networks?",
    "answer": "A layer typically refers to one linear transformation (weight matrix and bias) followed by an activation function. The term can also refer to just the set of hidden units at one depth level.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "layer",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 141,
    "chapter": 4,
    "section": "4.3",
    "question": "Does adding more layers always improve model performance?",
    "answer": "No. Adding layers increases model capacity but also makes training harder (vanishing/exploding gradients), increases overfitting risk, and requires more computation. There is an optimal depth for each problem.",
    "page": 51,
    "difficulty": "medium",
    "tags": [
      "depth",
      "trade-offs"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 142,
    "chapter": 4,
    "section": "4.5",
    "question": "What is the key advantage of depth over width in neural networks?",
    "answer": "Depth provides exponential growth in the number of representable linear regions per parameter, while width provides only linear growth. Deep networks are exponentially more parameter-efficient.",
    "page": 50,
    "difficulty": "hard",
    "tags": [
      "depth",
      "width",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 143,
    "chapter": 5,
    "section": "5.1",
    "question": "What is the relationship between maximum likelihood and maximum a posteriori (MAP) estimation?",
    "answer": "MAP estimation adds a prior distribution over parameters: φ̂ = argmax[P(φ)·Π P(yᵢ|xᵢ,φ)]. When the prior is uniform, MAP reduces to maximum likelihood.",
    "page": 59,
    "difficulty": "hard",
    "tags": [
      "MAP",
      "maximum-likelihood",
      "Bayesian"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 144,
    "chapter": 5,
    "section": "5.3",
    "question": "What distribution parameters does the network predict for homoscedastic regression?",
    "answer": "Only the mean μ = f[x, φ]. The variance σ² is treated as a fixed hyperparameter (same for all inputs).",
    "page": 62,
    "difficulty": "medium",
    "tags": [
      "homoscedastic",
      "regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 145,
    "chapter": 5,
    "section": "5.4",
    "question": "In binary classification, what happens to the loss if the model predicts probability 1 for a sample with true label 0?",
    "answer": "The loss becomes -log(1-1) = -log(0) = ∞. The loss heavily penalizes confident wrong predictions, which is a desirable property.",
    "page": 66,
    "difficulty": "medium",
    "tags": [
      "binary-cross-entropy",
      "properties"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 146,
    "chapter": 5,
    "section": "5.5",
    "question": "What is the relationship between softmax and the categorical distribution?",
    "answer": "The softmax function transforms network outputs into valid parameters for the categorical distribution: non-negative values that sum to one, representing class probabilities.",
    "page": 68,
    "difficulty": "medium",
    "tags": [
      "softmax",
      "categorical"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 147,
    "chapter": 5,
    "section": "5.5",
    "question": "What loss function would you use for predicting counts (e.g., number of cars in an image)?",
    "answer": "The Poisson distribution loss, since counts are non-negative integers. The network would predict the rate parameter λ > 0 (using exp to ensure positivity).",
    "page": 76,
    "difficulty": "hard",
    "tags": [
      "Poisson",
      "loss-function"
    ],
    "equation": null,
    "figure": "Figure 5.15"
  },
  {
    "id": 148,
    "chapter": 5,
    "section": "5.3",
    "question": "What is the homoscedastic assumption in regression?",
    "answer": "The assumption that the noise variance σ² is constant across all inputs x. This means the model is equally uncertain everywhere in the input space.",
    "page": 62,
    "difficulty": "medium",
    "tags": [
      "homoscedastic",
      "assumption"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 149,
    "chapter": 1,
    "section": "1.1",
    "question": "What does \"deep\" in \"deep learning\" refer to?",
    "answer": "It refers to the depth (number of layers) of the neural network. Deep learning uses neural networks with many hidden layers to learn hierarchical representations of data.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "deep-learning",
      "definition"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 150,
    "chapter": 1,
    "section": "1.1",
    "question": "Who are the researchers credited with the early development of deep learning?",
    "answer": "Yoshua Bengio, Geoffrey Hinton, and Yann LeCun are considered the pioneers who persevered through years of skepticism to develop the foundations of modern deep learning.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "history",
      "pioneers"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 151,
    "chapter": 1,
    "section": "1.5",
    "question": "What mathematical topics from the appendices support the main text?",
    "answer": "Appendix A: Notation. Appendix B: Functions, vectors, matrices, tensors, and matrix calculus. Appendix C: Probability distributions, expectation, variance, and KL divergence.",
    "page": 15,
    "difficulty": "easy",
    "tags": [
      "prerequisites",
      "appendices"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 152,
    "chapter": 1,
    "section": "1.2",
    "question": "What is the difference between unconditional and conditional generation?",
    "answer": "Unconditional generation samples from Pr(x) to create new examples. Conditional generation samples from Pr(x|c), creating examples that satisfy a condition c (e.g., text description).",
    "page": 10,
    "difficulty": "medium",
    "tags": [
      "generation",
      "conditional"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 153,
    "chapter": 2,
    "section": "2.1",
    "question": "What is meant by \"fitting\" a model?",
    "answer": "Fitting (or training) means finding the parameter values φ that minimize the loss function on the training data. The resulting parameters define the specific function the model computes.",
    "page": 17,
    "difficulty": "easy",
    "tags": [
      "fitting",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 154,
    "chapter": 2,
    "section": "2.2",
    "question": "If we have exactly 2 data points for 1D linear regression, what can we say about the fit?",
    "answer": "A line can pass exactly through 2 points, so the loss will be zero. The model has exactly enough degrees of freedom to perfectly fit 2 data points.",
    "page": 20,
    "difficulty": "medium",
    "tags": [
      "fitting",
      "degrees-of-freedom"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 155,
    "chapter": 3,
    "section": "3.1",
    "question": "Draw the output of a ReLU unit with pre-activation f = 2 + 3x for x ∈ [-2, 2].",
    "answer": "The function a[2+3x] equals 0 when x < -2/3 (since 2+3x < 0), and equals 2+3x when x ≥ -2/3. It has a joint at x = -2/3.",
    "page": 26,
    "difficulty": "medium",
    "tags": [
      "ReLU",
      "computation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 156,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the output of the ReLU function for inputs [-3, -1, 0, 2, 5]?",
    "answer": "[0, 0, 0, 2, 5]. Negative values are clipped to zero, non-negative values pass through unchanged.",
    "page": 26,
    "difficulty": "easy",
    "tags": [
      "ReLU",
      "computation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 157,
    "chapter": 3,
    "section": "3.2",
    "question": "How many hidden units would be needed in a shallow network to approximate a sine wave over [0, 2π] with reasonable accuracy?",
    "answer": "At least 6-10 hidden units, since you need multiple linear segments to approximate the smooth curves of the sine function. More units give a better approximation.",
    "page": 29,
    "difficulty": "hard",
    "tags": [
      "approximation",
      "capacity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 158,
    "chapter": 3,
    "section": "3.3",
    "question": "What is the meaning of \"fully connected\" in a neural network?",
    "answer": "Every unit in one layer is connected to every unit in the next layer. There are no missing connections, and each connection has its own weight parameter.",
    "page": 33,
    "difficulty": "easy",
    "tags": [
      "fully-connected",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 159,
    "chapter": 4,
    "section": "4.2",
    "question": "What is the key mathematical operation in going from one hidden layer to the next?",
    "answer": "A linear transformation (matrix multiply + bias addition) followed by an elementwise nonlinear activation: hₖ = a[βₖ₋₁ + Ωₖ₋₁hₖ₋₁].",
    "page": 44,
    "difficulty": "medium",
    "tags": [
      "layer-computation",
      "deep-network"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 160,
    "chapter": 4,
    "section": "4.3",
    "question": "What is a network architecture?",
    "answer": "The architecture specifies the structure of the network: number of layers, number of units per layer, types of connections, activation functions, and how layers are connected.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "architecture",
      "definition"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 161,
    "chapter": 4,
    "section": "4.5",
    "question": "True or false: A shallow network with infinite width can represent any function that a deep network can.",
    "answer": "True (by universal approximation theorem), but it may require impractically many parameters. Deep networks can represent the same functions far more efficiently.",
    "page": 49,
    "difficulty": "hard",
    "tags": [
      "universal-approximation",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 162,
    "chapter": 5,
    "section": "5.1",
    "question": "What assumption allows us to write the data likelihood as a product of individual terms?",
    "answer": "The assumption that training examples are independent and identically distributed (i.i.d.). This means each data point is drawn independently from the same distribution.",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "i.i.d.",
      "independence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 163,
    "chapter": 5,
    "section": "5.2",
    "question": "Why does the recipe for loss functions always start with choosing a probability distribution?",
    "answer": "Because the loss function is derived from the negative log-likelihood of the data under the chosen distribution. Different output types require different distributions.",
    "page": 60,
    "difficulty": "medium",
    "tags": [
      "loss-construction",
      "distribution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 164,
    "chapter": 5,
    "section": "5.3",
    "question": "For regression, what does minimizing the least squares loss actually achieve?",
    "answer": "It finds the model that predicts the mean (expected value) of y for each x, assuming normally distributed errors. The model output is the conditional mean E[y|x].",
    "page": 62,
    "difficulty": "medium",
    "tags": [
      "least-squares",
      "conditional-mean"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 165,
    "chapter": 5,
    "section": "5.4",
    "question": "What is the decision boundary in binary classification?",
    "answer": "The set of inputs x where the model predicts equal probability for both classes: sig[f[x,φ]] = 0.5, equivalently f[x,φ] = 0.",
    "page": 66,
    "difficulty": "medium",
    "tags": [
      "decision-boundary",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 166,
    "chapter": 5,
    "section": "5.6",
    "question": "What probability distribution would you use for predicting wind direction?",
    "answer": "The von Mises distribution, which is defined on the circular domain (-π, π]. It has parameters for mean direction μ and concentration κ.",
    "page": 74,
    "difficulty": "hard",
    "tags": [
      "von-Mises",
      "circular-data"
    ],
    "equation": null,
    "figure": "Figure 5.13"
  },
  {
    "id": 167,
    "chapter": 5,
    "section": "5.5",
    "question": "If a softmax output is [0.1, 0.7, 0.2], which class is predicted and with what confidence?",
    "answer": "Class 2 (index 1, assuming 0-indexed) is predicted with 70% confidence. Alternatively, class 2 (1-indexed) with 70% probability.",
    "page": 68,
    "difficulty": "easy",
    "tags": [
      "softmax",
      "prediction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 168,
    "chapter": 5,
    "section": "5.4",
    "question": "What does the network learn in binary classification vs regression?",
    "answer": "In binary classification, the network learns a probability of class membership (via sigmoid). In regression, it learns the expected output value (mean of the normal distribution).",
    "page": 65,
    "difficulty": "medium",
    "tags": [
      "classification",
      "regression",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 169,
    "chapter": 1,
    "section": "1.1",
    "question": "What is transfer learning at a high level?",
    "answer": "Training a model on one task (with plentiful data) and then adapting it to a different but related task (with less data). The model transfers learned representations.",
    "page": 6,
    "difficulty": "medium",
    "tags": [
      "transfer-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 170,
    "chapter": 1,
    "section": "1.1",
    "question": "What makes deep learning different from traditional machine learning?",
    "answer": "Deep learning automatically learns hierarchical feature representations from raw data, while traditional ML typically requires manual feature engineering.",
    "page": 1,
    "difficulty": "medium",
    "tags": [
      "deep-learning",
      "feature-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 171,
    "chapter": 1,
    "section": "1.4",
    "question": "What is the AI alignment problem?",
    "answer": "The challenge of ensuring that AI systems act in accordance with human values and intentions, especially as these systems become more capable.",
    "page": 12,
    "difficulty": "medium",
    "tags": [
      "alignment",
      "ethics"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 172,
    "chapter": 1,
    "section": "1.1",
    "question": "What are some domains where deep learning has achieved remarkable success?",
    "answer": "Computer vision (image classification, object detection), natural language processing (translation, text generation), speech recognition, game playing (Go, Atari), and protein structure prediction.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "applications",
      "deep-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 173,
    "chapter": 2,
    "section": "2.2",
    "question": "Can linear regression model a circular pattern in 2D data?",
    "answer": "No. Linear regression can only model linear relationships. A circular pattern is highly nonlinear and would need a nonlinear model like a neural network.",
    "page": 22,
    "difficulty": "easy",
    "tags": [
      "linear-regression",
      "limitations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 174,
    "chapter": 2,
    "section": "2.1",
    "question": "What happens to the loss if we use parameters that perfectly predict all training outputs?",
    "answer": "The loss becomes zero: L[φ] = Σᵢ(f[xᵢ,φ] - yᵢ)² = 0, since every prediction matches the target exactly.",
    "page": 19,
    "difficulty": "easy",
    "tags": [
      "loss",
      "perfect-fit"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 175,
    "chapter": 2,
    "section": "2.2",
    "question": "If we double all the training outputs yᵢ, how does the optimal linear regression line change?",
    "answer": "Both the intercept φ₀ and slope φ₁ double. The optimal line is y = 2φ₀ + 2φ₁x. The loss function minimum shifts to these doubled parameters.",
    "page": 20,
    "difficulty": "hard",
    "tags": [
      "linear-regression",
      "scaling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 176,
    "chapter": 3,
    "section": "3.1",
    "question": "What is the difference between a neuron and a hidden unit?",
    "answer": "They are essentially the same thing. A hidden unit (or neuron) computes a weighted sum of its inputs, adds a bias, and applies an activation function.",
    "page": 25,
    "difficulty": "easy",
    "tags": [
      "neuron",
      "terminology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 177,
    "chapter": 3,
    "section": "3.1",
    "question": "Why is it called \"rectified\" linear unit?",
    "answer": "\"Rectified\" comes from rectification in signal processing, where negative values are clipped to zero. The ReLU \"rectifies\" by passing only non-negative values.",
    "page": 26,
    "difficulty": "easy",
    "tags": [
      "ReLU",
      "etymology"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 178,
    "chapter": 3,
    "section": "3.4",
    "question": "In the general shallow network equation y = β + Ω·a[θ₀ + Θ₁x], what are the dimensions of Ω?",
    "answer": "Ω has dimensions Dₒ × D, where Dₒ is the output dimension and D is the number of hidden units.",
    "page": 34,
    "difficulty": "medium",
    "tags": [
      "matrix-dimensions",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 179,
    "chapter": 3,
    "section": "3.1",
    "question": "What is a \"dead\" ReLU unit?",
    "answer": "A hidden unit whose pre-activation is always negative for all training inputs, so its output is always zero. It contributes nothing to the model and its weights cannot be updated via gradient descent.",
    "page": 26,
    "difficulty": "hard",
    "tags": [
      "dead-ReLU",
      "training-issues"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 180,
    "chapter": 3,
    "section": "3.1",
    "question": "How does the slope of the output function change at a ReLU joint?",
    "answer": "At the joint where the kth ReLU activates, the slope changes by φₖ·θₖ₁. The slope contribution from that hidden unit transitions from 0 (inactive) to φₖ·θₖ₁ (active).",
    "page": 27,
    "difficulty": "hard",
    "tags": [
      "slope",
      "joints"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 181,
    "chapter": 4,
    "section": "4.1",
    "question": "What is function composition in the context of neural networks?",
    "answer": "Composing functions means applying one function to the output of another: g(f(x)). In deep networks, each layer is a function, and the overall network is the composition of all layers.",
    "page": 41,
    "difficulty": "easy",
    "tags": [
      "composition",
      "functions"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 182,
    "chapter": 4,
    "section": "4.3",
    "question": "What activation function is most commonly used in deep networks?",
    "answer": "The ReLU (Rectified Linear Unit). It is simple, computationally efficient, and helps mitigate the vanishing gradient problem compared to sigmoid or tanh.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "ReLU",
      "deep-network"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 183,
    "chapter": 4,
    "section": "4.3",
    "question": "What happens if a deep network has zero bias terms everywhere?",
    "answer": "All hyperplanes pass through the origin, severely limiting the network's ability to represent functions. The network cannot produce constant offsets at each layer.",
    "page": 47,
    "difficulty": "medium",
    "tags": [
      "bias",
      "initialization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 184,
    "chapter": 4,
    "section": "4.5",
    "question": "Why do deeper networks sometimes perform worse in practice despite higher theoretical capacity?",
    "answer": "Training difficulties: vanishing/exploding gradients, harder optimization landscape, more local minima. Techniques like batch normalization and residual connections were invented to address this.",
    "page": 51,
    "difficulty": "medium",
    "tags": [
      "depth",
      "training-difficulty"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 185,
    "chapter": 5,
    "section": "5.1",
    "question": "What is the log-likelihood?",
    "answer": "The log of the probability of the observed data given the model parameters: log P(D|φ) = Σᵢ log P(yᵢ|xᵢ, φ). It is easier to work with than the likelihood itself due to products becoming sums.",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "log-likelihood",
      "probability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 186,
    "chapter": 5,
    "section": "5.3",
    "question": "What is the role of σ² in the Gaussian likelihood for regression?",
    "answer": "σ² determines how tightly the model must fit the data. Smaller σ² means higher penalty for deviations (tighter fit). When σ² is not estimated, it acts as a constant scaling factor in the loss.",
    "page": 62,
    "difficulty": "hard",
    "tags": [
      "variance",
      "regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 187,
    "chapter": 5,
    "section": "5.4",
    "question": "What is the relationship between the logistic sigmoid and the log-odds (logit)?",
    "answer": "The logistic sigmoid is the inverse of the logit function. If sig(z) = p, then z = log(p/(1-p)) is the logit. The network output z can be interpreted as the log-odds of the positive class.",
    "page": 66,
    "difficulty": "hard",
    "tags": [
      "logit",
      "sigmoid",
      "probability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 188,
    "chapter": 5,
    "section": "5.5",
    "question": "Why does the softmax function use exp(z) rather than just z?",
    "answer": "exp ensures all values are positive (required for probabilities). It also has the property that large differences in z are amplified, making the output more \"decisive\" about the predicted class.",
    "page": 68,
    "difficulty": "medium",
    "tags": [
      "softmax",
      "exponential"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 189,
    "chapter": 5,
    "section": "5.7",
    "question": "True or false: Cross-entropy loss is always equivalent to negative log-likelihood.",
    "answer": "True, when we use the empirical data distribution as one of the distributions in the KL divergence. Minimizing cross-entropy between the data and model distributions equals minimizing negative log-likelihood.",
    "page": 72,
    "difficulty": "medium",
    "tags": [
      "cross-entropy",
      "equivalence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 190,
    "chapter": 1,
    "section": "1.1",
    "question": "What is the typical workflow of a supervised learning project?",
    "answer": "(1) Collect and prepare data, (2) choose a model architecture, (3) define a loss function, (4) train the model, (5) evaluate on test data, (6) iterate on model/hyperparameters, (7) deploy.",
    "page": 4,
    "difficulty": "easy",
    "tags": [
      "workflow",
      "supervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 191,
    "chapter": 1,
    "section": "1.2",
    "question": "What does it mean to \"sample from a generative model\"?",
    "answer": "Drawing random latent variables z from a prior distribution and passing them through the generator to produce synthetic data examples that resemble the training data.",
    "page": 9,
    "difficulty": "medium",
    "tags": [
      "sampling",
      "generative-model"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 192,
    "chapter": 1,
    "section": "1.3",
    "question": "Give an example of a reinforcement learning application.",
    "answer": "A robot learning to walk, an agent playing Atari games, AlphaGo playing the game of Go, or a dialogue system learning to have better conversations.",
    "page": 11,
    "difficulty": "easy",
    "tags": [
      "reinforcement-learning",
      "applications"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 193,
    "chapter": 1,
    "section": "1.4",
    "question": "What is the tension between model capability and potential for misuse?",
    "answer": "More capable models can solve harder problems (beneficial) but can also be used for more sophisticated manipulation, surveillance, and deception (harmful). This creates ethical dilemmas around model release.",
    "page": 14,
    "difficulty": "medium",
    "tags": [
      "ethics",
      "dual-use"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 194,
    "chapter": 2,
    "section": "2.1",
    "question": "What is the difference between batch learning and online learning?",
    "answer": "Batch learning processes the entire training set at once. Online learning processes examples one at a time, updating the model after each example. Mini-batch learning is a compromise.",
    "page": 17,
    "difficulty": "medium",
    "tags": [
      "batch-learning",
      "online-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 195,
    "chapter": 2,
    "section": "2.2",
    "question": "What are the units of the loss function for linear regression?",
    "answer": "The units are the square of the output units. If y is in meters, the loss is in meters². Taking the square root gives the root mean squared error (RMSE) in the original units.",
    "page": 19,
    "difficulty": "medium",
    "tags": [
      "loss-function",
      "units"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 196,
    "chapter": 3,
    "section": "3.1",
    "question": "If a shallow network has 10 hidden units and ReLU activations, what is the maximum number of linear segments in the output function (for 1D input)?",
    "answer": "11 linear segments (10 + 1 = 11). Each hidden unit can create at most one additional breakpoint.",
    "page": 28,
    "difficulty": "easy",
    "tags": [
      "linear-regions",
      "capacity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 197,
    "chapter": 3,
    "section": "3.3",
    "question": "For a shallow network with 100 inputs and 1000 hidden units, how many parameters are in the first weight matrix?",
    "answer": "100,000 parameters (100 × 1000). Plus 1000 biases for a total of 101,000 in the first layer.",
    "page": 31,
    "difficulty": "easy",
    "tags": [
      "parameters",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 198,
    "chapter": 4,
    "section": "4.3",
    "question": "A deep network with 3 hidden layers of 100, 50, and 25 units has how many weight matrices?",
    "answer": "4 weight matrices: input→layer1, layer1→layer2, layer2→layer3, and layer3→output.",
    "page": 46,
    "difficulty": "easy",
    "tags": [
      "weight-matrices",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 199,
    "chapter": 4,
    "section": "4.5",
    "question": "What is the advantage of depth in terms of feature hierarchies?",
    "answer": "Each layer can learn increasingly abstract features: early layers detect simple patterns (edges), middle layers detect parts (eyes, wheels), and deeper layers detect high-level concepts (faces, cars).",
    "page": 51,
    "difficulty": "medium",
    "tags": [
      "feature-hierarchy",
      "representation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 200,
    "chapter": 5,
    "section": "5.1",
    "question": "What is the interpretation of maximizing likelihood geometrically?",
    "answer": "Finding parameters that place the highest probability mass on the observed data points. Visually, we adjust the probability distribution to make the data points fall near its peaks.",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "likelihood",
      "geometric-interpretation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 201,
    "chapter": 5,
    "section": "5.4",
    "question": "What is the output range of the logistic sigmoid function?",
    "answer": "The open interval (0, 1). It asymptotically approaches but never reaches 0 or 1.",
    "page": 66,
    "difficulty": "easy",
    "tags": [
      "sigmoid",
      "range"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 202,
    "chapter": 5,
    "section": "5.5",
    "question": "What is the \"temperature\" parameter in softmax?",
    "answer": "A temperature T scales the logits: softmax(zₖ/T). High T makes the distribution more uniform (softer). Low T makes it more peaked (harder). T=1 is the standard softmax.",
    "page": 68,
    "difficulty": "hard",
    "tags": [
      "softmax",
      "temperature"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 203,
    "chapter": 5,
    "section": "5.6",
    "question": "What is a mixture of Gaussians model?",
    "answer": "A weighted sum of multiple Gaussian distributions, used to model multimodal data. Each component has its own mean and variance, and the weights must sum to one.",
    "page": 75,
    "difficulty": "hard",
    "tags": [
      "mixture-of-Gaussians",
      "multimodal"
    ],
    "equation": null,
    "figure": "Figure 5.14"
  },
  {
    "id": 204,
    "chapter": 1,
    "section": "1.1",
    "question": "What is end-to-end learning?",
    "answer": "Training a single model to go directly from raw input to final output, rather than using a pipeline of hand-designed processing stages. Deep learning excels at end-to-end learning.",
    "page": 3,
    "difficulty": "medium",
    "tags": [
      "end-to-end",
      "deep-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 205,
    "chapter": 1,
    "section": "1.2",
    "question": "What is the difference between discriminative and generative classifiers?",
    "answer": "Discriminative models learn P(y|x) directly. Generative models learn P(x|y) and P(y), then use Bayes' rule for classification. Generative models can also generate data.",
    "page": 7,
    "difficulty": "hard",
    "tags": [
      "discriminative",
      "generative",
      "Bayes"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 206,
    "chapter": 2,
    "section": "2.1",
    "question": "What is an epoch in the context of training?",
    "answer": "One epoch is a single complete pass through the entire training dataset. Training typically requires many epochs.",
    "page": 17,
    "difficulty": "easy",
    "tags": [
      "epoch",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 207,
    "chapter": 2,
    "section": "2.2",
    "question": "What would the loss landscape look like for predicting a constant function y = c?",
    "answer": "It would be a 1D parabola in φ₀ with its minimum at φ₀ = c (with φ₁ having no effect), since the best prediction is just the constant c regardless of x.",
    "page": 20,
    "difficulty": "hard",
    "tags": [
      "loss-landscape",
      "constant-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 208,
    "chapter": 3,
    "section": "3.1",
    "question": "How does increasing the width of a shallow network affect its function approximation ability?",
    "answer": "More hidden units allow more linear regions, enabling approximation of more complex functions. The network becomes more expressive but also has more parameters to train.",
    "page": 28,
    "difficulty": "medium",
    "tags": [
      "width",
      "expressiveness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 209,
    "chapter": 3,
    "section": "3.5",
    "question": "What is the feed-forward property of neural networks discussed so far?",
    "answer": "Information flows in one direction only: from input through hidden layers to output, with no feedback loops or cycles. This makes computation straightforward.",
    "page": 35,
    "difficulty": "easy",
    "tags": [
      "feed-forward",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 210,
    "chapter": 4,
    "section": "4.2",
    "question": "Why does composing layers of linear transformations without activations not help?",
    "answer": "Because a composition of linear functions is still linear: (Ω₂(Ω₁x + β₁) + β₂) = Ω₂Ω₁x + Ω₂β₁ + β₂, which is just a single linear transformation. Nonlinear activations are essential.",
    "page": 44,
    "difficulty": "medium",
    "tags": [
      "linearity",
      "activation-necessity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 211,
    "chapter": 4,
    "section": "4.3",
    "question": "What is the total number of parameters in a deep network with layers of size [10, 50, 50, 50, 2]?",
    "answer": "Layer 1: 50×(10+1)=550. Layer 2: 50×(50+1)=2550. Layer 3: 50×(50+1)=2550. Output: 2×(50+1)=102. Total: 5752.",
    "page": 47,
    "difficulty": "hard",
    "tags": [
      "parameters",
      "calculation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 212,
    "chapter": 5,
    "section": "5.1",
    "question": "Why is it important that the loss function is differentiable?",
    "answer": "Because we use gradient-based optimization (gradient descent) to minimize it. The derivatives tell us how to adjust parameters to reduce the loss.",
    "page": 58,
    "difficulty": "medium",
    "tags": [
      "differentiability",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 213,
    "chapter": 5,
    "section": "5.3",
    "question": "What loss function results from assuming a Laplace distribution for regression errors?",
    "answer": "The mean absolute error (MAE) or L1 loss: L = Σ|f[xᵢ,φ] - yᵢ|. The Laplace distribution has heavier tails than the normal, making this loss more robust to outliers.",
    "page": 73,
    "difficulty": "hard",
    "tags": [
      "Laplace",
      "robust-regression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 214,
    "chapter": 5,
    "section": "5.4",
    "question": "In binary classification with sigmoid, what does the raw network output f[x,φ] represent before the sigmoid?",
    "answer": "The log-odds (logit) of the positive class: f[x,φ] = log[P(y=1|x) / P(y=0|x)]. Positive values indicate the model favors class 1, negative values favor class 0.",
    "page": 66,
    "difficulty": "hard",
    "tags": [
      "logit",
      "interpretation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 215,
    "chapter": 1,
    "section": "1.1",
    "question": "Name the book this flashcard study system is based on.",
    "answer": "\"Understanding Deep Learning\" by Simon J.D. Prince, published by MIT Press in December 2023.",
    "page": 1,
    "difficulty": "easy",
    "tags": [
      "book",
      "reference"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 216,
    "chapter": 1,
    "section": "1.7",
    "question": "What is the recommended way to use this book according to the preface?",
    "answer": "The main body of each chapter provides essential ideas with illustrations. Appendices cover prerequisites. Problems, Python notebooks, and background notes offer deeper exploration.",
    "page": 16,
    "difficulty": "easy",
    "tags": [
      "book-usage"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 217,
    "chapter": 2,
    "section": "2.3",
    "question": "What is the main takeaway from Chapter 2?",
    "answer": "Linear regression demonstrates the core supervised learning pipeline: define a model, specify a loss, and find parameters that minimize the loss. This simple framework extends to complex deep learning models.",
    "page": 22,
    "difficulty": "easy",
    "tags": [
      "summary",
      "supervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 218,
    "chapter": 3,
    "section": "3.6",
    "question": "What is the main takeaway from Chapter 3?",
    "answer": "Shallow neural networks with ReLU activations compute piecewise linear functions. They can approximate any continuous function (universal approximation) but may need many hidden units.",
    "page": 36,
    "difficulty": "easy",
    "tags": [
      "summary",
      "shallow-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 219,
    "chapter": 4,
    "section": "4.6",
    "question": "What is the main takeaway from Chapter 4?",
    "answer": "Deep networks are compositions of layers. Depth allows exponentially more linear regions per parameter than width, making deep networks more efficient at representing complex functions.",
    "page": 52,
    "difficulty": "easy",
    "tags": [
      "summary",
      "deep-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 220,
    "chapter": 5,
    "section": "5.8",
    "question": "What is the main takeaway from Chapter 5?",
    "answer": "Loss functions are derived from maximum likelihood. Choose a distribution matching the output type, use the network to predict distribution parameters, and minimize negative log-likelihood.",
    "page": 72,
    "difficulty": "easy",
    "tags": [
      "summary",
      "loss-functions"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 221,
    "chapter": 3,
    "section": "3.1",
    "question": "If all output weights φₖ in a shallow network are zero (but φ₀ is nonzero), what function does it compute?",
    "answer": "A constant function f(x) = φ₀. The hidden units are computed but their outputs are multiplied by zero and thus ignored.",
    "page": 26,
    "difficulty": "easy",
    "tags": [
      "weights",
      "constant-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 222,
    "chapter": 3,
    "section": "3.1",
    "question": "Can a shallow ReLU network with 1 hidden unit model a decreasing function?",
    "answer": "Yes, if φ₁ < 0 and θ₁₁ > 0 (or φ₁ > 0 and θ₁₁ < 0). The slope of the active region will be negative, creating a decreasing segment.",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "ReLU",
      "function-shape"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 223,
    "chapter": 4,
    "section": "4.1",
    "question": "What analogy does the book use for how deep networks process data?",
    "answer": "The book describes deep networks as progressively \"folding\" the input space, with each layer adding another fold. Multiple folds create a complex function from simple building blocks.",
    "page": 43,
    "difficulty": "medium",
    "tags": [
      "analogy",
      "folding"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 224,
    "chapter": 4,
    "section": "4.5",
    "question": "How does a deep network with 2 layers of D units compare to a shallow one with 2D units?",
    "answer": "The deep network can represent exponentially more linear regions (up to (D+1)² for 1D input) compared to the shallow one (2D+1 regions), despite having similar parameter counts.",
    "page": 50,
    "difficulty": "hard",
    "tags": [
      "comparison",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 225,
    "chapter": 5,
    "section": "5.2",
    "question": "What are the three steps in the recipe for constructing a loss function?",
    "answer": "(1) Choose a probability distribution over the output space. (2) Set the model to predict the distribution parameters. (3) Find parameters that maximize the likelihood (minimize negative log-likelihood).",
    "page": 60,
    "difficulty": "medium",
    "tags": [
      "recipe",
      "loss-construction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 226,
    "chapter": 5,
    "section": "5.4",
    "question": "For binary classification, what transformation maps network output to probability?",
    "answer": "The logistic sigmoid function: λ = sig[f[x,φ]] maps the real-valued network output to a probability λ ∈ (0,1).",
    "page": 66,
    "difficulty": "easy",
    "tags": [
      "sigmoid",
      "binary-classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 227,
    "chapter": 5,
    "section": "5.5",
    "question": "For multiclass classification, what transformation maps network outputs to probabilities?",
    "answer": "The softmax function: maps K real-valued outputs to K non-negative values that sum to 1, producing a valid probability distribution over K classes.",
    "page": 68,
    "difficulty": "easy",
    "tags": [
      "softmax",
      "multiclass"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 228,
    "chapter": 5,
    "section": "5.6",
    "question": "Name three distributions from Figure 5.11 and their use cases.",
    "answer": "(1) Normal: continuous unbounded regression. (2) Bernoulli: binary classification. (3) Categorical: multiclass classification. Others: Poisson for counts, Beta for proportions.",
    "page": 70,
    "difficulty": "medium",
    "tags": [
      "distributions",
      "use-cases"
    ],
    "equation": null,
    "figure": "Figure 5.11"
  },
  {
    "id": 229,
    "chapter": 1,
    "section": "1.2",
    "question": "What is a latent space?",
    "answer": "The space of latent variable values z. Each point in latent space corresponds to a data example when mapped through the generator. Moving in latent space creates smooth transitions in data space.",
    "page": 9,
    "difficulty": "medium",
    "tags": [
      "latent-space",
      "representation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 230,
    "chapter": 1,
    "section": "1.4",
    "question": "What is responsible AI?",
    "answer": "The practice of developing and deploying AI systems with consideration for fairness, transparency, accountability, privacy, and societal impact.",
    "page": 14,
    "difficulty": "easy",
    "tags": [
      "responsible-AI",
      "ethics"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 231,
    "chapter": 2,
    "section": "2.2",
    "question": "What is the geometric relationship between the loss function minimum and the best-fit line?",
    "answer": "The minimum of the loss surface corresponds to the parameter values (φ₀, φ₁) that produce the best-fit line through the training data.",
    "page": 20,
    "difficulty": "easy",
    "tags": [
      "geometry",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 232,
    "chapter": 3,
    "section": "3.1",
    "question": "Why are the joints in a shallow ReLU network important?",
    "answer": "Joints are the breakpoints where the piecewise linear function changes slope. Their positions and the slopes between them determine the shape of the function the network computes.",
    "page": 27,
    "difficulty": "medium",
    "tags": [
      "joints",
      "piecewise-linear"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 233,
    "chapter": 4,
    "section": "4.3",
    "question": "What is the \"representational capacity\" of a neural network?",
    "answer": "The set of all functions the network can compute considering all possible parameter values. Deeper and wider networks have greater representational capacity.",
    "page": 46,
    "difficulty": "medium",
    "tags": [
      "capacity",
      "representation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 234,
    "chapter": 5,
    "section": "5.1",
    "question": "Why do we assume training examples are independent?",
    "answer": "Independence allows the joint probability to factorize as a product: P(y₁,...,yₙ|x₁,...,xₙ,φ) = Π P(yᵢ|xᵢ,φ). This simplifies both the mathematical derivation and computation.",
    "page": 57,
    "difficulty": "medium",
    "tags": [
      "independence",
      "assumption"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 235,
    "chapter": 5,
    "section": "5.5",
    "question": "What happens to the cross-entropy loss if the model is 100% confident and correct?",
    "answer": "The loss is -log(1) = 0, the minimum possible value. Perfect confidence in the correct answer yields zero loss.",
    "page": 69,
    "difficulty": "easy",
    "tags": [
      "cross-entropy",
      "minimum"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 236,
    "chapter": 5,
    "section": "5.5",
    "question": "What happens to the cross-entropy loss if the model assigns probability 0.5 to all K classes?",
    "answer": "The loss is -log(1/K) = log(K). This is the maximum entropy (most uncertain) prediction and produces a relatively high loss.",
    "page": 69,
    "difficulty": "medium",
    "tags": [
      "cross-entropy",
      "uncertainty"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 237,
    "chapter": 3,
    "section": "3.1",
    "question": "Sketch the function f(x) = 2 + 1·max(0, -1+x) - 2·max(0, 0+x) + 1·max(0, 1+x) for x ∈ [-3, 3].",
    "answer": "This is a piecewise linear function with joints at x=1, x=0, x=-1. The slopes change at each joint based on the activation of each ReLU unit.",
    "page": 26,
    "difficulty": "hard",
    "tags": [
      "ReLU",
      "function-sketching"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 238,
    "chapter": 4,
    "section": "4.5",
    "question": "True or false: Every function that can be represented by a deep network can also be represented by a sufficiently wide shallow network.",
    "answer": "True (by the universal approximation theorem), but the shallow network may need exponentially more parameters. This is why depth is preferred in practice.",
    "page": 49,
    "difficulty": "medium",
    "tags": [
      "universality",
      "theory"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 239,
    "chapter": 5,
    "section": "5.3",
    "question": "If we fit a regression model and the loss is very low on training data but high on test data, what likely happened?",
    "answer": "Overfitting. The model memorized training data noise rather than learning the true underlying relationship. The low training loss does not reflect good generalization.",
    "page": 62,
    "difficulty": "easy",
    "tags": [
      "overfitting",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 240,
    "chapter": 5,
    "section": "5.7",
    "question": "Why is the term \"cross-entropy\" used in the loss function name?",
    "answer": "Because minimizing the loss is equivalent to minimizing the cross-entropy H(q,p) between the empirical data distribution q and the model distribution p. \"Cross\" refers to using two different distributions.",
    "page": 71,
    "difficulty": "hard",
    "tags": [
      "cross-entropy",
      "etymology"
    ],
    "equation": null,
    "figure": null
  }
];
