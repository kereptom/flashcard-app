export const questionsCh6to9 = [
  {
    "id": 241,
    "chapter": 6,
    "section": "6.1",
    "question": "What is the goal of an optimization algorithm in the context of fitting a model?",
    "answer": "To find parameters φ̂ that minimize the loss function L[φ], i.e., φ̂ = argmin[L[φ]].",
    "page": 91,
    "difficulty": "easy",
    "tags": [
      "optimization",
      "gradient-descent"
    ],
    "equation": "\\hat{\\phi} = \\text{argmin}_{\\phi}[L[\\phi]]",
    "figure": null
  },
  {
    "id": 242,
    "chapter": 6,
    "section": "6.1",
    "question": "What are the two steps that gradient descent iterates?",
    "answer": "Step 1: Compute the derivatives of the loss with respect to the parameters (the gradient). Step 2: Update the parameters by moving a small distance in the negative gradient direction.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "gradient-descent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 243,
    "chapter": 6,
    "section": "6.1",
    "question": "What is the gradient descent update rule?",
    "answer": "φ ← φ - α · ∂L/∂φ, where α is the learning rate that determines the step size.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "gradient-descent",
      "learning-rate"
    ],
    "equation": "\\phi \\leftarrow \\phi - \\alpha \\cdot \\frac{\\partial L}{\\partial \\phi}",
    "figure": null
  },
  {
    "id": 244,
    "chapter": 6,
    "section": "6.1",
    "question": "What is a learning rate in gradient descent?",
    "answer": "A positive scalar α that determines the magnitude of the parameter update at each step. It may be fixed or determined by a line search.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "learning-rate",
      "gradient-descent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 245,
    "chapter": 6,
    "section": "6.1",
    "question": "What is a line search in gradient descent?",
    "answer": "A procedure where several values of α are tried at each iteration to find the one that most decreases the loss, rather than using a fixed learning rate.",
    "page": 92,
    "difficulty": "medium",
    "tags": [
      "line-search",
      "gradient-descent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 246,
    "chapter": 6,
    "section": "6.1",
    "question": "Why does gradient descent terminate at a minimum?",
    "answer": "At the minimum, the surface must be flat (or we could improve further by going downhill), so the gradient is zero and the parameters stop changing.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "gradient-descent",
      "convergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 247,
    "chapter": 6,
    "section": "6.1.1",
    "question": "Write the least squares loss function for a 1D linear regression model f[x,φ] = φ₀ + φ₁x.",
    "answer": "L[φ] = Σᵢ (φ₀ + φ₁xᵢ - yᵢ)²",
    "page": 92,
    "difficulty": "medium",
    "tags": [
      "linear-regression",
      "loss-function"
    ],
    "equation": "L[\\phi] = \\sum_{i=1}^{I}(\\phi_0 + \\phi_1 x_i - y_i)^2",
    "figure": null
  },
  {
    "id": 248,
    "chapter": 6,
    "section": "6.1.2",
    "question": "What is a convex loss function?",
    "answer": "A function where every chord (line segment between two points on the surface) lies above the function and does not intersect it. Convexity guarantees that gradient descent will reach the global minimum.",
    "page": 94,
    "difficulty": "medium",
    "tags": [
      "convex",
      "loss-function"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 249,
    "chapter": 6,
    "section": "6.1.2",
    "question": "Are loss functions for neural networks generally convex or non-convex?",
    "answer": "Non-convex. Loss functions for most nonlinear models, including shallow and deep neural networks, are non-convex.",
    "page": 94,
    "difficulty": "easy",
    "tags": [
      "non-convex",
      "neural-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 250,
    "chapter": 6,
    "section": "6.1.3",
    "question": "What is a local minimum in a loss function?",
    "answer": "A point where the gradient is zero and the loss increases if we move in any direction, but it is not the overall (global) minimum of the function.",
    "page": 95,
    "difficulty": "easy",
    "tags": [
      "local-minimum",
      "optimization"
    ],
    "equation": null,
    "figure": "Figure 6.4"
  },
  {
    "id": 251,
    "chapter": 6,
    "section": "6.1.3",
    "question": "What is a saddle point?",
    "answer": "A point where the gradient is zero, but the function increases in some directions and decreases in others. It is neither a local minimum nor a maximum.",
    "page": 97,
    "difficulty": "medium",
    "tags": [
      "saddle-point",
      "optimization"
    ],
    "equation": null,
    "figure": "Figure 6.4"
  },
  {
    "id": 252,
    "chapter": 6,
    "section": "6.1.3",
    "question": "Why can gradient descent get stuck at saddle points?",
    "answer": "The surface near a saddle point is flat, so the gradient is very small. If the algorithm terminates when the gradient is small, it may erroneously stop near a saddle point.",
    "page": 97,
    "difficulty": "medium",
    "tags": [
      "saddle-point",
      "gradient-descent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 253,
    "chapter": 6,
    "section": "6.2",
    "question": "What is stochastic gradient descent (SGD)?",
    "answer": "A variant of gradient descent that adds noise by computing the gradient from a random subset (batch) of training data at each iteration, rather than the full dataset.",
    "page": 97,
    "difficulty": "easy",
    "tags": [
      "SGD",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 254,
    "chapter": 6,
    "section": "6.2",
    "question": "Why is SGD preferred over regular gradient descent for neural networks?",
    "answer": "Neural networks have millions of parameters, making exhaustive search impractical. SGD adds noise that can help escape local minima, reduces computation per step, and has been shown to find parameters that generalize well.",
    "page": 97,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 255,
    "chapter": 6,
    "section": "6.2.1",
    "question": "What is a minibatch (batch) in SGD?",
    "answer": "A random subset of the training data used to compute the gradient at each iteration of stochastic gradient descent.",
    "page": 99,
    "difficulty": "easy",
    "tags": [
      "minibatch",
      "SGD"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 256,
    "chapter": 6,
    "section": "6.2.1",
    "question": "What is an epoch in the context of training?",
    "answer": "A single pass through the entire training dataset. After each epoch, the algorithm starts sampling from the full dataset again.",
    "page": 99,
    "difficulty": "easy",
    "tags": [
      "epoch",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 257,
    "chapter": 6,
    "section": "6.2.1",
    "question": "Write the SGD update rule.",
    "answer": "φₜ₊₁ ← φₜ - α · Σᵢ∈Bₜ ∂ℓᵢ[φₜ]/∂φ, where Bₜ is the set of indices in the current batch.",
    "page": 99,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "update-rule"
    ],
    "equation": "\\phi_{t+1} \\leftarrow \\phi_t - \\alpha \\cdot \\sum_{i \\in B_t} \\frac{\\partial \\ell_i[\\phi_t]}{\\partial \\phi}",
    "figure": null
  },
  {
    "id": 258,
    "chapter": 6,
    "section": "6.2.1",
    "question": "What is full-batch gradient descent?",
    "answer": "When the batch size equals the entire training dataset, making SGD identical to regular (non-stochastic) gradient descent.",
    "page": 99,
    "difficulty": "easy",
    "tags": [
      "gradient-descent",
      "full-batch"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 259,
    "chapter": 6,
    "section": "6.2.2",
    "question": "List three advantages of stochastic gradient descent over regular gradient descent.",
    "answer": "1) Less computationally expensive per step. 2) Can escape local minima due to noise. 3) Reduces chances of getting stuck near saddle points. Also finds parameters that generalize well.",
    "page": 99,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "advantages"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 260,
    "chapter": 6,
    "section": "6.2.2",
    "question": "What is a learning rate schedule?",
    "answer": "A strategy where the learning rate α starts high and is decreased by a constant factor every N epochs. Early training explores the parameter space, later training fine-tunes.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "learning-rate",
      "schedule"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 261,
    "chapter": 6,
    "section": "6.3",
    "question": "What is the momentum term in SGD?",
    "answer": "A weighted combination of the current gradient and the direction moved in the previous step, creating a smoother trajectory: mₜ₊₁ = β·mₜ + (1-β)·gradient.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "momentum",
      "SGD"
    ],
    "equation": "m_{t+1} \\leftarrow \\beta \\cdot m_t + (1-\\beta) \\sum_{i \\in B_t} \\frac{\\partial \\ell_i}{\\partial \\phi}",
    "figure": null
  },
  {
    "id": 262,
    "chapter": 6,
    "section": "6.3",
    "question": "How does momentum affect the learning rate?",
    "answer": "The effective learning rate increases if gradients are aligned over multiple iterations but decreases if the gradient direction repeatedly changes, as terms in the sum cancel out.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "momentum",
      "learning-rate"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 263,
    "chapter": 6,
    "section": "6.3",
    "question": "What does the hyperparameter β control in momentum SGD?",
    "answer": "β ∈ [0,1) controls the degree to which the gradient is smoothed over time. Higher β means more smoothing and longer memory of past gradients.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "momentum",
      "hyperparameter"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 264,
    "chapter": 6,
    "section": "6.3.1",
    "question": "What is Nesterov accelerated momentum?",
    "answer": "A variant of momentum that computes gradients at the predicted next position (after applying the momentum step) rather than at the current position, leading to better convergence.",
    "page": 100,
    "difficulty": "hard",
    "tags": [
      "nesterov",
      "momentum"
    ],
    "equation": null,
    "figure": "Figure 6.8"
  },
  {
    "id": 265,
    "chapter": 6,
    "section": "6.4",
    "question": "What is the Adam optimizer?",
    "answer": "Adam (Adaptive Moment Estimation) combines momentum with per-parameter adaptive learning rates. It maintains running averages of both the first moment (mean) and second moment (uncentered variance) of the gradients.",
    "page": 101,
    "difficulty": "medium",
    "tags": [
      "adam",
      "optimizer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 266,
    "chapter": 6,
    "section": "6.4",
    "question": "What are the two moment estimates in Adam?",
    "answer": "The first moment mₜ (estimate of gradient mean) and second moment vₜ (estimate of gradient variance). Both use exponential moving averages with hyperparameters β₁ and β₂.",
    "page": 101,
    "difficulty": "medium",
    "tags": [
      "adam",
      "moments"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 267,
    "chapter": 6,
    "section": "6.4",
    "question": "Why does Adam use bias correction?",
    "answer": "Because the moment estimates are initialized at zero, they are biased toward zero in early iterations. Bias correction divides by (1-βᵗ) to compensate.",
    "page": 101,
    "difficulty": "hard",
    "tags": [
      "adam",
      "bias-correction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 268,
    "chapter": 6,
    "section": "6.4",
    "question": "What are the typical default values for Adam hyperparameters?",
    "answer": "β₁ = 0.9, β₂ = 0.999, ε = 10⁻⁸, and learning rate α = 0.001.",
    "page": 101,
    "difficulty": "medium",
    "tags": [
      "adam",
      "hyperparameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 269,
    "chapter": 6,
    "section": "6.5",
    "question": "What is the difference between a training loss and test loss?",
    "answer": "Training loss measures the fit to the training data. Test loss measures performance on unseen data. A model can have low training loss but high test loss (overfitting).",
    "page": 102,
    "difficulty": "easy",
    "tags": [
      "training",
      "testing",
      "overfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 270,
    "chapter": 6,
    "section": "6.5",
    "question": "What is the purpose of monitoring the training loss during optimization?",
    "answer": "To verify that the optimization is working correctly - the training loss should generally decrease over time. If it doesn't, the learning rate may be too high or there may be a bug.",
    "page": 102,
    "difficulty": "easy",
    "tags": [
      "training",
      "monitoring"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 271,
    "chapter": 6,
    "section": "6.1.2",
    "question": "What is the Gabor model described in the text, and why is it used?",
    "answer": "f[x,φ] = sin[φ₀ + 0.06·φ₁x]·exp(-(φ₀ + 0.06·φ₁x)²/32). It's a simple nonlinear model with 2 parameters used to visualize non-convex loss functions.",
    "page": 94,
    "difficulty": "hard",
    "tags": [
      "gabor-model",
      "non-convex"
    ],
    "equation": "f[x,\\phi] = \\sin[\\phi_0 + 0.06 \\cdot \\phi_1 x] \\cdot \\exp\\left(-\\frac{(\\phi_0 + 0.06 \\cdot \\phi_1 x)^2}{32}\\right)",
    "figure": "Figure 6.2"
  },
  {
    "id": 272,
    "chapter": 6,
    "section": "6.1.3",
    "question": "What is a global minimum?",
    "answer": "The point in the loss function with the absolute lowest loss value across the entire parameter space. In non-convex functions, there may be many local minima but only one global minimum.",
    "page": 95,
    "difficulty": "easy",
    "tags": [
      "global-minimum",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 273,
    "chapter": 6,
    "section": "6.2.2",
    "question": "How can SGD escape local minima?",
    "answer": "Because gradients are computed from random batches, the update direction varies. At any iteration, the direction may not be downhill for the full loss, allowing temporary uphill movement that can jump between valleys.",
    "page": 99,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "local-minima"
    ],
    "equation": null,
    "figure": "Figure 6.5b"
  },
  {
    "id": 274,
    "chapter": 6,
    "section": "6.2.1",
    "question": "How are batches typically drawn from the training set?",
    "answer": "Without replacement. The algorithm works through the examples until all data is used, then starts sampling from the full dataset again (beginning a new epoch).",
    "page": 99,
    "difficulty": "easy",
    "tags": [
      "batches",
      "sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 275,
    "chapter": 6,
    "section": "6.3",
    "question": "What is the overall effect of adding momentum to SGD?",
    "answer": "A smoother trajectory and reduced oscillatory behavior in narrow valleys of the loss function.",
    "page": 100,
    "difficulty": "easy",
    "tags": [
      "momentum",
      "smoothing"
    ],
    "equation": null,
    "figure": "Figure 6.7"
  },
  {
    "id": 276,
    "chapter": 6,
    "section": "6.2.2",
    "question": "Does SGD converge in the traditional sense?",
    "answer": "Not necessarily. However, near the global minimum, all data points are well described, so gradients are small regardless of batch, and parameters cease to change much.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "convergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 277,
    "chapter": 6,
    "section": "6.5",
    "question": "What is early stopping?",
    "answer": "A technique where training is halted when the validation loss starts to increase, even if the training loss is still decreasing, to prevent overfitting.",
    "page": 102,
    "difficulty": "easy",
    "tags": [
      "early-stopping",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 278,
    "chapter": 6,
    "section": "6.1",
    "question": "What does it mean to 'train' or 'fit' a model?",
    "answer": "Finding the model parameters that minimize the loss function. This involves choosing initial parameters and iteratively adjusting them based on gradients.",
    "page": 91,
    "difficulty": "easy",
    "tags": [
      "training",
      "fitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 279,
    "chapter": 6,
    "section": "6.4",
    "question": "How does Adam adapt the learning rate per parameter?",
    "answer": "Adam divides the gradient by the square root of its running average variance. Parameters with consistently large gradients get smaller effective learning rates, and vice versa.",
    "page": 101,
    "difficulty": "hard",
    "tags": [
      "adam",
      "adaptive-learning"
    ],
    "equation": "\\phi_{t+1} = \\phi_t - \\alpha \\frac{\\hat{m}_t}{\\sqrt{\\hat{v}_t} + \\epsilon}",
    "figure": null
  },
  {
    "id": 280,
    "chapter": 6,
    "section": "6.1.1",
    "question": "What are the partial derivatives of the individual loss term ℓᵢ = (φ₀ + φ₁xᵢ - yᵢ)²?",
    "answer": "∂ℓᵢ/∂φ₀ = 2(φ₀ + φ₁xᵢ - yᵢ) and ∂ℓᵢ/∂φ₁ = 2xᵢ(φ₀ + φ₁xᵢ - yᵢ).",
    "page": 94,
    "difficulty": "medium",
    "tags": [
      "gradient",
      "linear-regression"
    ],
    "equation": "\\frac{\\partial \\ell_i}{\\partial \\phi_0} = 2(\\phi_0 + \\phi_1 x_i - y_i)",
    "figure": null
  },
  {
    "id": 281,
    "chapter": 6,
    "section": "6.5",
    "question": "What happens if the learning rate is too large in gradient descent?",
    "answer": "The algorithm may overshoot the minimum and diverge, causing the loss to increase rather than decrease.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "learning-rate",
      "divergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 282,
    "chapter": 6,
    "section": "6.5",
    "question": "What happens if the learning rate is too small?",
    "answer": "Training converges very slowly and may get stuck in a poor local minimum because the steps are too small to escape.",
    "page": 92,
    "difficulty": "easy",
    "tags": [
      "learning-rate",
      "convergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 283,
    "chapter": 6,
    "section": "6.2.1",
    "question": "What is the alternative interpretation of SGD at each iteration?",
    "answer": "SGD performs deterministic gradient descent on a constantly changing loss function, since each batch defines a different loss. However, the expected loss and gradients remain the same as for full gradient descent.",
    "page": 99,
    "difficulty": "hard",
    "tags": [
      "SGD",
      "interpretation"
    ],
    "equation": null,
    "figure": "Figure 6.6"
  },
  {
    "id": 284,
    "chapter": 6,
    "section": "6.3",
    "question": "What is the momentum update formula?",
    "answer": "mₜ₊₁ ← β·mₜ + (1-β)·Σᵢ∈Bₜ ∂ℓᵢ/∂φ, then φₜ₊₁ ← φₜ - α·mₜ₊₁",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "momentum",
      "formula"
    ],
    "equation": "m_{t+1} \\leftarrow \\beta \\cdot m_t + (1-\\beta)\\sum_{i\\in B_t}\\frac{\\partial \\ell_i}{\\partial \\phi}; \\quad \\phi_{t+1} \\leftarrow \\phi_t - \\alpha \\cdot m_{t+1}",
    "figure": null
  },
  {
    "id": 285,
    "chapter": 6,
    "section": "6.1.1",
    "question": "How can the gradient of the total loss be decomposed?",
    "answer": "The gradient of the total loss is the sum of the gradients of individual contributions: ∂L/∂φ = Σᵢ ∂ℓᵢ/∂φ, where ℓᵢ is the loss from the i-th training example.",
    "page": 94,
    "difficulty": "medium",
    "tags": [
      "gradient",
      "decomposition"
    ],
    "equation": "\\frac{\\partial L}{\\partial \\phi} = \\sum_{i=1}^{I} \\frac{\\partial \\ell_i}{\\partial \\phi}",
    "figure": null
  },
  {
    "id": 286,
    "chapter": 6,
    "section": "6.2.2",
    "question": "Why does SGD reduce the chance of getting stuck at saddle points?",
    "answer": "It is likely that at least some of the possible batches will have a significant gradient at any point on the loss function, even near saddle points.",
    "page": 100,
    "difficulty": "medium",
    "tags": [
      "SGD",
      "saddle-point"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 287,
    "chapter": 6,
    "section": "6.2.2",
    "question": "Why is SGD less computationally expensive per iteration than gradient descent?",
    "answer": "Because it only needs to compute the gradient from a subset (batch) of the training data, rather than the entire dataset.",
    "page": 99,
    "difficulty": "easy",
    "tags": [
      "SGD",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 288,
    "chapter": 6,
    "section": "6.3",
    "question": "Why is the momentum term described as an infinite weighted sum?",
    "answer": "The recursive formulation means each new momentum includes a fraction of the previous momentum, which in turn includes a fraction of its predecessor, creating an exponentially decaying sum over all past gradients.",
    "page": 100,
    "difficulty": "hard",
    "tags": [
      "momentum",
      "exponential-decay"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 289,
    "chapter": 6,
    "section": "6.5",
    "question": "What is the typical training loop sequence?",
    "answer": "1) Forward pass: compute predictions. 2) Compute loss. 3) Backward pass: compute gradients. 4) Update parameters. Repeat for many batches/epochs.",
    "page": 91,
    "difficulty": "easy",
    "tags": [
      "training-loop"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 290,
    "chapter": 6,
    "section": "6.1.2",
    "question": "Why is it challenging to find the global minimum of neural network loss functions?",
    "answer": "Neural network loss functions are non-convex with millions of parameters, making exhaustive search or repeated random restarts impractical. We can find a minimum but cannot tell if it's the global one.",
    "page": 97,
    "difficulty": "medium",
    "tags": [
      "non-convex",
      "global-minimum"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 291,
    "chapter": 7,
    "section": "7.1",
    "question": "What is the backpropagation algorithm?",
    "answer": "An efficient algorithm to compute the gradients of the loss with respect to every parameter in the network by working backwards from the output layer to the input layer using the chain rule.",
    "page": 103,
    "difficulty": "easy",
    "tags": [
      "backpropagation",
      "gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 292,
    "chapter": 7,
    "section": "7.1",
    "question": "What mathematical principle underlies backpropagation?",
    "answer": "The chain rule of calculus, which allows computing derivatives of composite functions by multiplying the derivatives of their constituent parts.",
    "page": 103,
    "difficulty": "easy",
    "tags": [
      "chain-rule",
      "backpropagation"
    ],
    "equation": "\\frac{\\partial f}{\\partial x} = \\frac{\\partial f}{\\partial g} \\cdot \\frac{\\partial g}{\\partial x}",
    "figure": null
  },
  {
    "id": 293,
    "chapter": 7,
    "section": "7.2",
    "question": "What is the forward pass in neural network training?",
    "answer": "The computation of the network output from input to output, passing data through each layer sequentially and storing intermediate activations needed for gradient computation.",
    "page": 104,
    "difficulty": "easy",
    "tags": [
      "forward-pass",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 294,
    "chapter": 7,
    "section": "7.2",
    "question": "What is the backward pass (backpropagation)?",
    "answer": "Starting from the loss, computing gradients layer by layer in reverse order using the chain rule, utilizing the intermediate values stored during the forward pass.",
    "page": 104,
    "difficulty": "easy",
    "tags": [
      "backward-pass",
      "backpropagation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 295,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the vanishing gradient problem?",
    "answer": "When gradients become exponentially small as they propagate back through many layers, making it nearly impossible for early layers to learn. This occurs when the derivatives at each layer are less than one.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "vanishing-gradients",
      "deep-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 296,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the exploding gradient problem?",
    "answer": "When gradients become exponentially large as they propagate back through many layers, causing unstable updates. This occurs when the derivatives at each layer are greater than one.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "exploding-gradients",
      "deep-networks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 297,
    "chapter": 7,
    "section": "7.3",
    "question": "Why do vanishing/exploding gradients particularly affect deep networks?",
    "answer": "Because gradients are products of many terms (one per layer). If each term is slightly less than 1, the product approaches 0 exponentially. If slightly greater than 1, it grows exponentially.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "vanishing-gradients",
      "exploding-gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 298,
    "chapter": 7,
    "section": "7.4",
    "question": "Why is parameter initialization important in neural networks?",
    "answer": "Poor initialization can lead to vanishing/exploding gradients from the start, making training fail. Good initialization keeps activations and gradients in reasonable ranges across all layers.",
    "page": 108,
    "difficulty": "medium",
    "tags": [
      "initialization",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 299,
    "chapter": 7,
    "section": "7.4",
    "question": "What happens if all weights in a neural network are initialized to zero?",
    "answer": "All hidden units would compute the same function, receive the same gradients, and remain identical throughout training. The network cannot learn different features.",
    "page": 108,
    "difficulty": "medium",
    "tags": [
      "initialization",
      "symmetry-breaking"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 300,
    "chapter": 7,
    "section": "7.4",
    "question": "Why should weights be initialized with random values?",
    "answer": "To break the symmetry between hidden units. If all weights start the same, all units compute the same function and receive identical gradients, preventing the network from learning distinct features.",
    "page": 108,
    "difficulty": "easy",
    "tags": [
      "initialization",
      "symmetry-breaking"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 301,
    "chapter": 7,
    "section": "7.5",
    "question": "What is Xavier (Glorot) initialization?",
    "answer": "Initialize weights from a distribution with variance 2/(nᵢₙ + nₒᵤₜ), where nᵢₙ and nₒᵤₜ are the number of input and output units. Designed for sigmoid/tanh activations.",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "xavier-initialization",
      "glorot"
    ],
    "equation": "\\text{Var}[w] = \\frac{2}{n_{in} + n_{out}}",
    "figure": null
  },
  {
    "id": 302,
    "chapter": 7,
    "section": "7.5",
    "question": "What is He initialization?",
    "answer": "Initialize weights from a distribution with variance 2/nᵢₙ, where nᵢₙ is the number of input units. Designed for ReLU activation functions.",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "he-initialization",
      "relu"
    ],
    "equation": "\\text{Var}[w] = \\frac{2}{n_{in}}",
    "figure": null
  },
  {
    "id": 303,
    "chapter": 7,
    "section": "7.5",
    "question": "Why does He initialization use a different variance than Xavier initialization?",
    "answer": "ReLU sets approximately half the activations to zero, effectively halving the variance at each layer. He initialization compensates by doubling the initial variance.",
    "page": 109,
    "difficulty": "hard",
    "tags": [
      "he-initialization",
      "relu"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 304,
    "chapter": 7,
    "section": "7.3",
    "question": "How does the choice of activation function affect gradient flow?",
    "answer": "Sigmoid/tanh can saturate (derivatives near zero) for large inputs, worsening vanishing gradients. ReLU has a constant derivative of 1 for positive inputs, helping gradient flow.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "activation-functions",
      "gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 305,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the dead ReLU problem?",
    "answer": "When a ReLU unit's input becomes negative, its output and gradient are both zero. The unit may never activate again, effectively dying. This can happen with large learning rates.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "relu",
      "dead-neurons"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 306,
    "chapter": 7,
    "section": "7.3",
    "question": "How does Leaky ReLU address the dead ReLU problem?",
    "answer": "Instead of outputting 0 for negative inputs, Leaky ReLU outputs a small negative value (e.g., 0.01x), ensuring a small gradient always flows and units can recover.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "leaky-relu",
      "activation"
    ],
    "equation": "\\text{LeakyReLU}(x) = \\max(0.01x, x)",
    "figure": null
  },
  {
    "id": 307,
    "chapter": 7,
    "section": "7.2",
    "question": "What is automatic differentiation?",
    "answer": "A technique used by deep learning frameworks to compute exact derivatives automatically by tracking operations during the forward pass and applying the chain rule.",
    "page": 105,
    "difficulty": "medium",
    "tags": [
      "autodiff",
      "backpropagation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 308,
    "chapter": 7,
    "section": "7.2",
    "question": "What is the computational graph?",
    "answer": "A directed acyclic graph representing the sequence of operations in a neural network, where nodes are operations/variables and edges show data flow. Used for automatic differentiation.",
    "page": 105,
    "difficulty": "medium",
    "tags": [
      "computational-graph",
      "autodiff"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 309,
    "chapter": 7,
    "section": "7.3",
    "question": "What is gradient clipping?",
    "answer": "A technique to prevent exploding gradients by scaling down gradients when their norm exceeds a threshold. It ensures gradient magnitudes stay within a reasonable range.",
    "page": 108,
    "difficulty": "medium",
    "tags": [
      "gradient-clipping",
      "exploding-gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 310,
    "chapter": 7,
    "section": "7.5",
    "question": "What is the key insight behind proper weight initialization?",
    "answer": "The variance of activations and gradients should remain approximately constant across layers. This requires the weight variance to be inversely proportional to the layer width.",
    "page": 109,
    "difficulty": "hard",
    "tags": [
      "initialization",
      "variance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 311,
    "chapter": 7,
    "section": "7.1",
    "question": "How does backpropagation compute gradients efficiently?",
    "answer": "By computing and storing intermediate derivatives in a single backward pass, each gradient is computed in O(1) time per parameter. The total cost is proportional to a single forward pass.",
    "page": 103,
    "difficulty": "medium",
    "tags": [
      "backpropagation",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 312,
    "chapter": 7,
    "section": "7.2",
    "question": "What values must be stored during the forward pass for backpropagation?",
    "answer": "The pre-activation values and post-activation values (hidden unit activations) at each layer, as these are needed to compute the gradients during the backward pass.",
    "page": 104,
    "difficulty": "medium",
    "tags": [
      "forward-pass",
      "activations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 313,
    "chapter": 7,
    "section": "7.5",
    "question": "How are biases typically initialized?",
    "answer": "Biases are typically initialized to zero. The symmetry breaking is handled by the random weight initialization.",
    "page": 109,
    "difficulty": "easy",
    "tags": [
      "initialization",
      "bias"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 314,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the sigmoid saturation problem?",
    "answer": "For large positive or negative inputs, the sigmoid function outputs values near 0 or 1 where the derivative is nearly zero. This causes gradients to vanish during backpropagation.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "sigmoid",
      "saturation",
      "vanishing-gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 315,
    "chapter": 7,
    "section": "7.2",
    "question": "What is the chain rule for a composite function f(g(h(x)))?",
    "answer": "df/dx = (df/dg)·(dg/dh)·(dh/dx). Each derivative is evaluated at the corresponding intermediate value.",
    "page": 103,
    "difficulty": "medium",
    "tags": [
      "chain-rule",
      "calculus"
    ],
    "equation": "\\frac{df}{dx} = \\frac{df}{dg} \\cdot \\frac{dg}{dh} \\cdot \\frac{dh}{dx}",
    "figure": null
  },
  {
    "id": 316,
    "chapter": 7,
    "section": "7.4",
    "question": "What is the goal of weight initialization in terms of variance?",
    "answer": "To ensure that the variance of activations and gradients neither grows nor shrinks as we go through the layers, maintaining stable signal propagation in both forward and backward passes.",
    "page": 108,
    "difficulty": "hard",
    "tags": [
      "initialization",
      "variance-preservation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 317,
    "chapter": 7,
    "section": "7.5",
    "question": "When should you use Xavier initialization vs. He initialization?",
    "answer": "Xavier initialization for sigmoid or tanh activations (symmetric around zero). He initialization for ReLU activations (which zero out half the outputs).",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "xavier",
      "he-initialization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 318,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the gradient of the ReLU function?",
    "answer": "The gradient is 1 for positive inputs and 0 for negative inputs. It is undefined at exactly 0 but typically set to 0 or 1 in practice.",
    "page": 107,
    "difficulty": "easy",
    "tags": [
      "relu",
      "gradient"
    ],
    "equation": "\\frac{\\partial}{\\partial z}\\text{ReLU}(z) = \\begin{cases} 1 & z > 0 \\\\ 0 & z \\leq 0 \\end{cases}",
    "figure": null
  },
  {
    "id": 319,
    "chapter": 7,
    "section": "7.1",
    "question": "What is the time complexity of backpropagation relative to the forward pass?",
    "answer": "Approximately twice the cost of a forward pass - one forward pass to compute activations and one backward pass to compute gradients.",
    "page": 103,
    "difficulty": "medium",
    "tags": [
      "backpropagation",
      "complexity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 320,
    "chapter": 7,
    "section": "7.5",
    "question": "What distribution is typically used for weight initialization?",
    "answer": "Either a normal (Gaussian) distribution or a uniform distribution, with the variance chosen according to Xavier or He initialization rules.",
    "page": 109,
    "difficulty": "easy",
    "tags": [
      "initialization",
      "distribution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 321,
    "chapter": 7,
    "section": "7.3",
    "question": "In a K-layer network with sigmoid activation, what happens to the gradient magnitude?",
    "answer": "If the maximum derivative of sigmoid is 0.25 and weights are ~1, the gradient shrinks by a factor of ~0.25 per layer. After K layers, it's scaled by ~0.25^K, quickly approaching zero.",
    "page": 107,
    "difficulty": "hard",
    "tags": [
      "vanishing-gradients",
      "sigmoid"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 322,
    "chapter": 7,
    "section": "7.2",
    "question": "What is the derivative of the loss with respect to the weights in a single layer?",
    "answer": "Using the chain rule: ∂L/∂W = (∂L/∂output) · (∂output/∂W), where ∂output/∂W depends on the input to that layer.",
    "page": 104,
    "difficulty": "medium",
    "tags": [
      "backpropagation",
      "weight-gradient"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 323,
    "chapter": 7,
    "section": "7.3",
    "question": "How does batch normalization help with vanishing/exploding gradients?",
    "answer": "By normalizing the activations at each layer to have zero mean and unit variance, it prevents the accumulation of scaling effects that cause gradients to vanish or explode.",
    "page": 108,
    "difficulty": "medium",
    "tags": [
      "batch-normalization",
      "gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 324,
    "chapter": 7,
    "section": "7.4",
    "question": "What is the impact of initialization scale on training?",
    "answer": "Too large: activations saturate and gradients explode. Too small: activations collapse to zero and gradients vanish. Proper scale maintains stable activation magnitudes.",
    "page": 108,
    "difficulty": "medium",
    "tags": [
      "initialization",
      "scale"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 325,
    "chapter": 7,
    "section": "7.2",
    "question": "What is reverse-mode automatic differentiation?",
    "answer": "Computing derivatives by propagating gradients backward from outputs to inputs, which is efficient when there are many inputs but few outputs (as in neural networks with scalar loss).",
    "page": 105,
    "difficulty": "hard",
    "tags": [
      "autodiff",
      "reverse-mode"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 326,
    "chapter": 7,
    "section": "7.5",
    "question": "For a layer with 256 input units using ReLU, what should the weight variance be?",
    "answer": "Using He initialization: Var[w] = 2/256 = 0.0078. So weights should be drawn from N(0, 0.0078) or equivalent uniform distribution.",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "he-initialization",
      "example"
    ],
    "equation": "\\text{Var}[w] = \\frac{2}{256} \\approx 0.0078",
    "figure": null
  },
  {
    "id": 327,
    "chapter": 7,
    "section": "7.3",
    "question": "Why is ReLU preferred over sigmoid for deep networks?",
    "answer": "ReLU does not saturate for positive inputs (gradient = 1), which helps prevent vanishing gradients. It's also computationally simpler than sigmoid.",
    "page": 107,
    "difficulty": "easy",
    "tags": [
      "relu",
      "sigmoid",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 328,
    "chapter": 7,
    "section": "7.1",
    "question": "What would happen if we computed gradients without the chain rule?",
    "answer": "We would need to compute finite differences for each parameter individually, requiring a forward pass per parameter. For millions of parameters, this would be prohibitively expensive.",
    "page": 103,
    "difficulty": "medium",
    "tags": [
      "chain-rule",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 329,
    "chapter": 7,
    "section": "7.4",
    "question": "What is the connection between initialization and network depth?",
    "answer": "As networks get deeper, the effect of initialization compounds across layers. Even small deviations from proper initialization can lead to exponential growth or decay of activations/gradients.",
    "page": 108,
    "difficulty": "hard",
    "tags": [
      "initialization",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 330,
    "chapter": 7,
    "section": "7.5",
    "question": "How does Xavier initialization derive its variance formula?",
    "answer": "By requiring that the variance of outputs equals the variance of inputs at each layer. For a layer y = Wx with n_in inputs: Var[y] = n_in·Var[w]·Var[x]. Setting Var[y] = Var[x] gives Var[w] = 1/n_in. Xavier uses 2/(n_in+n_out) as a compromise.",
    "page": 109,
    "difficulty": "hard",
    "tags": [
      "xavier",
      "derivation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 331,
    "chapter": 7,
    "section": "7.3",
    "question": "What activation functions help mitigate the vanishing gradient problem?",
    "answer": "ReLU, Leaky ReLU, ELU, and GELU. These all maintain a non-zero gradient for a wider range of inputs compared to sigmoid and tanh.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "activation-functions",
      "vanishing-gradients"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 332,
    "chapter": 7,
    "section": "7.2",
    "question": "In backpropagation, how are gradients computed for shared weights?",
    "answer": "The gradients for each usage of the shared weight are computed separately and then summed together.",
    "page": 105,
    "difficulty": "hard",
    "tags": [
      "backpropagation",
      "weight-sharing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 333,
    "chapter": 7,
    "section": "7.5",
    "question": "What is the fan-in and fan-out of a layer?",
    "answer": "Fan-in (n_in) is the number of input connections to each unit. Fan-out (n_out) is the number of output connections from each unit. These determine proper initialization variance.",
    "page": 109,
    "difficulty": "easy",
    "tags": [
      "fan-in",
      "fan-out",
      "initialization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 334,
    "chapter": 7,
    "section": "7.3",
    "question": "True or False: Vanishing gradients only affect recurrent neural networks.",
    "answer": "False. Vanishing gradients affect any deep network, though they are particularly problematic in RNNs due to long sequences. They occur in deep feedforward networks too.",
    "page": 107,
    "difficulty": "easy",
    "tags": [
      "vanishing-gradients",
      "true-false"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 335,
    "chapter": 7,
    "section": "7.5",
    "question": "How does the number of layers affect the choice of initialization?",
    "answer": "Deeper networks require more careful initialization because small errors compound across layers. Techniques like He initialization become more critical for very deep networks.",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "initialization",
      "depth"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 336,
    "chapter": 7,
    "section": "7.2",
    "question": "What is forward-mode automatic differentiation?",
    "answer": "Computing derivatives by propagating tangent vectors forward from inputs to outputs. Efficient when there are few inputs but many outputs, opposite to the neural network case.",
    "page": 105,
    "difficulty": "hard",
    "tags": [
      "autodiff",
      "forward-mode"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 337,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the gradient of the tanh function?",
    "answer": "The derivative of tanh(z) is 1 - tanh²(z). This equals 1 at z=0 and approaches 0 for large |z|, causing saturation.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "tanh",
      "gradient"
    ],
    "equation": "\\frac{\\partial}{\\partial z}\\tanh(z) = 1 - \\tanh^2(z)",
    "figure": null
  },
  {
    "id": 338,
    "chapter": 7,
    "section": "7.3",
    "question": "What is the maximum value of the sigmoid derivative?",
    "answer": "The maximum derivative of the sigmoid function is 0.25, occurring at z=0. Since it's always ≤ 0.25, gradients shrink when multiplied by it.",
    "page": 107,
    "difficulty": "medium",
    "tags": [
      "sigmoid",
      "derivative"
    ],
    "equation": "\\sigma'(z) = \\sigma(z)(1-\\sigma(z)) \\leq 0.25",
    "figure": null
  },
  {
    "id": 339,
    "chapter": 7,
    "section": "7.4",
    "question": "What is the lottery ticket hypothesis related to initialization?",
    "answer": "The hypothesis that randomly initialized networks contain subnetworks (winning tickets) that, when trained in isolation with their original initialization, can match the full network's performance.",
    "page": 110,
    "difficulty": "hard",
    "tags": [
      "lottery-ticket",
      "initialization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 340,
    "chapter": 7,
    "section": "7.5",
    "question": "Why is proper initialization especially important for networks without batch normalization?",
    "answer": "Without batch normalization, there is no mechanism to correct activation magnitudes during training. Poor initialization leads to permanently bad gradient flow.",
    "page": 109,
    "difficulty": "medium",
    "tags": [
      "initialization",
      "batch-normalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 341,
    "chapter": 8,
    "section": "8.1",
    "question": "What is the training error?",
    "answer": "The error of the model measured on the same data used for training. Low training error does not guarantee good performance on new unseen data.",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "training-error",
      "performance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 342,
    "chapter": 8,
    "section": "8.1",
    "question": "What is the test error?",
    "answer": "The error measured on a held-out dataset that was not used during training. This estimates how well the model will perform on new unseen data (generalization).",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "test-error",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 343,
    "chapter": 8,
    "section": "8.1",
    "question": "What is generalization?",
    "answer": "The ability of a model to perform well on new, previously unseen data. A model that generalizes well has similar performance on training and test data.",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 344,
    "chapter": 8,
    "section": "8.1",
    "question": "What is overfitting?",
    "answer": "When a model performs well on training data but poorly on test data. The model has memorized the training examples rather than learning the underlying pattern.",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "overfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 345,
    "chapter": 8,
    "section": "8.1",
    "question": "What is underfitting?",
    "answer": "When a model performs poorly on both training and test data. The model is too simple to capture the underlying pattern in the data.",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "underfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 346,
    "chapter": 8,
    "section": "8.2",
    "question": "What is the bias-variance tradeoff?",
    "answer": "Models with too few parameters have high bias (underfitting) and low variance. Models with too many parameters have low bias but high variance (overfitting). The optimal model balances both.",
    "page": 114,
    "difficulty": "medium",
    "tags": [
      "bias-variance",
      "tradeoff"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 347,
    "chapter": 8,
    "section": "8.2",
    "question": "What is bias in the bias-variance decomposition?",
    "answer": "The difference between the expected prediction of the model and the true value. High bias means the model consistently misses the target (systematic error).",
    "page": 114,
    "difficulty": "medium",
    "tags": [
      "bias",
      "bias-variance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 348,
    "chapter": 8,
    "section": "8.2",
    "question": "What is variance in the bias-variance decomposition?",
    "answer": "The variability of the model's predictions for a given input across different training sets. High variance means the model is very sensitive to the specific training data used.",
    "page": 114,
    "difficulty": "medium",
    "tags": [
      "variance",
      "bias-variance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 349,
    "chapter": 8,
    "section": "8.2",
    "question": "How do bias and variance relate to model complexity?",
    "answer": "As model complexity increases, bias typically decreases (better fit to data) but variance increases (more sensitive to training data). Total error = bias² + variance + noise.",
    "page": 114,
    "difficulty": "medium",
    "tags": [
      "bias-variance",
      "complexity"
    ],
    "equation": "\\text{Error} = \\text{Bias}^2 + \\text{Variance} + \\text{Noise}",
    "figure": null
  },
  {
    "id": 350,
    "chapter": 8,
    "section": "8.3",
    "question": "What is cross-validation?",
    "answer": "A technique to estimate model performance by dividing data into K folds, training on K-1 folds and testing on the remaining fold, repeated K times.",
    "page": 116,
    "difficulty": "medium",
    "tags": [
      "cross-validation",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 351,
    "chapter": 8,
    "section": "8.3",
    "question": "What is K-fold cross-validation?",
    "answer": "Dividing the dataset into K equal parts (folds). For each fold, train on the remaining K-1 folds and evaluate on that fold. Average the K performance estimates.",
    "page": 116,
    "difficulty": "medium",
    "tags": [
      "k-fold",
      "cross-validation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 352,
    "chapter": 8,
    "section": "8.3",
    "question": "What is leave-one-out cross-validation?",
    "answer": "A special case of K-fold cross-validation where K equals the number of data points. Each training uses all data except one point, which serves as the test.",
    "page": 116,
    "difficulty": "medium",
    "tags": [
      "leave-one-out",
      "cross-validation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 353,
    "chapter": 8,
    "section": "8.3",
    "question": "Why is cross-validation useful when you have limited data?",
    "answer": "It allows you to use all available data for both training and evaluation. Every data point appears in both training and test sets, giving a more reliable performance estimate.",
    "page": 116,
    "difficulty": "easy",
    "tags": [
      "cross-validation",
      "limited-data"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 354,
    "chapter": 8,
    "section": "8.4",
    "question": "What is the typical split of data for training, validation, and testing?",
    "answer": "Common splits include 60/20/20 or 80/10/10 for training/validation/test. The validation set is used for hyperparameter tuning, and the test set for final evaluation.",
    "page": 117,
    "difficulty": "easy",
    "tags": [
      "data-split",
      "validation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 355,
    "chapter": 8,
    "section": "8.4",
    "question": "What is the purpose of a validation set?",
    "answer": "To tune hyperparameters and make model selection decisions without contaminating the test set. It provides an unbiased estimate during development.",
    "page": 117,
    "difficulty": "easy",
    "tags": [
      "validation-set",
      "hyperparameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 356,
    "chapter": 8,
    "section": "8.4",
    "question": "Why shouldn't you use the test set for hyperparameter tuning?",
    "answer": "If you repeatedly adjust hyperparameters based on test performance, the test set effectively becomes part of training. The final test performance estimate will be overly optimistic.",
    "page": 117,
    "difficulty": "medium",
    "tags": [
      "test-set",
      "hyperparameter-tuning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 357,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What is the double descent phenomenon?",
    "answer": "As model complexity increases past the interpolation threshold (where training error reaches zero), the test error first increases then decreases again, forming a second descent.",
    "page": 118,
    "difficulty": "hard",
    "tags": [
      "double-descent",
      "overparameterization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 358,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What is the interpolation threshold in double descent?",
    "answer": "The point where the model has just enough parameters to perfectly fit (interpolate) the training data. Test error peaks near this threshold.",
    "page": 118,
    "difficulty": "hard",
    "tags": [
      "double-descent",
      "interpolation-threshold"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 359,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What is overparameterization in neural networks?",
    "answer": "When a model has many more parameters than training examples. Surprisingly, overparameterized networks often generalize well, contradicting classical bias-variance theory.",
    "page": 118,
    "difficulty": "medium",
    "tags": [
      "overparameterization",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 360,
    "chapter": 8,
    "section": "8.5",
    "question": "What is a hyperparameter?",
    "answer": "A parameter that is set before training begins and is not learned from the data. Examples include learning rate, batch size, number of layers, and regularization strength.",
    "page": 119,
    "difficulty": "easy",
    "tags": [
      "hyperparameter"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 361,
    "chapter": 8,
    "section": "8.5",
    "question": "Name three common hyperparameters in deep learning.",
    "answer": "Learning rate, batch size, and number of hidden layers/units. Others include dropout rate, weight decay, momentum, and number of training epochs.",
    "page": 119,
    "difficulty": "easy",
    "tags": [
      "hyperparameters",
      "examples"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 362,
    "chapter": 8,
    "section": "8.5",
    "question": "What is grid search for hyperparameter tuning?",
    "answer": "Exhaustively trying all combinations of predefined hyperparameter values. Simple but computationally expensive, especially with many hyperparameters.",
    "page": 119,
    "difficulty": "easy",
    "tags": [
      "grid-search",
      "hyperparameter-tuning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 363,
    "chapter": 8,
    "section": "8.5",
    "question": "What is random search for hyperparameter tuning?",
    "answer": "Randomly sampling hyperparameter combinations from specified distributions. Often more efficient than grid search because it explores more diverse values per parameter.",
    "page": 119,
    "difficulty": "medium",
    "tags": [
      "random-search",
      "hyperparameter-tuning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 364,
    "chapter": 8,
    "section": "8.5",
    "question": "Why is random search often better than grid search?",
    "answer": "In many problems, only a few hyperparameters matter. Grid search wastes many trials evaluating the same values of important parameters. Random search explores more unique values per dimension.",
    "page": 119,
    "difficulty": "medium",
    "tags": [
      "random-search",
      "grid-search"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 365,
    "chapter": 8,
    "section": "8.6",
    "question": "What is a confusion matrix?",
    "answer": "A table showing the counts of true positives, false positives, true negatives, and false negatives for a classification model. Rows typically represent true labels, columns represent predictions.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "confusion-matrix",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 366,
    "chapter": 8,
    "section": "8.6",
    "question": "What is precision in classification?",
    "answer": "The fraction of positive predictions that are actually positive: Precision = TP/(TP+FP). It measures how reliable positive predictions are.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "precision",
      "classification-metrics"
    ],
    "equation": "\\text{Precision} = \\frac{TP}{TP + FP}",
    "figure": null
  },
  {
    "id": 367,
    "chapter": 8,
    "section": "8.6",
    "question": "What is recall (sensitivity) in classification?",
    "answer": "The fraction of actual positives that are correctly identified: Recall = TP/(TP+FN). It measures how well the model finds all positive examples.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "recall",
      "sensitivity"
    ],
    "equation": "\\text{Recall} = \\frac{TP}{TP + FN}",
    "figure": null
  },
  {
    "id": 368,
    "chapter": 8,
    "section": "8.6",
    "question": "What is the F1 score?",
    "answer": "The harmonic mean of precision and recall: F1 = 2·(Precision·Recall)/(Precision+Recall). It provides a single metric that balances both precision and recall.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "f1-score",
      "classification-metrics"
    ],
    "equation": "F_1 = \\frac{2 \\cdot \\text{Precision} \\cdot \\text{Recall}}{\\text{Precision} + \\text{Recall}}",
    "figure": null
  },
  {
    "id": 369,
    "chapter": 8,
    "section": "8.6",
    "question": "What is the ROC curve?",
    "answer": "A plot of the true positive rate (recall) against the false positive rate at various classification thresholds. The area under this curve (AUC) summarizes model performance.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "ROC",
      "AUC"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 370,
    "chapter": 8,
    "section": "8.2",
    "question": "Write the bias-variance decomposition of the expected test error.",
    "answer": "E[(y-ŷ)²] = Bias²[ŷ] + Var[ŷ] + σ², where σ² is the irreducible noise, Bias²[ŷ] is the squared bias, and Var[ŷ] is the variance of the estimator.",
    "page": 114,
    "difficulty": "hard",
    "tags": [
      "bias-variance",
      "decomposition"
    ],
    "equation": "E[(y-\\hat{y})^2] = \\text{Bias}^2[\\hat{y}] + \\text{Var}[\\hat{y}] + \\sigma^2",
    "figure": null
  },
  {
    "id": 371,
    "chapter": 8,
    "section": "8.4.1",
    "question": "How does overparameterization challenge the classical bias-variance tradeoff?",
    "answer": "Classical theory predicts that models with more parameters than data points should overfit badly. But modern deep networks with millions of extra parameters often generalize well, suggesting the classical picture is incomplete.",
    "page": 118,
    "difficulty": "hard",
    "tags": [
      "overparameterization",
      "bias-variance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 372,
    "chapter": 8,
    "section": "8.1",
    "question": "What is the difference between training error and generalization error?",
    "answer": "Training error measures performance on training data. Generalization error (or expected test error) measures expected performance on all possible unseen data from the same distribution.",
    "page": 113,
    "difficulty": "medium",
    "tags": [
      "generalization-error",
      "training-error"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 373,
    "chapter": 8,
    "section": "8.6",
    "question": "What is accuracy in classification?",
    "answer": "The fraction of all predictions that are correct: Accuracy = (TP+TN)/(TP+TN+FP+FN). Can be misleading with imbalanced classes.",
    "page": 120,
    "difficulty": "easy",
    "tags": [
      "accuracy",
      "classification-metrics"
    ],
    "equation": "\\text{Accuracy} = \\frac{TP + TN}{TP + TN + FP + FN}",
    "figure": null
  },
  {
    "id": 374,
    "chapter": 8,
    "section": "8.6",
    "question": "Why is accuracy not always a good metric?",
    "answer": "With imbalanced classes (e.g., 99% negative), a model predicting all negative achieves 99% accuracy but fails to identify any positive examples. Precision, recall, and F1 are more informative.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "accuracy",
      "class-imbalance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 375,
    "chapter": 8,
    "section": "8.2",
    "question": "What is irreducible error (noise)?",
    "answer": "The component of prediction error that cannot be reduced regardless of model quality. It represents the inherent randomness in the data and sets a lower bound on achievable error.",
    "page": 114,
    "difficulty": "medium",
    "tags": [
      "irreducible-error",
      "noise"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 376,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What is the interpolation regime in neural networks?",
    "answer": "The regime where the network has enough capacity to perfectly fit (interpolate) the training data, achieving zero training error.",
    "page": 118,
    "difficulty": "medium",
    "tags": [
      "interpolation",
      "overparameterization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 377,
    "chapter": 8,
    "section": "8.3",
    "question": "What is stratified K-fold cross-validation?",
    "answer": "A variant of K-fold where each fold preserves the same class distribution as the full dataset. Important for imbalanced classification problems.",
    "page": 116,
    "difficulty": "medium",
    "tags": [
      "stratified",
      "cross-validation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 378,
    "chapter": 8,
    "section": "8.6",
    "question": "What is specificity in classification?",
    "answer": "The fraction of actual negatives correctly identified: Specificity = TN/(TN+FP). Also called the true negative rate.",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "specificity",
      "classification-metrics"
    ],
    "equation": "\\text{Specificity} = \\frac{TN}{TN + FP}",
    "figure": null
  },
  {
    "id": 379,
    "chapter": 8,
    "section": "8.5",
    "question": "What is Bayesian hyperparameter optimization?",
    "answer": "Building a probabilistic model of the relationship between hyperparameters and performance, then using this model to choose promising hyperparameter values to try next.",
    "page": 119,
    "difficulty": "hard",
    "tags": [
      "bayesian-optimization",
      "hyperparameters"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 380,
    "chapter": 8,
    "section": "8.6",
    "question": "What is the false positive rate?",
    "answer": "The fraction of actual negatives incorrectly classified as positive: FPR = FP/(FP+TN) = 1 - Specificity.",
    "page": 120,
    "difficulty": "easy",
    "tags": [
      "false-positive-rate",
      "metrics"
    ],
    "equation": "FPR = \\frac{FP}{FP + TN}",
    "figure": null
  },
  {
    "id": 381,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What role does implicit regularization play in overparameterized models?",
    "answer": "SGD and network architecture create an implicit bias toward simpler solutions even without explicit regularization, which helps explain why overparameterized networks generalize.",
    "page": 118,
    "difficulty": "hard",
    "tags": [
      "implicit-regularization",
      "overparameterization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 382,
    "chapter": 8,
    "section": "8.1",
    "question": "How is the generalization gap defined?",
    "answer": "The difference between test error and training error: Generalization gap = Test error - Training error. A large gap indicates overfitting.",
    "page": 113,
    "difficulty": "easy",
    "tags": [
      "generalization-gap",
      "overfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 383,
    "chapter": 8,
    "section": "8.6",
    "question": "What does AUC-ROC of 0.5 indicate?",
    "answer": "A model performing no better than random chance. AUC of 1.0 indicates perfect classification. AUC < 0.5 indicates worse than random (predictions are inversely correlated).",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "AUC",
      "ROC"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 384,
    "chapter": 8,
    "section": "8.2",
    "question": "In the bias-variance tradeoff, what does a very simple model suffer from?",
    "answer": "High bias (underfitting). The model cannot capture the true complexity of the data, leading to systematic errors even with infinite training data.",
    "page": 114,
    "difficulty": "easy",
    "tags": [
      "bias",
      "underfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 385,
    "chapter": 8,
    "section": "8.2",
    "question": "In the bias-variance tradeoff, what does a very complex model suffer from?",
    "answer": "High variance (overfitting). The model fits the noise in the training data and gives very different predictions with different training sets.",
    "page": 114,
    "difficulty": "easy",
    "tags": [
      "variance",
      "overfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 386,
    "chapter": 8,
    "section": "8.5",
    "question": "What is the typical approach to choosing the number of epochs?",
    "answer": "Monitor validation loss during training and stop when it begins to increase (early stopping), or train for a fixed number of epochs and select the model with the lowest validation loss.",
    "page": 119,
    "difficulty": "medium",
    "tags": [
      "epochs",
      "early-stopping"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 387,
    "chapter": 8,
    "section": "8.4.1",
    "question": "What is the relationship between model size and test error in the double descent curve?",
    "answer": "Test error first decreases (underfitting regime), then increases (classical overfitting), then decreases again as the model becomes heavily overparameterized (modern interpolation regime).",
    "page": 118,
    "difficulty": "hard",
    "tags": [
      "double-descent",
      "model-size"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 388,
    "chapter": 8,
    "section": "8.6",
    "question": "What is top-K accuracy in classification?",
    "answer": "The fraction of test examples where the correct class is among the model's top K most confident predictions. Used when there are many classes (e.g., ImageNet uses top-5 accuracy).",
    "page": 120,
    "difficulty": "medium",
    "tags": [
      "top-k-accuracy",
      "classification"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 389,
    "chapter": 8,
    "section": "8.3",
    "question": "What is the advantage of 10-fold over 5-fold cross-validation?",
    "answer": "10-fold uses more training data per fold (90% vs 80%), giving a less biased estimate of performance. However, it's more computationally expensive and has higher variance between folds.",
    "page": 116,
    "difficulty": "medium",
    "tags": [
      "cross-validation",
      "fold-comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 390,
    "chapter": 8,
    "section": "8.1",
    "question": "What is data leakage?",
    "answer": "When information from the test set inadvertently influences training or model selection. This leads to overly optimistic performance estimates that don't reflect real-world performance.",
    "page": 113,
    "difficulty": "medium",
    "tags": [
      "data-leakage",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 391,
    "chapter": 9,
    "section": "9.1",
    "question": "What is regularization in machine learning?",
    "answer": "Any technique that improves model generalization (test performance) beyond what the training data alone would provide. It constrains or modifies the learning process to prevent overfitting.",
    "page": 121,
    "difficulty": "easy",
    "tags": [
      "regularization",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 392,
    "chapter": 9,
    "section": "9.1",
    "question": "Why is regularization needed?",
    "answer": "Because neural networks with many parameters can memorize training data (overfit) rather than learning generalizable patterns. Regularization constrains the model to prefer simpler solutions.",
    "page": 121,
    "difficulty": "easy",
    "tags": [
      "regularization",
      "overfitting"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 393,
    "chapter": 9,
    "section": "9.2",
    "question": "What is implicit regularization?",
    "answer": "Regularization effects that arise naturally from the training procedure (e.g., SGD, architecture choices) rather than from explicit penalties. SGD's noise acts as an implicit regularizer.",
    "page": 122,
    "difficulty": "medium",
    "tags": [
      "implicit-regularization",
      "SGD"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 394,
    "chapter": 9,
    "section": "9.2",
    "question": "How does SGD provide implicit regularization?",
    "answer": "The noise from minibatch sampling tends to push parameters toward flatter minima of the loss landscape. Flat minima are associated with better generalization than sharp minima.",
    "page": 122,
    "difficulty": "hard",
    "tags": [
      "SGD",
      "implicit-regularization",
      "flat-minima"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 395,
    "chapter": 9,
    "section": "9.3",
    "question": "What is explicit regularization?",
    "answer": "Adding a penalty term to the loss function that discourages complex models. The modified loss becomes L'[φ] = L[φ] + λ·R[φ], where R[φ] is the regularization term and λ controls its strength.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "explicit-regularization",
      "penalty"
    ],
    "equation": "L'[\\phi] = L[\\phi] + \\lambda R[\\phi]",
    "figure": null
  },
  {
    "id": 396,
    "chapter": 9,
    "section": "9.3",
    "question": "What is L2 regularization (weight decay)?",
    "answer": "A regularization technique that adds the sum of squared weights to the loss: R[φ] = Σφᵢ². This penalizes large weight values and encourages smoother functions.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "L2-regularization",
      "weight-decay"
    ],
    "equation": "R[\\phi] = \\sum_i \\phi_i^2",
    "figure": null
  },
  {
    "id": 397,
    "chapter": 9,
    "section": "9.3",
    "question": "What is L1 regularization?",
    "answer": "Adding the sum of absolute weight values to the loss: R[φ] = Σ|φᵢ|. This encourages sparsity - many weights become exactly zero, effectively performing feature selection.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "L1-regularization",
      "sparsity"
    ],
    "equation": "R[\\phi] = \\sum_i |\\phi_i|",
    "figure": null
  },
  {
    "id": 398,
    "chapter": 9,
    "section": "9.3",
    "question": "What is the difference between L1 and L2 regularization?",
    "answer": "L1 drives weights to exactly zero (sparse solutions, feature selection). L2 drives weights toward zero but rarely exactly zero (small but non-zero weights). L2 penalizes large weights more.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "L1",
      "L2",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 399,
    "chapter": 9,
    "section": "9.3",
    "question": "What is the regularization coefficient λ?",
    "answer": "A hyperparameter that controls the strength of regularization. Larger λ means more regularization (simpler model). λ=0 means no regularization.",
    "page": 123,
    "difficulty": "easy",
    "tags": [
      "regularization",
      "lambda"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 400,
    "chapter": 9,
    "section": "9.3",
    "question": "Why is L2 regularization also called weight decay?",
    "answer": "Because in gradient descent, L2 regularization is equivalent to multiplying each weight by a factor slightly less than 1 at each step, causing weights to 'decay' toward zero.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "weight-decay",
      "L2"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 401,
    "chapter": 9,
    "section": "9.4",
    "question": "What is dropout?",
    "answer": "A regularization technique where random hidden units are set to zero during training with probability p (typically 0.5). At test time, all units are active but outputs are scaled by (1-p).",
    "page": 124,
    "difficulty": "medium",
    "tags": [
      "dropout",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 402,
    "chapter": 9,
    "section": "9.4",
    "question": "How does dropout prevent overfitting?",
    "answer": "By randomly disabling units, dropout prevents co-adaptation of features. The network must learn redundant representations and cannot rely on any single unit, promoting robustness.",
    "page": 124,
    "difficulty": "medium",
    "tags": [
      "dropout",
      "co-adaptation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 403,
    "chapter": 9,
    "section": "9.4",
    "question": "What is inverted dropout?",
    "answer": "During training, the outputs of surviving units are scaled up by 1/(1-p) instead of scaling down at test time. This is more practical as it keeps the test-time computation unchanged.",
    "page": 124,
    "difficulty": "medium",
    "tags": [
      "inverted-dropout"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 404,
    "chapter": 9,
    "section": "9.4",
    "question": "Why is dropout sometimes described as training an ensemble of models?",
    "answer": "Each minibatch sees a different random subset of units, effectively creating a different sub-network. At test time, using all units with scaled weights approximates averaging over all these sub-networks.",
    "page": 124,
    "difficulty": "hard",
    "tags": [
      "dropout",
      "ensemble"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 405,
    "chapter": 9,
    "section": "9.5",
    "question": "What is early stopping?",
    "answer": "Stopping training when validation loss starts to increase, even if training loss is still decreasing. This prevents the model from memorizing training data.",
    "page": 125,
    "difficulty": "easy",
    "tags": [
      "early-stopping",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 406,
    "chapter": 9,
    "section": "9.5",
    "question": "How does early stopping act as regularization?",
    "answer": "It limits the effective model complexity by restricting the number of optimization steps. Models early in training are closer to the initialized (simpler) state than fully trained models.",
    "page": 125,
    "difficulty": "medium",
    "tags": [
      "early-stopping",
      "complexity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 407,
    "chapter": 9,
    "section": "9.6",
    "question": "What is data augmentation?",
    "answer": "Artificially increasing the training dataset by applying label-preserving transformations to existing data. For images: rotations, flips, crops, color jittering, etc.",
    "page": 126,
    "difficulty": "easy",
    "tags": [
      "data-augmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 408,
    "chapter": 9,
    "section": "9.6",
    "question": "Why is data augmentation effective as regularization?",
    "answer": "It exposes the model to more variation in the input, making it harder to memorize specific training examples. The model must learn features invariant to the applied transformations.",
    "page": 126,
    "difficulty": "medium",
    "tags": [
      "data-augmentation",
      "invariance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 409,
    "chapter": 9,
    "section": "9.6",
    "question": "Name five common data augmentation techniques for images.",
    "answer": "1) Random horizontal flips. 2) Random crops. 3) Color jittering (brightness, contrast). 4) Random rotations. 5) Random scaling/resizing.",
    "page": 126,
    "difficulty": "easy",
    "tags": [
      "data-augmentation",
      "images"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 410,
    "chapter": 9,
    "section": "9.7",
    "question": "What is label smoothing?",
    "answer": "Instead of using hard labels (0 or 1), using soft labels like 0.1/K for wrong classes and 1-0.1+0.1/K for the correct class. This prevents the model from becoming overconfident.",
    "page": 127,
    "difficulty": "medium",
    "tags": [
      "label-smoothing",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 411,
    "chapter": 9,
    "section": "9.7",
    "question": "Why does label smoothing help generalization?",
    "answer": "It prevents the model from assigning extreme probabilities (very close to 0 or 1), which requires very large logits. This implicit constraint on logit magnitude acts as regularization.",
    "page": 127,
    "difficulty": "hard",
    "tags": [
      "label-smoothing",
      "logits"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 412,
    "chapter": 9,
    "section": "9.8",
    "question": "What is transfer learning?",
    "answer": "Using a model pre-trained on a large dataset (e.g., ImageNet) as the starting point for training on a smaller target dataset. The pre-trained features provide a good initialization.",
    "page": 128,
    "difficulty": "easy",
    "tags": [
      "transfer-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 413,
    "chapter": 9,
    "section": "9.8",
    "question": "How does transfer learning work in practice?",
    "answer": "1) Take a model pre-trained on a large dataset. 2) Replace the final layer(s) for the new task. 3) Fine-tune with a small learning rate on the target dataset, optionally freezing early layers.",
    "page": 128,
    "difficulty": "medium",
    "tags": [
      "transfer-learning",
      "fine-tuning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 414,
    "chapter": 9,
    "section": "9.8",
    "question": "Why does transfer learning work?",
    "answer": "Early layers learn general features (edges, textures) that are useful across tasks. Later layers learn task-specific features. By reusing general features, less target data is needed.",
    "page": 128,
    "difficulty": "medium",
    "tags": [
      "transfer-learning",
      "feature-reuse"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 415,
    "chapter": 9,
    "section": "9.3",
    "question": "What effect does L2 regularization have on weight values?",
    "answer": "It encourages weights to be small. The loss has an additional term proportional to the squared magnitude of each weight, penalizing large values more severely.",
    "page": 123,
    "difficulty": "easy",
    "tags": [
      "L2-regularization",
      "weights"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 416,
    "chapter": 9,
    "section": "9.4",
    "question": "What is the typical dropout rate for hidden layers?",
    "answer": "0.5 (50% of units are dropped) for hidden layers, and a smaller rate like 0.2 for the input layer.",
    "page": 124,
    "difficulty": "easy",
    "tags": [
      "dropout",
      "rate"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 417,
    "chapter": 9,
    "section": "9.6",
    "question": "What is Mixup as a data augmentation technique?",
    "answer": "Creating new training examples by taking weighted linear combinations of pairs of training examples and their labels: x̃ = λxᵢ + (1-λ)xⱼ, ỹ = λyᵢ + (1-λ)yⱼ.",
    "page": 126,
    "difficulty": "hard",
    "tags": [
      "mixup",
      "data-augmentation"
    ],
    "equation": "\\tilde{x} = \\lambda x_i + (1-\\lambda)x_j",
    "figure": null
  },
  {
    "id": 418,
    "chapter": 9,
    "section": "9.6",
    "question": "What is CutMix?",
    "answer": "A data augmentation technique that cuts a rectangular region from one training image and pastes it onto another, mixing the labels proportionally to the area of the regions.",
    "page": 126,
    "difficulty": "hard",
    "tags": [
      "cutmix",
      "data-augmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 419,
    "chapter": 9,
    "section": "9.2",
    "question": "What is the relationship between batch size and generalization in SGD?",
    "answer": "Smaller batch sizes introduce more noise, providing stronger implicit regularization. Large batch sizes can lead to sharper minima and worse generalization without other interventions.",
    "page": 122,
    "difficulty": "hard",
    "tags": [
      "batch-size",
      "generalization",
      "SGD"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 420,
    "chapter": 9,
    "section": "9.5",
    "question": "What is patience in early stopping?",
    "answer": "The number of epochs to wait after the validation loss stops improving before stopping training. Allows the model to potentially recover from temporary validation loss increases.",
    "page": 125,
    "difficulty": "medium",
    "tags": [
      "early-stopping",
      "patience"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 421,
    "chapter": 9,
    "section": "9.8",
    "question": "What is fine-tuning vs. feature extraction in transfer learning?",
    "answer": "Feature extraction: freeze pre-trained layers and only train the new final layer(s). Fine-tuning: unfreeze some or all pre-trained layers and retrain with a small learning rate.",
    "page": 128,
    "difficulty": "medium",
    "tags": [
      "fine-tuning",
      "feature-extraction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 422,
    "chapter": 9,
    "section": "9.3",
    "question": "How does the gradient update change with L2 regularization?",
    "answer": "The gradient becomes ∂L/∂φᵢ + 2λφᵢ. The extra term 2λφᵢ pushes each weight toward zero, with larger weights being pushed more strongly.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "L2-regularization",
      "gradient"
    ],
    "equation": "\\frac{\\partial L'}{\\partial \\phi_i} = \\frac{\\partial L}{\\partial \\phi_i} + 2\\lambda\\phi_i",
    "figure": null
  },
  {
    "id": 423,
    "chapter": 9,
    "section": "9.1",
    "question": "What is the relationship between regularization and model complexity?",
    "answer": "Regularization reduces effective model complexity, even if the number of parameters stays the same. It constrains the space of possible solutions to favor simpler ones.",
    "page": 121,
    "difficulty": "medium",
    "tags": [
      "regularization",
      "complexity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 424,
    "chapter": 9,
    "section": "9.4",
    "question": "Is dropout used during inference (test time)?",
    "answer": "No, all units are active during inference. The weights are scaled (or inverted dropout was used during training) to account for the fact that more units are active than during training.",
    "page": 124,
    "difficulty": "easy",
    "tags": [
      "dropout",
      "inference"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 425,
    "chapter": 9,
    "section": "9.6",
    "question": "What is RandAugment?",
    "answer": "An automated data augmentation strategy that randomly selects a fixed number of transformations from a predefined set and applies them with a single shared magnitude parameter.",
    "page": 126,
    "difficulty": "hard",
    "tags": [
      "randaugment",
      "data-augmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 426,
    "chapter": 9,
    "section": "9.7",
    "question": "How does label smoothing modify the cross-entropy loss?",
    "answer": "Instead of minimizing -log(p_correct), it minimizes -(1-ε)log(p_correct) - ε/K Σlog(pₖ), encouraging the model to have some probability mass on all classes.",
    "page": 127,
    "difficulty": "hard",
    "tags": [
      "label-smoothing",
      "cross-entropy"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 427,
    "chapter": 9,
    "section": "9.3",
    "question": "What is elastic net regularization?",
    "answer": "A combination of L1 and L2 regularization: R[φ] = α·Σ|φᵢ| + (1-α)·Σφᵢ², where α balances between the two. Combines sparsity of L1 with the stability of L2.",
    "page": 123,
    "difficulty": "hard",
    "tags": [
      "elastic-net",
      "regularization"
    ],
    "equation": "R[\\phi] = \\alpha\\sum|\\phi_i| + (1-\\alpha)\\sum\\phi_i^2",
    "figure": null
  },
  {
    "id": 428,
    "chapter": 9,
    "section": "9.2",
    "question": "What are flat minima and why do they matter?",
    "answer": "Flat minima are regions where the loss function changes slowly. Models at flat minima tend to generalize better because small perturbations (like different test data) cause small changes in loss.",
    "page": 122,
    "difficulty": "hard",
    "tags": [
      "flat-minima",
      "generalization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 429,
    "chapter": 9,
    "section": "9.6",
    "question": "Can data augmentation be applied to non-image data?",
    "answer": "Yes. For text: synonym replacement, back-translation, random insertion. For audio: speed change, pitch shift, noise addition. For tabular: SMOTE, noise injection.",
    "page": 126,
    "difficulty": "medium",
    "tags": [
      "data-augmentation",
      "non-image"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 430,
    "chapter": 9,
    "section": "9.8",
    "question": "When is transfer learning most beneficial?",
    "answer": "When the target dataset is small, when the source and target tasks share similar features, and when the pre-trained model was trained on a large, diverse dataset.",
    "page": 128,
    "difficulty": "medium",
    "tags": [
      "transfer-learning",
      "benefits"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 431,
    "chapter": 9,
    "section": "9.4",
    "question": "Why is dropout less effective in convolutional layers?",
    "answer": "Neighboring pixels are highly correlated, so if a unit drops out, adjacent units carry similar information. Spatial dropout (dropping entire feature maps) is more effective for CNNs.",
    "page": 124,
    "difficulty": "hard",
    "tags": [
      "dropout",
      "convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 432,
    "chapter": 9,
    "section": "9.5",
    "question": "What is the connection between early stopping and L2 regularization?",
    "answer": "For linear models, early stopping with gradient descent is mathematically equivalent to L2 regularization. The number of training steps plays a role analogous to the inverse of λ.",
    "page": 125,
    "difficulty": "hard",
    "tags": [
      "early-stopping",
      "L2",
      "equivalence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 433,
    "chapter": 9,
    "section": "9.1",
    "question": "Name five regularization techniques discussed in the book.",
    "answer": "1) L2 regularization (weight decay). 2) Dropout. 3) Early stopping. 4) Data augmentation. 5) Label smoothing. Others include L1 regularization, batch normalization, and transfer learning.",
    "page": 121,
    "difficulty": "easy",
    "tags": [
      "regularization",
      "techniques"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 434,
    "chapter": 9,
    "section": "9.6",
    "question": "What is the key principle behind data augmentation?",
    "answer": "The transformations must be label-preserving: a flipped cat image is still a cat. Augmentations should reflect realistic variations that the model should be invariant to.",
    "page": 126,
    "difficulty": "medium",
    "tags": [
      "data-augmentation",
      "label-preserving"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 435,
    "chapter": 9,
    "section": "9.3",
    "question": "Are biases typically regularized with L2?",
    "answer": "Usually not. Biases represent offsets and don't contribute to the complexity of the function in the same way as weights. Regularizing biases can hurt performance.",
    "page": 123,
    "difficulty": "medium",
    "tags": [
      "L2-regularization",
      "bias"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 436,
    "chapter": 9,
    "section": "9.4",
    "question": "What is spatial dropout?",
    "answer": "Instead of dropping individual units, entire feature maps (channels) are dropped in convolutional layers. This is more effective because neighboring spatial positions are correlated.",
    "page": 124,
    "difficulty": "medium",
    "tags": [
      "spatial-dropout",
      "convolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 437,
    "chapter": 9,
    "section": "9.8",
    "question": "What is domain adaptation?",
    "answer": "A form of transfer learning where the source and target domains have different data distributions but the same task. Techniques aim to align the feature distributions of both domains.",
    "page": 128,
    "difficulty": "hard",
    "tags": [
      "domain-adaptation",
      "transfer-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 438,
    "chapter": 9,
    "section": "9.6",
    "question": "What is Cutout as a data augmentation technique?",
    "answer": "Randomly masking out a square patch of the input image during training. This forces the model to use information from the entire image rather than relying on a small region.",
    "page": 126,
    "difficulty": "medium",
    "tags": [
      "cutout",
      "data-augmentation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 439,
    "chapter": 9,
    "section": "9.1",
    "question": "What is the difference between regularization and optimization?",
    "answer": "Optimization aims to minimize the training loss (find the best parameters for the training data). Regularization aims to improve test performance, sometimes at the cost of training performance.",
    "page": 121,
    "difficulty": "medium",
    "tags": [
      "regularization",
      "optimization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 440,
    "chapter": 9,
    "section": "9.3",
    "question": "What geometric shape does the L1 constraint form? What about L2?",
    "answer": "L1 constraint forms a diamond (L1 ball). L2 constraint forms a sphere (L2 ball). The diamond shape of L1 has corners on axes, which is why it promotes sparsity (weights exactly zero).",
    "page": 123,
    "difficulty": "hard",
    "tags": [
      "L1",
      "L2",
      "geometry"
    ],
    "equation": null,
    "figure": null
  }
];
