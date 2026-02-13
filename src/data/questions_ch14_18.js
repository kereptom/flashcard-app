export const questionsCh14to18 = [
  {
    "id": 641,
    "chapter": 14,
    "section": "14.1",
    "question": "What is unsupervised learning?",
    "answer": "Learning patterns from data without labeled outputs. The model discovers structure like clusters, latent factors, or density estimates from the input data alone.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "unsupervised-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 642,
    "chapter": 14,
    "section": "14.1",
    "question": "Name three types of unsupervised learning tasks.",
    "answer": "1) Clustering (grouping similar data). 2) Dimensionality reduction (compressing data). 3) Density estimation (modeling data distribution). Also: anomaly detection.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "unsupervised",
      "tasks"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 643,
    "chapter": 14,
    "section": "14.2",
    "question": "What is K-means clustering?",
    "answer": "An algorithm that partitions data into K clusters by iteratively: 1) assigning each point to the nearest centroid, 2) updating centroids as the mean of assigned points.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "k-means",
      "clustering"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 644,
    "chapter": 14,
    "section": "14.2",
    "question": "What are the steps of the K-means algorithm?",
    "answer": "1) Initialize K centroids. 2) Assign each point to nearest centroid. 3) Update centroids as mean of assigned points. 4) Repeat 2-3 until convergence.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "k-means",
      "algorithm"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 645,
    "chapter": 14,
    "section": "14.2",
    "question": "What objective does K-means minimize?",
    "answer": "The sum of squared distances from each point to its assigned centroid: J = Σᵢ Σⱼ rᵢⱼ ||xᵢ - μⱼ||², where rᵢⱼ=1 if point i belongs to cluster j.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "k-means",
      "objective"
    ],
    "equation": "J = \\sum_i \\sum_j r_{ij} \\|x_i - \\mu_j\\|^2",
    "figure": null
  },
  {
    "id": 646,
    "chapter": 14,
    "section": "14.2",
    "question": "What is a limitation of K-means?",
    "answer": "It requires specifying K in advance, is sensitive to initialization, assumes spherical clusters, and only finds local optima.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "k-means",
      "limitations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 647,
    "chapter": 14,
    "section": "14.3",
    "question": "What is the Expectation-Maximization (EM) algorithm?",
    "answer": "An iterative algorithm for maximum likelihood estimation with latent variables. E-step: compute expected latent variables. M-step: maximize likelihood given expectations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "EM-algorithm",
      "latent-variables"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 648,
    "chapter": 14,
    "section": "14.3",
    "question": "How does EM relate to K-means?",
    "answer": "K-means is a special case of EM applied to a Gaussian mixture model with equal covariances and hard assignments (each point belongs to exactly one cluster).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "EM",
      "k-means",
      "relationship"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 649,
    "chapter": 14,
    "section": "14.3",
    "question": "What is a Gaussian Mixture Model (GMM)?",
    "answer": "A probabilistic model that represents data as a mixture of K Gaussian distributions, each with its own mean, covariance, and mixing weight.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "GMM",
      "mixture-model"
    ],
    "equation": "P(x) = \\sum_{k=1}^{K} \\pi_k \\mathcal{N}(x|\\mu_k, \\Sigma_k)",
    "figure": null
  },
  {
    "id": 650,
    "chapter": 14,
    "section": "14.4",
    "question": "What is Principal Component Analysis (PCA)?",
    "answer": "A linear dimensionality reduction technique that finds orthogonal directions (principal components) of maximum variance in the data.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "PCA",
      "dimensionality-reduction"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 651,
    "chapter": 14,
    "section": "14.4",
    "question": "What does PCA optimize?",
    "answer": "It finds the directions that maximize the variance of the projected data, or equivalently minimize the reconstruction error when projecting back.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "PCA",
      "variance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 652,
    "chapter": 14,
    "section": "14.4",
    "question": "How are principal components computed?",
    "answer": "By eigendecomposition of the data covariance matrix. The eigenvectors are the principal components; eigenvalues indicate variance explained.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "PCA",
      "eigendecomposition"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 653,
    "chapter": 14,
    "section": "14.4",
    "question": "What is the scree plot in PCA?",
    "answer": "A plot of eigenvalues (variance explained) vs. component number. The 'elbow' suggests how many components to retain.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "scree-plot",
      "PCA"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 654,
    "chapter": 14,
    "section": "14.5",
    "question": "What is an autoencoder?",
    "answer": "A neural network trained to reconstruct its input through a bottleneck. It consists of an encoder (compresses input) and decoder (reconstructs from compressed representation).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "autoencoder",
      "encoder-decoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 655,
    "chapter": 14,
    "section": "14.5",
    "question": "What is the bottleneck in an autoencoder?",
    "answer": "The hidden layer with fewer dimensions than the input, forcing the network to learn a compressed representation of the data.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "bottleneck",
      "compression"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 656,
    "chapter": 14,
    "section": "14.5",
    "question": "What is the loss function for a standard autoencoder?",
    "answer": "Reconstruction loss: L = ||x - x̂||², where x̂ = decoder(encoder(x)). The network minimizes the difference between input and reconstruction.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "autoencoder",
      "reconstruction-loss"
    ],
    "equation": "L = \\|x - \\hat{x}\\|^2",
    "figure": null
  },
  {
    "id": 657,
    "chapter": 14,
    "section": "14.5",
    "question": "How does an autoencoder relate to PCA?",
    "answer": "A linear autoencoder with MSE loss learns the same subspace as PCA. Nonlinear autoencoders can capture more complex manifold structure.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "autoencoder",
      "PCA",
      "relationship"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 658,
    "chapter": 14,
    "section": "14.5",
    "question": "What is a denoising autoencoder?",
    "answer": "An autoencoder trained to reconstruct clean input from corrupted (noisy) input. This forces it to learn robust features rather than copying.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "denoising-autoencoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 659,
    "chapter": 14,
    "section": "14.5",
    "question": "What is a sparse autoencoder?",
    "answer": "An autoencoder with a sparsity penalty on the hidden layer, encouraging most hidden units to be inactive for any given input.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "sparse-autoencoder",
      "sparsity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 660,
    "chapter": 14,
    "section": "14.6",
    "question": "What is the manifold hypothesis?",
    "answer": "The assumption that high-dimensional real-world data lies on or near a lower-dimensional manifold embedded in the high-dimensional space.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "manifold-hypothesis"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 661,
    "chapter": 14,
    "section": "14.6",
    "question": "Why is the manifold hypothesis important for deep learning?",
    "answer": "It suggests that data has intrinsic low dimensionality, making it possible to learn meaningful compressed representations and generate new data.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "manifold",
      "deep-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 662,
    "chapter": 14,
    "section": "14.4",
    "question": "What percentage of variance does the first principal component capture?",
    "answer": "The maximum possible - it's the direction of largest variance. Subsequent components capture decreasing amounts of remaining variance.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "PCA",
      "variance-explained"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 663,
    "chapter": 14,
    "section": "14.5",
    "question": "What is the latent space of an autoencoder?",
    "answer": "The lower-dimensional space of the bottleneck layer's activations. Each input is encoded as a point in this space.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "latent-space",
      "autoencoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 664,
    "chapter": 14,
    "section": "14.2",
    "question": "What is K-means++ initialization?",
    "answer": "Choosing initial centroids with probability proportional to squared distance from existing centroids. Leads to better and more consistent results.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "k-means++",
      "initialization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 665,
    "chapter": 14,
    "section": "14.3",
    "question": "What is soft clustering?",
    "answer": "Each data point has a probability of belonging to each cluster (partial membership), as in GMMs. Contrast with hard clustering (K-means) where each point belongs to exactly one cluster.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "soft-clustering",
      "GMM"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 666,
    "chapter": 14,
    "section": "14.5",
    "question": "What is a contractive autoencoder?",
    "answer": "An autoencoder with a penalty on the Frobenius norm of the encoder's Jacobian, encouraging the representation to be locally insensitive to input changes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "contractive-autoencoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 667,
    "chapter": 14,
    "section": "14.4",
    "question": "What is the explained variance ratio in PCA?",
    "answer": "The proportion of total variance captured by each principal component: λᵢ/Σλⱼ, where λᵢ is the eigenvalue of the i-th component.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "explained-variance",
      "PCA"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 668,
    "chapter": 14,
    "section": "14.6",
    "question": "What is t-SNE?",
    "answer": "t-distributed Stochastic Neighbor Embedding. A nonlinear dimensionality reduction technique for visualization that preserves local neighborhood structure.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "t-SNE",
      "visualization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 669,
    "chapter": 14,
    "section": "14.2",
    "question": "What is the elbow method for choosing K?",
    "answer": "Plot the K-means objective vs. K. The 'elbow' point where the rate of decrease sharply changes suggests the appropriate number of clusters.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "elbow-method",
      "k-means"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 670,
    "chapter": 14,
    "section": "14.5",
    "question": "Can autoencoders generate new data?",
    "answer": "Standard autoencoders cannot generate meaningful new data because the latent space may not be continuous or well-structured. Variational autoencoders address this.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "autoencoder",
      "generation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 671,
    "chapter": 14,
    "section": "14.3",
    "question": "What is the E-step in EM?",
    "answer": "Computing the expected value of the latent variables given the current parameter estimates. For GMMs: compute the responsibility of each component for each data point.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "E-step",
      "EM"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 672,
    "chapter": 14,
    "section": "14.3",
    "question": "What is the M-step in EM?",
    "answer": "Maximizing the expected complete-data log-likelihood with respect to parameters, treating the expected latent variables from the E-step as given.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "M-step",
      "EM"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 673,
    "chapter": 14,
    "section": "14.4",
    "question": "How many components should you keep in PCA?",
    "answer": "Enough to explain a target percentage of variance (e.g., 95%), determined by the scree plot elbow, or by cross-validation on a downstream task.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "PCA",
      "components"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 674,
    "chapter": 14,
    "section": "14.5",
    "question": "What is representation learning?",
    "answer": "Learning useful features/representations from data automatically, rather than hand-engineering them. Autoencoders and deep networks learn representations.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "representation-learning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 675,
    "chapter": 14,
    "section": "14.6",
    "question": "What is UMAP?",
    "answer": "Uniform Manifold Approximation and Projection. A dimensionality reduction technique that preserves both local and global structure, faster than t-SNE.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "UMAP",
      "visualization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 676,
    "chapter": 14,
    "section": "14.2",
    "question": "Is K-means guaranteed to converge?",
    "answer": "Yes, K-means always converges (the objective decreases monotonically), but it may converge to a local minimum rather than the global optimum.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "k-means",
      "convergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 677,
    "chapter": 14,
    "section": "14.5",
    "question": "What is an overcomplete autoencoder?",
    "answer": "An autoencoder where the hidden layer has MORE dimensions than the input. Without regularization, it can learn the identity function. Needs sparsity or other constraints.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "overcomplete",
      "autoencoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 678,
    "chapter": 14,
    "section": "14.3",
    "question": "What does EM guarantee about the likelihood?",
    "answer": "The likelihood never decreases across iterations. EM converges to a local maximum (or saddle point) of the likelihood function.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "EM",
      "convergence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 679,
    "chapter": 14,
    "section": "14.4",
    "question": "What is the relationship between PCA and SVD?",
    "answer": "PCA can be computed via Singular Value Decomposition of the centered data matrix. The right singular vectors are the principal components.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "PCA",
      "SVD"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 680,
    "chapter": 14,
    "section": "14.5",
    "question": "What is a variational autoencoder in brief?",
    "answer": "An autoencoder that regularizes the latent space to follow a prior distribution (usually Gaussian), enabling meaningful generation by sampling from the latent space.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VAE",
      "preview"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 681,
    "chapter": 15,
    "section": "15.1",
    "question": "What is a Generative Adversarial Network (GAN)?",
    "answer": "A framework with two networks: a generator that creates fake data and a discriminator that distinguishes real from fake. They are trained adversarially.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "GAN",
      "adversarial"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 682,
    "chapter": 15,
    "section": "15.1",
    "question": "What is the generator in a GAN?",
    "answer": "A network that takes random noise z as input and produces synthetic data (e.g., images). Its goal is to fool the discriminator.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "generator",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 683,
    "chapter": 15,
    "section": "15.1",
    "question": "What is the discriminator in a GAN?",
    "answer": "A network that receives both real and generated data and outputs the probability that the input is real. Its goal is to correctly distinguish real from fake.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "discriminator",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 684,
    "chapter": 15,
    "section": "15.1",
    "question": "What is the GAN training objective?",
    "answer": "A minimax game: min_G max_D E[log D(x)] + E[log(1-D(G(z)))]. The discriminator maximizes; the generator minimizes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GAN",
      "objective",
      "minimax"
    ],
    "equation": "\\min_G \\max_D \\mathbb{E}[\\log D(x)] + \\mathbb{E}[\\log(1 - D(G(z)))]",
    "figure": null
  },
  {
    "id": 685,
    "chapter": 15,
    "section": "15.2",
    "question": "How are GANs trained?",
    "answer": "Alternating: 1) Train discriminator on real and fake data to improve classification. 2) Train generator to produce data that fools the updated discriminator.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "GAN",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 686,
    "chapter": 15,
    "section": "15.2",
    "question": "What is mode collapse in GANs?",
    "answer": "When the generator produces only a limited variety of outputs, ignoring the diversity of the real data distribution. It finds a few outputs that fool the discriminator.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "mode-collapse"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 687,
    "chapter": 15,
    "section": "15.2",
    "question": "What is training instability in GANs?",
    "answer": "The adversarial training can oscillate, diverge, or fail to converge. Balancing the generator and discriminator learning rates and architectures is difficult.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "training-instability",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 688,
    "chapter": 15,
    "section": "15.3",
    "question": "What is the Wasserstein GAN (WGAN)?",
    "answer": "A GAN variant that uses the Wasserstein (earth mover's) distance instead of JS divergence, providing smoother gradients and more stable training.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "WGAN",
      "Wasserstein"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 689,
    "chapter": 15,
    "section": "15.3",
    "question": "What is the Lipschitz constraint in WGAN?",
    "answer": "The critic (discriminator) must be a 1-Lipschitz function. Enforced through weight clipping or gradient penalty.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Lipschitz",
      "WGAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 690,
    "chapter": 15,
    "section": "15.3",
    "question": "What is gradient penalty in WGAN-GP?",
    "answer": "Instead of weight clipping, penalizing the gradient norm of the critic on interpolated samples between real and fake data to enforce the Lipschitz constraint.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "gradient-penalty",
      "WGAN-GP"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 691,
    "chapter": 15,
    "section": "15.4",
    "question": "What is progressive growing of GANs?",
    "answer": "Training GANs by starting with low-resolution images and progressively adding layers to generate higher resolutions. This stabilizes training.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "progressive-growing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 692,
    "chapter": 15,
    "section": "15.4",
    "question": "What is StyleGAN?",
    "answer": "A GAN architecture that uses a mapping network and adaptive instance normalization (AdaIN) to control image style at different resolutions.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "StyleGAN",
      "style-control"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 693,
    "chapter": 15,
    "section": "15.4",
    "question": "What is the mapping network in StyleGAN?",
    "answer": "An MLP that transforms the latent code z into an intermediate latent space w, which provides better disentanglement of image attributes.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "mapping-network",
      "StyleGAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 694,
    "chapter": 15,
    "section": "15.5",
    "question": "What is a conditional GAN (cGAN)?",
    "answer": "A GAN where both generator and discriminator receive additional conditioning information (e.g., class label), controlling what type of output is generated.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "conditional-GAN",
      "cGAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 695,
    "chapter": 15,
    "section": "15.5",
    "question": "What is Pix2Pix?",
    "answer": "A conditional GAN for paired image-to-image translation (e.g., sketch→photo, day→night). Uses U-Net generator and PatchGAN discriminator.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "Pix2Pix",
      "image-translation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 696,
    "chapter": 15,
    "section": "15.5",
    "question": "What is CycleGAN?",
    "answer": "A GAN for unpaired image-to-image translation using cycle consistency loss: translating from A→B→A should recover the original image.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "CycleGAN",
      "cycle-consistency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 697,
    "chapter": 15,
    "section": "15.6",
    "question": "What is the Fréchet Inception Distance (FID)?",
    "answer": "A metric for evaluating GAN quality that compares the distribution of generated images to real images in the feature space of an Inception network.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "FID",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 698,
    "chapter": 15,
    "section": "15.6",
    "question": "What does a lower FID score indicate?",
    "answer": "Better quality and diversity of generated images - the generated distribution is closer to the real data distribution.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "FID",
      "quality"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 699,
    "chapter": 15,
    "section": "15.6",
    "question": "What is the Inception Score (IS)?",
    "answer": "A metric that measures both quality (confident predictions) and diversity (varied predictions) of generated images using a pre-trained classifier.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "inception-score",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 700,
    "chapter": 15,
    "section": "15.1",
    "question": "What does the generator learn at the Nash equilibrium?",
    "answer": "The generator produces samples from the true data distribution, and the discriminator outputs 0.5 for all inputs (cannot distinguish real from fake).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Nash-equilibrium",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 701,
    "chapter": 15,
    "section": "15.2",
    "question": "Why is GAN training described as a minimax game?",
    "answer": "The generator minimizes while the discriminator maximizes the same objective. The equilibrium is a saddle point of this two-player game.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "minimax",
      "game-theory"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 702,
    "chapter": 15,
    "section": "15.3",
    "question": "What is spectral normalization?",
    "answer": "Normalizing the weight matrices of the discriminator by their largest singular value to enforce a Lipschitz constraint, stabilizing training.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "spectral-normalization",
      "stability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 703,
    "chapter": 15,
    "section": "15.4",
    "question": "What is adaptive instance normalization (AdaIN)?",
    "answer": "A normalization technique that adjusts the mean and variance of feature maps using parameters derived from style information, used in StyleGAN.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "AdaIN",
      "style-transfer"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 704,
    "chapter": 15,
    "section": "15.5",
    "question": "What is image inpainting with GANs?",
    "answer": "Using a GAN to fill in missing or corrupted regions of an image with plausible content that is consistent with the surrounding context.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "inpainting",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 705,
    "chapter": 15,
    "section": "15.5",
    "question": "What is super-resolution with GANs?",
    "answer": "Using a GAN to generate high-resolution images from low-resolution inputs, creating realistic details that are plausible but not in the original.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "super-resolution",
      "SRGAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 706,
    "chapter": 15,
    "section": "15.1",
    "question": "What is the latent space z in a GAN?",
    "answer": "The space of random noise vectors fed to the generator. Typically sampled from a standard normal distribution. Points in this space correspond to generated images.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "latent-space",
      "GAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 707,
    "chapter": 15,
    "section": "15.4",
    "question": "What is the truncation trick in GANs?",
    "answer": "Sampling latent vectors from a truncated distribution (e.g., rejecting values beyond some threshold) to trade off diversity for quality.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "truncation-trick",
      "quality"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 708,
    "chapter": 15,
    "section": "15.5",
    "question": "What is a PatchGAN discriminator?",
    "answer": "A discriminator that classifies whether each NxN patch of the image is real or fake, rather than the whole image. Captures local texture quality.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "PatchGAN",
      "discriminator"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 709,
    "chapter": 15,
    "section": "15.2",
    "question": "What is the non-saturating GAN loss for the generator?",
    "answer": "Instead of minimizing log(1-D(G(z))), the generator maximizes log(D(G(z))), which provides stronger gradients early in training.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "non-saturating",
      "loss"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 710,
    "chapter": 15,
    "section": "15.6",
    "question": "What is the Kernel Inception Distance (KID)?",
    "answer": "Similar to FID but uses an unbiased estimator of the MMD between real and generated distributions, providing a less biased quality metric.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "KID",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 711,
    "chapter": 15,
    "section": "15.1",
    "question": "Can GANs compute the likelihood of data?",
    "answer": "No. GANs are implicit density models - they can generate samples but cannot evaluate the probability of a given data point.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "likelihood",
      "implicit-model"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 712,
    "chapter": 15,
    "section": "15.4",
    "question": "What is latent space interpolation in GANs?",
    "answer": "Generating images along a linear path between two latent vectors z₁ and z₂, producing a smooth transition between the corresponding images.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "interpolation",
      "latent-space"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 713,
    "chapter": 15,
    "section": "15.5",
    "question": "What is text-to-image synthesis with GANs?",
    "answer": "Conditional GANs that generate images from text descriptions, where the text is encoded and used to condition the generator.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "text-to-image",
      "conditional"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 714,
    "chapter": 15,
    "section": "15.2",
    "question": "What happens if the discriminator is too strong?",
    "answer": "The generator gets no useful gradient signal (discriminator always says fake), leading to training failure. Balance between G and D is crucial.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "discriminator",
      "balance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 715,
    "chapter": 15,
    "section": "15.3",
    "question": "What is the earth mover's distance?",
    "answer": "The minimum cost to transform one probability distribution into another, measured as the total 'work' (mass × distance). Also called Wasserstein-1 distance.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "earth-movers-distance",
      "Wasserstein"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 716,
    "chapter": 15,
    "section": "15.4",
    "question": "What is disentangled representation in StyleGAN?",
    "answer": "The intermediate latent space w separates different factors of variation (e.g., age, pose, hair) so each can be controlled independently.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "disentanglement",
      "StyleGAN"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 717,
    "chapter": 15,
    "section": "15.5",
    "question": "What is image-to-image translation?",
    "answer": "Converting an image from one domain to another (e.g., horse→zebra, sketch→photo) while preserving content structure.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "image-translation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 718,
    "chapter": 15,
    "section": "15.6",
    "question": "How do you evaluate GAN diversity?",
    "answer": "Using metrics like FID (lower is better), measuring mode coverage, or checking if generated samples span the variety in the real data distribution.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "diversity",
      "evaluation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 719,
    "chapter": 15,
    "section": "15.4",
    "question": "What are the main improvements of StyleGAN2 over StyleGAN?",
    "answer": "Removal of blob artifacts through weight demodulation, lazy regularization, and progressive growing replaced with skip connections.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "StyleGAN2",
      "improvements"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 720,
    "chapter": 15,
    "section": "15.1",
    "question": "What noise distribution is typically used for GAN input?",
    "answer": "Standard normal distribution N(0,I) or uniform distribution. The generator learns to map this simple distribution to the complex data distribution.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "noise",
      "distribution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 721,
    "chapter": 16,
    "section": "16.1",
    "question": "What is a normalizing flow?",
    "answer": "A generative model that transforms a simple base distribution (e.g., standard normal) into a complex data distribution through a sequence of invertible transformations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "normalizing-flows",
      "generative"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 722,
    "chapter": 16,
    "section": "16.1",
    "question": "What are the two key requirements for normalizing flow layers?",
    "answer": "1) Each layer must be invertible (bijective). 2) The determinant of the Jacobian must be efficiently computable.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "invertible",
      "Jacobian"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 723,
    "chapter": 16,
    "section": "16.1",
    "question": "What is the change of variables formula for normalizing flows?",
    "answer": "P(x|φ) = |∂f[z,φ]/∂z|⁻¹ · P(z), where z = f⁻¹[x,φ], relating the probability under the transformed distribution to the base distribution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "change-of-variables"
    ],
    "equation": "P(x|\\phi) = \\left|\\frac{\\partial f[z,\\phi]}{\\partial z}\\right|^{-1} \\cdot P(z)",
    "figure": null
  },
  {
    "id": 724,
    "chapter": 16,
    "section": "16.1",
    "question": "What is the forward mapping (generative direction)?",
    "answer": "x = f[z,φ]: transforming a sample z from the base density through the network to produce a data sample x.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "forward-mapping",
      "generative"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 725,
    "chapter": 16,
    "section": "16.1",
    "question": "What is the inverse mapping (normalizing direction)?",
    "answer": "z = f⁻¹[x,φ]: transforming a data point x back to the base density to evaluate its likelihood.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "inverse-mapping",
      "normalizing"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 726,
    "chapter": 16,
    "section": "16.1",
    "question": "Why is the model called a 'normalizing' flow?",
    "answer": "Because the inverse mapping takes the complex data distribution and transforms ('flows') it back to a normal (Gaussian) base distribution.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "normalizing",
      "name-origin"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 727,
    "chapter": 16,
    "section": "16.2",
    "question": "What is the role of the Jacobian determinant?",
    "answer": "It accounts for how the transformation stretches or compresses space. The absolute determinant measures the local volume change at each point.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Jacobian",
      "volume-change"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 728,
    "chapter": 16,
    "section": "16.2",
    "question": "How is the Jacobian computed for a multi-layer flow?",
    "answer": "The total Jacobian determinant is the product of the individual layer Jacobian determinants, due to the chain rule.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Jacobian",
      "chain-rule"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 729,
    "chapter": 16,
    "section": "16.3",
    "question": "What is a linear flow?",
    "answer": "A flow of the form f[h] = β + Ωh. Invertible if Ω is invertible. The Jacobian determinant is |det(Ω)|.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "linear-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 730,
    "chapter": 16,
    "section": "16.3",
    "question": "Why are linear flows alone insufficient?",
    "answer": "A linear transformation of a Gaussian is still Gaussian. Linear flows cannot create non-Gaussian distributions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "linear-flow",
      "limitations"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 731,
    "chapter": 16,
    "section": "16.3",
    "question": "What is an elementwise flow?",
    "answer": "A flow that applies an invertible nonlinear function independently to each dimension: f[h] = [f(h₁), f(h₂), ..., f(hD)].",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "elementwise-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 732,
    "chapter": 16,
    "section": "16.3",
    "question": "What is a coupling flow?",
    "answer": "A flow that divides the input into two parts: h₁ passes through unchanged, h₂ is transformed by an invertible function whose parameters depend on h₁.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "coupling-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 733,
    "chapter": 16,
    "section": "16.3",
    "question": "Why are coupling flows easy to invert?",
    "answer": "h₁ is copied directly, giving us the parameters for the inverse transform of h₂. No matrix inversion or iterative methods needed.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "coupling-flow",
      "inversion"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 734,
    "chapter": 16,
    "section": "16.3",
    "question": "What is an autoregressive flow?",
    "answer": "A flow where the d-th output depends on inputs 1 to d-1. Generalizes coupling flows by treating each dimension as a separate block.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "autoregressive-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 735,
    "chapter": 16,
    "section": "16.3",
    "question": "What is a masked autoregressive flow?",
    "answer": "An autoregressive flow implemented with appropriate masks so all outputs can be computed in parallel in the forward direction (but inverse is sequential).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "masked-autoregressive"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 736,
    "chapter": 16,
    "section": "16.5",
    "question": "What is GLOW?",
    "answer": "A normalizing flow model using coupling layers, 1×1 convolutions (as LU decompositions), and multi-scale architecture for generating high-fidelity images.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GLOW",
      "image-generation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 737,
    "chapter": 16,
    "section": "16.3",
    "question": "What is a residual flow?",
    "answer": "A flow based on residual blocks: h' = h + f[h,φ]. Invertible if f is a contraction mapping (Lipschitz constant < 1).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "residual-flow"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 738,
    "chapter": 16,
    "section": "16.4",
    "question": "What is a multi-scale flow?",
    "answer": "A flow that gradually introduces latent variables at different layers, so not all variables pass through the entire network. More efficient.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "multi-scale",
      "efficiency"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 739,
    "chapter": 16,
    "section": "16.5",
    "question": "What is dequantization in normalizing flows?",
    "answer": "Adding noise to discrete data (like quantized pixel values) to make it continuous, preventing the likelihood from becoming unbounded.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "dequantization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 740,
    "chapter": 16,
    "section": "16.1",
    "question": "What advantage do normalizing flows have over GANs and VAEs?",
    "answer": "They can compute exact likelihoods, unlike GANs (no likelihood) and VAEs (only a lower bound).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "exact-likelihood",
      "advantage"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 741,
    "chapter": 16,
    "section": "16.1",
    "question": "What is the base density in normalizing flows?",
    "answer": "The simple distribution (usually standard normal) that samples are drawn from before being transformed. The starting point of the generative process.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "base-density"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 742,
    "chapter": 16,
    "section": "16.3",
    "question": "What is the LU decomposition parameterization in flows?",
    "answer": "Parameterizing a linear layer as Ω = PL(U+D) where P is a permutation matrix, L is lower triangular, U is upper triangular. Efficient inverse (O(D²)) and determinant.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "LU-decomposition",
      "parameterization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 743,
    "chapter": 16,
    "section": "16.5",
    "question": "How does GLOW handle images?",
    "answer": "It uses a multi-scale architecture, coupling layers with learned permutations (1×1 convolutions), and affine transformations conditioned by convolutional networks.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "GLOW",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 744,
    "chapter": 16,
    "section": "16.5",
    "question": "What is the truncation trick for normalizing flows?",
    "answer": "Sampling from a raised power of the base density (e.g., P(z)^T, T<1) to get samples closer to the mode, improving quality at the cost of diversity.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "truncation",
      "sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 745,
    "chapter": 16,
    "section": "16.3",
    "question": "What is the Jacobian of an elementwise flow?",
    "answer": "A diagonal matrix where the diagonal entries are the derivatives of the elementwise function. Its determinant is the product of diagonal entries.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "elementwise",
      "Jacobian"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 746,
    "chapter": 16,
    "section": "16.5",
    "question": "Can normalizing flows be used for density estimation?",
    "answer": "Yes - this is one of their primary advantages. Given a data point, you can compute its exact likelihood under the model.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "density-estimation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 747,
    "chapter": 16,
    "section": "16.5",
    "question": "What is interpolation in normalizing flow models?",
    "answer": "Encoding two data points to latent space, linearly interpolating between their latent representations, and decoding to get smooth transitions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "interpolation",
      "latent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 748,
    "chapter": 16,
    "section": "16.3",
    "question": "What is the contraction mapping theorem used for in flows?",
    "answer": "It guarantees that residual layers h' = h + f[h] can be inverted by fixed-point iteration if f has Lipschitz constant < 1.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "contraction-mapping",
      "fixed-point"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 749,
    "chapter": 16,
    "section": "16.3",
    "question": "What is Hutchinson's trace estimator?",
    "answer": "A method to estimate trace(A) ≈ E[ε^T A ε] where ε is random, used to approximate log-determinants in residual flows.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Hutchinson",
      "trace-estimator"
    ],
    "equation": "\\text{trace}(A) \\approx \\mathbb{E}[\\epsilon^T A \\epsilon]",
    "figure": null
  },
  {
    "id": 750,
    "chapter": 16,
    "section": "16.1",
    "question": "What is the main architectural constraint of normalizing flows?",
    "answer": "Every layer must be invertible and have an efficiently computable Jacobian determinant, limiting the types of transformations that can be used.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "constraints",
      "invertibility"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 751,
    "chapter": 16,
    "section": "16.5",
    "question": "How do normalizing flows compare to diffusion models for image generation?",
    "answer": "Normalizing flows compute exact likelihoods but produce lower quality images. Diffusion models produce better images but only provide a lower bound on likelihood.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "comparison",
      "diffusion"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 752,
    "chapter": 16,
    "section": "16.3",
    "question": "Why do coupling flows need permutations between layers?",
    "answer": "Each coupling layer only transforms half the variables. Permutations ensure different variables are transformed at different layers, enabling full expressiveness.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "permutation",
      "coupling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 753,
    "chapter": 16,
    "section": "16.3",
    "question": "What is an affine coupling layer?",
    "answer": "A coupling flow where the transformation is an affine function: h'₂ = s(h₁) ⊙ h₂ + t(h₁), where s and t are neural networks.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "affine-coupling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 754,
    "chapter": 16,
    "section": "16.5",
    "question": "What is the advantage of normalizing flows for anomaly detection?",
    "answer": "They can assign exact likelihoods to data points, making it natural to flag low-likelihood samples as anomalies.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "anomaly-detection"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 755,
    "chapter": 16,
    "section": "16.3",
    "question": "Are normalizing flows universal approximators?",
    "answer": "Autoregressive flows with sufficiently flexible coupling functions are universal approximators - they can represent any probability distribution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "universality",
      "approximation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 756,
    "chapter": 16,
    "section": "16.3",
    "question": "What is an inverse autoregressive flow?",
    "answer": "An autoregressive flow in the generative direction, making sampling efficient but likelihood computation slow. Opposite tradeoff to masked autoregressive flows.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "inverse-autoregressive"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 757,
    "chapter": 16,
    "section": "16.1",
    "question": "How do you sample from a normalizing flow?",
    "answer": "1) Draw z from the base density (standard normal). 2) Pass z through the forward mapping x = f[z,φ] to get a sample from the model.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "sampling",
      "forward"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 758,
    "chapter": 16,
    "section": "16.5",
    "question": "What application uses normalizing flows to approximate other distributions?",
    "answer": "A student normalizing flow can learn to approximate a teacher distribution by minimizing the reverse KL divergence, even when the teacher is hard to sample from.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "distribution-approximation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 759,
    "chapter": 16,
    "section": "16.3",
    "question": "How does the Jacobian of a coupling flow look?",
    "answer": "It's a lower triangular matrix with an identity block in the top-left and the elementwise derivatives in the bottom-right. Determinant is the product of diagonal entries.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "coupling",
      "Jacobian-structure"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 760,
    "chapter": 16,
    "section": "16.2",
    "question": "What is the training objective for normalizing flows?",
    "answer": "Minimize negative log-likelihood: Σᵢ [log|∂f/∂z| - log P(zᵢ)], where zᵢ = f⁻¹[xᵢ,φ].",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "training",
      "negative-log-likelihood"
    ],
    "equation": "\\hat{\\phi} = \\arg\\min_\\phi \\sum_i \\left[\\log\\left|\\frac{\\partial f}{\\partial z}\\right| - \\log P(z_i)\\right]",
    "figure": null
  },
  {
    "id": 761,
    "chapter": 17,
    "section": "17.1",
    "question": "What is a Variational Autoencoder (VAE)?",
    "answer": "A generative model that learns a probabilistic encoder (data→latent) and decoder (latent→data), trained by maximizing a lower bound on the data likelihood.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VAE",
      "generative"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 762,
    "chapter": 17,
    "section": "17.1",
    "question": "How does a VAE differ from a standard autoencoder?",
    "answer": "A VAE encodes to a distribution (mean + variance) rather than a point, regularizes the latent space with a prior, and has a probabilistic framework with a principled objective.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VAE",
      "autoencoder",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 763,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the Evidence Lower Bound (ELBO)?",
    "answer": "A lower bound on log P(x): ELBO = E_q[log P(x|z)] - KL(q(z|x) || P(z)). Maximizing ELBO approximately maximizes the data likelihood.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ELBO",
      "lower-bound"
    ],
    "equation": "\\text{ELBO} = \\mathbb{E}_{q}[\\log P(x|z)] - D_{KL}(q(z|x) \\| P(z))",
    "figure": null
  },
  {
    "id": 764,
    "chapter": 17,
    "section": "17.2",
    "question": "What are the two terms in the ELBO?",
    "answer": "1) Reconstruction term: E_q[log P(x|z)] - how well the decoder reconstructs input. 2) KL term: -KL(q(z|x)||P(z)) - how close the encoder is to the prior.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "ELBO",
      "reconstruction",
      "KL"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 765,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the reconstruction loss in a VAE?",
    "answer": "The expected negative log-likelihood of the data given the latent code. For images with Gaussian decoder: MSE between input and reconstruction.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "reconstruction-loss",
      "VAE"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 766,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the KL divergence term in the VAE loss?",
    "answer": "It measures the distance between the encoder distribution q(z|x) and the prior P(z). It regularizes the latent space to be close to the prior (usually N(0,I)).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "KL-divergence",
      "regularization"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 767,
    "chapter": 17,
    "section": "17.3",
    "question": "What is the reparameterization trick?",
    "answer": "Instead of sampling z ~ N(μ,σ²), compute z = μ + σ·ε where ε ~ N(0,1). This makes the sampling operation differentiable with respect to μ and σ.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "reparameterization-trick",
      "gradient"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 768,
    "chapter": 17,
    "section": "17.3",
    "question": "Why is the reparameterization trick needed?",
    "answer": "Backpropagation cannot flow through a random sampling operation. The trick separates the randomness (ε) from the parameters (μ,σ), enabling gradient computation.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "reparameterization",
      "backpropagation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 769,
    "chapter": 17,
    "section": "17.1",
    "question": "What does the encoder output in a VAE?",
    "answer": "The parameters of the approximate posterior distribution: typically the mean μ and log-variance log(σ²) of a Gaussian q(z|x) = N(z|μ(x), σ²(x)I).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "encoder",
      "posterior"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 770,
    "chapter": 17,
    "section": "17.1",
    "question": "What does the decoder do in a VAE?",
    "answer": "Takes a latent code z and outputs the parameters of the data distribution P(x|z). For images: outputs pixel means (and possibly variances).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "decoder",
      "generation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 771,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the prior distribution in a VAE?",
    "answer": "Usually a standard normal distribution P(z) = N(0,I). The KL term in the ELBO encourages the encoder to produce codes close to this prior.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "prior",
      "standard-normal"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 772,
    "chapter": 17,
    "section": "17.2",
    "question": "What happens if the KL term dominates the ELBO?",
    "answer": "The encoder collapses to the prior (posterior collapse), ignoring the input. The latent code carries no information, and reconstruction quality suffers.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "posterior-collapse",
      "KL"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 773,
    "chapter": 17,
    "section": "17.2",
    "question": "What is posterior collapse in VAEs?",
    "answer": "When the encoder learns to output the prior distribution regardless of input, making the latent code uninformative. The decoder then ignores z.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "posterior-collapse"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 774,
    "chapter": 17,
    "section": "17.4",
    "question": "How do you generate new data with a VAE?",
    "answer": "Sample z from the prior P(z) = N(0,I), then pass it through the decoder to get P(x|z). This produces new data points.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "generation",
      "sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 775,
    "chapter": 17,
    "section": "17.4",
    "question": "What is latent space interpolation in VAEs?",
    "answer": "Encoding two data points to get z₁ and z₂, then decoding points along the line z = αz₁ + (1-α)z₂ for smooth transitions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "interpolation",
      "VAE"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 776,
    "chapter": 17,
    "section": "17.5",
    "question": "What is β-VAE?",
    "answer": "A VAE variant with a weight β on the KL term: L = E[log P(x|z)] - β·KL. β>1 encourages more disentangled representations at the cost of reconstruction quality.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "beta-VAE",
      "disentanglement"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 777,
    "chapter": 17,
    "section": "17.5",
    "question": "What is a disentangled representation?",
    "answer": "A representation where each latent dimension controls a single independent factor of variation (e.g., one dimension for color, another for shape).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "disentanglement",
      "latent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 778,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the approximate posterior q(z|x)?",
    "answer": "The encoder network's output distribution, approximating the true posterior P(z|x). Usually a diagonal Gaussian parameterized by neural networks.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "approximate-posterior",
      "encoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 779,
    "chapter": 17,
    "section": "17.2",
    "question": "Why can't we compute the true posterior P(z|x)?",
    "answer": "It requires computing P(x) = ∫P(x|z)P(z)dz, which is intractable for complex models. The VAE approximates it with q(z|x).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "intractable-posterior"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 780,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the relationship between ELBO and log P(x)?",
    "answer": "log P(x) = ELBO + KL(q(z|x)||P(z|x)). Since KL ≥ 0, ELBO ≤ log P(x). The tighter the approximation, the better the bound.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ELBO",
      "likelihood-bound"
    ],
    "equation": "\\log P(x) = \\text{ELBO} + D_{KL}(q(z|x) \\| P(z|x))",
    "figure": null
  },
  {
    "id": 781,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the KL divergence between two Gaussians?",
    "answer": "For q=N(μ,σ²) and p=N(0,1): KL = -½Σ(1 + log(σ²) - μ² - σ²). This has a closed-form solution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "KL-divergence",
      "Gaussian"
    ],
    "equation": "D_{KL} = -\\frac{1}{2}\\sum(1 + \\log\\sigma^2 - \\mu^2 - \\sigma^2)",
    "figure": null
  },
  {
    "id": 782,
    "chapter": 17,
    "section": "17.4",
    "question": "What is the quality of VAE-generated images compared to GANs?",
    "answer": "VAE samples tend to be blurrier than GAN samples because the reconstruction loss encourages average predictions, while GANs optimize for realism.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VAE",
      "GAN",
      "quality-comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 783,
    "chapter": 17,
    "section": "17.5",
    "question": "What is VAE-GAN?",
    "answer": "A hybrid model combining VAE's principled training with GAN's discriminator to improve sample quality. The decoder/generator is shared.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "VAE-GAN",
      "hybrid"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 784,
    "chapter": 17,
    "section": "17.5",
    "question": "What is VQ-VAE (Vector Quantized VAE)?",
    "answer": "A VAE variant with discrete latent codes. The encoder output is quantized to the nearest entry in a learned codebook, producing discrete representations.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "VQ-VAE",
      "discrete"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 785,
    "chapter": 17,
    "section": "17.1",
    "question": "What is the dimensionality of the latent space typically?",
    "answer": "Much smaller than the input (e.g., 2-512 for images that may have thousands of pixels). This forces compression and learning of essential features.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "latent-dimension"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 786,
    "chapter": 17,
    "section": "17.3",
    "question": "How is the VAE loss computed in practice?",
    "answer": "L ≈ -1/L Σ log P(xᵢ|zₗ) + KL(q(z|xᵢ)||P(z)), where zₗ are samples from q(z|xᵢ). Usually L=1 sample suffices with the reparameterization trick.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "VAE-loss",
      "computation"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 787,
    "chapter": 17,
    "section": "17.2",
    "question": "What is variational inference?",
    "answer": "A technique to approximate intractable posterior distributions by optimizing a simpler distribution to be close (in KL divergence) to the true posterior.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "variational-inference"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 788,
    "chapter": 17,
    "section": "17.5",
    "question": "What is a conditional VAE?",
    "answer": "A VAE conditioned on additional information (e.g., class label). Both encoder and decoder receive the condition, enabling controlled generation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "conditional-VAE"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 789,
    "chapter": 17,
    "section": "17.4",
    "question": "What is the role of the latent space structure in VAEs?",
    "answer": "The KL regularization creates a smooth, continuous latent space where nearby points decode to similar outputs, enabling meaningful interpolation and generation.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "latent-structure",
      "smoothness"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 790,
    "chapter": 17,
    "section": "17.2",
    "question": "Why do VAEs produce blurry images?",
    "answer": "The Gaussian decoder with MSE reconstruction loss averages over possible outputs for ambiguous regions, producing blurry rather than sharp predictions.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "blurriness",
      "MSE"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 791,
    "chapter": 17,
    "section": "17.5",
    "question": "What is the ladder VAE?",
    "answer": "A hierarchical VAE with multiple latent layers at different resolutions, allowing different levels of abstraction in the latent representation.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ladder-VAE",
      "hierarchical"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 792,
    "chapter": 17,
    "section": "17.5",
    "question": "What is importance-weighted autoencoder (IWAE)?",
    "answer": "A tighter bound on log P(x) using multiple samples: L_k = E[log(1/k Σ P(x|zᵢ)P(zᵢ)/q(zᵢ|x))]. Tighter than ELBO as k increases.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "IWAE",
      "tighter-bound"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 793,
    "chapter": 17,
    "section": "17.1",
    "question": "True or False: VAEs can compute exact data likelihoods.",
    "answer": "False. VAEs can only compute a lower bound (ELBO) on the data likelihood, not the exact value.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "ELBO",
      "likelihood",
      "true-false"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 794,
    "chapter": 17,
    "section": "17.3",
    "question": "What happens without the reparameterization trick?",
    "answer": "We cannot compute gradients through the sampling step, so the encoder parameters receive no gradient signal and cannot be trained.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "reparameterization",
      "training"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 795,
    "chapter": 17,
    "section": "17.5",
    "question": "What is the information bottleneck view of VAEs?",
    "answer": "The KL term limits information flow through the latent bottleneck, while reconstruction loss demands enough information passes through. The balance controls representation quality.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "information-bottleneck"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 796,
    "chapter": 17,
    "section": "17.4",
    "question": "Can VAEs be used for anomaly detection?",
    "answer": "Yes - data points with high reconstruction error or low ELBO can be flagged as anomalies, as they don't fit the learned data distribution.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "anomaly-detection",
      "VAE"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 797,
    "chapter": 17,
    "section": "17.2",
    "question": "What is the ELBO gap?",
    "answer": "The difference between log P(x) and the ELBO, equal to KL(q(z|x)||P(z|x)). A tighter posterior approximation reduces this gap.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ELBO-gap"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 798,
    "chapter": 17,
    "section": "17.5",
    "question": "What is the Wasserstein autoencoder?",
    "answer": "An alternative to VAE that uses Wasserstein distance instead of KL divergence to match the aggregated posterior to the prior.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Wasserstein-autoencoder"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 799,
    "chapter": 17,
    "section": "17.1",
    "question": "What makes VAEs different from normalizing flows?",
    "answer": "VAEs use a lower-dimensional latent space and approximate inference. Normalizing flows maintain dimensionality throughout and compute exact likelihoods.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "VAE",
      "normalizing-flows",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 800,
    "chapter": 17,
    "section": "17.4",
    "question": "What is attribute manipulation in VAE latent space?",
    "answer": "Finding directions in latent space corresponding to attributes (e.g., smile, age) and moving along them to modify those attributes in generated images.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "attribute-manipulation",
      "latent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 801,
    "chapter": 18,
    "section": "18.1",
    "question": "What is a diffusion model?",
    "answer": "A generative model that learns to reverse a gradual noising process. It adds noise step by step (forward) and learns to denoise step by step (reverse).",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "diffusion-model",
      "generative"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 802,
    "chapter": 18,
    "section": "18.1",
    "question": "What is the forward (diffusion) process?",
    "answer": "Gradually adding Gaussian noise to data over T timesteps until it becomes pure noise: q(xₜ|xₜ₋₁) = N(xₜ; √(1-βₜ)xₜ₋₁, βₜI).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "forward-process",
      "noising"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 803,
    "chapter": 18,
    "section": "18.1",
    "question": "What is the reverse (denoising) process?",
    "answer": "Learning to remove noise step by step, starting from pure Gaussian noise and gradually recovering the data: p(xₜ₋₁|xₜ).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "reverse-process",
      "denoising"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 804,
    "chapter": 18,
    "section": "18.1",
    "question": "What does the neural network in a diffusion model predict?",
    "answer": "Typically the noise ε that was added at each step. Given a noisy image xₜ and timestep t, it predicts the noise: ε_θ(xₜ, t).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "noise-prediction",
      "network"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 805,
    "chapter": 18,
    "section": "18.2",
    "question": "What is the noise schedule in diffusion models?",
    "answer": "The sequence of noise levels β₁, β₂, ..., βT that controls how much noise is added at each step. Typically increases from small to large values.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "noise-schedule",
      "beta"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 806,
    "chapter": 18,
    "section": "18.2",
    "question": "What is DDPM (Denoising Diffusion Probabilistic Model)?",
    "answer": "The foundational diffusion model by Ho et al. (2020) that uses a U-Net to predict noise at each timestep and generates high-quality images.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DDPM",
      "denoising"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 807,
    "chapter": 18,
    "section": "18.2",
    "question": "What is the training loss for DDPM?",
    "answer": "Simple MSE between predicted and actual noise: L = E[||ε - ε_θ(xₜ, t)||²], where ε is the noise added and ε_θ is the model's prediction.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DDPM",
      "loss"
    ],
    "equation": "L = \\mathbb{E}\\left[\\|\\epsilon - \\epsilon_\\theta(x_t, t)\\|^2\\right]",
    "figure": null
  },
  {
    "id": 808,
    "chapter": 18,
    "section": "18.3",
    "question": "What architecture is commonly used in diffusion models?",
    "answer": "U-Net with residual blocks, attention layers, and time embedding. The timestep t is provided as conditioning through embedding layers.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 809,
    "chapter": 18,
    "section": "18.3",
    "question": "How is the timestep t incorporated into the network?",
    "answer": "Through sinusoidal embeddings (similar to positional encoding in transformers) that are added to or concatenate with intermediate features.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "timestep-embedding"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 810,
    "chapter": 18,
    "section": "18.4",
    "question": "How many steps does sampling require in DDPM?",
    "answer": "Typically hundreds to thousands of denoising steps (e.g., T=1000), making generation much slower than GANs or VAEs.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "sampling-steps",
      "speed"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 811,
    "chapter": 18,
    "section": "18.4",
    "question": "What is DDIM (Denoising Diffusion Implicit Model)?",
    "answer": "A faster sampling method that uses deterministic (non-Markovian) steps, allowing the same quality with far fewer steps (e.g., 50 instead of 1000).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "DDIM",
      "fast-sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 812,
    "chapter": 18,
    "section": "18.5",
    "question": "What is classifier guidance?",
    "answer": "Using the gradient of a classifier's log-probability to guide the diffusion sampling toward a specific class, improving class-conditional generation quality.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "classifier-guidance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 813,
    "chapter": 18,
    "section": "18.5",
    "question": "What is classifier-free guidance?",
    "answer": "Training a single model both conditionally and unconditionally, then combining both predictions at inference: ε̃ = ε_uncond + s·(ε_cond - ε_uncond), where s is guidance scale.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "classifier-free-guidance"
    ],
    "equation": "\\tilde{\\epsilon} = \\epsilon_{\\text{uncond}} + s \\cdot (\\epsilon_{\\text{cond}} - \\epsilon_{\\text{uncond}})",
    "figure": null
  },
  {
    "id": 814,
    "chapter": 18,
    "section": "18.5",
    "question": "What does increasing the guidance scale s do?",
    "answer": "Higher s produces images that more strongly match the conditioning (e.g., text prompt) at the cost of reduced diversity. s=1 is no guidance.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "guidance-scale",
      "diversity"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 815,
    "chapter": 18,
    "section": "18.6",
    "question": "What is Stable Diffusion?",
    "answer": "A latent diffusion model that operates in the compressed latent space of a pretrained autoencoder, making generation faster and memory-efficient while maintaining quality.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "stable-diffusion",
      "latent"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 816,
    "chapter": 18,
    "section": "18.6",
    "question": "What is a latent diffusion model?",
    "answer": "A diffusion model that applies the noising/denoising process in a lower-dimensional latent space (encoded by an autoencoder) rather than pixel space.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "latent-diffusion"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 817,
    "chapter": 18,
    "section": "18.6",
    "question": "What is DALL-E?",
    "answer": "A text-to-image model that generates images from text descriptions. DALL-E 2 uses diffusion models conditioned on CLIP text embeddings.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "DALL-E",
      "text-to-image"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 818,
    "chapter": 18,
    "section": "18.1",
    "question": "How do diffusion models compare to GANs?",
    "answer": "Diffusion models produce higher quality/diversity (no mode collapse) and are more stable to train, but generation is much slower (many sequential steps).",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "diffusion",
      "GAN",
      "comparison"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 819,
    "chapter": 18,
    "section": "18.2",
    "question": "What is the score function?",
    "answer": "The gradient of the log-probability with respect to the data: ∇ₓ log p(x). Diffusion models implicitly learn this score function.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "score-function",
      "gradient"
    ],
    "equation": "\\nabla_x \\log p(x)",
    "figure": null
  },
  {
    "id": 820,
    "chapter": 18,
    "section": "18.2",
    "question": "What is score matching?",
    "answer": "Training a model to estimate the score function ∇ₓ log p(x) by matching scores at various noise levels, without computing the intractable normalization constant.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "score-matching"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 821,
    "chapter": 18,
    "section": "18.1",
    "question": "What distribution does xT approach after the full forward process?",
    "answer": "A standard Gaussian distribution N(0,I). After enough noise steps, all information about the original data is destroyed.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "forward-process",
      "Gaussian"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 822,
    "chapter": 18,
    "section": "18.2",
    "question": "Can you sample xₜ directly without computing all previous steps?",
    "answer": "Yes. Using the closed form: xₜ = √(ᾱₜ)x₀ + √(1-ᾱₜ)ε, where ᾱₜ is the cumulative product of (1-βₖ).",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "closed-form",
      "sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 823,
    "chapter": 18,
    "section": "18.4",
    "question": "What is the ancestral sampling algorithm for diffusion models?",
    "answer": "Starting from xT ~ N(0,I), iteratively applying the learned reverse process: xₜ₋₁ = (xₜ - predicted_noise)/scaling + new_noise, for t=T,...,1.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ancestral-sampling"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 824,
    "chapter": 18,
    "section": "18.5",
    "question": "What is text-to-image generation with diffusion models?",
    "answer": "Conditioning the denoising network on text embeddings (from CLIP or T5) to guide generation toward matching a text description.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "text-to-image",
      "conditioning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 825,
    "chapter": 18,
    "section": "18.5",
    "question": "What is inpainting with diffusion models?",
    "answer": "Filling in masked regions of an image by running the diffusion process only on the masked area while keeping the known regions fixed.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "inpainting",
      "diffusion"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 826,
    "chapter": 18,
    "section": "18.6",
    "question": "What is image-to-image translation with diffusion?",
    "answer": "Starting the reverse process from a noised version of an input image (rather than pure noise), enabling style transfer, editing, and variations.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "img2img",
      "diffusion"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 827,
    "chapter": 18,
    "section": "18.3",
    "question": "Why is the U-Net architecture well-suited for diffusion models?",
    "answer": "Its encoder-decoder structure with skip connections preserves spatial detail at multiple scales, important for predicting noise at each pixel.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "U-Net",
      "architecture"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 828,
    "chapter": 18,
    "section": "18.4",
    "question": "What is the relationship between diffusion models and score-based models?",
    "answer": "They are equivalent formulations. Diffusion models learn to denoise; score-based models learn the score function. Both can generate via iterative refinement.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "diffusion",
      "score-based",
      "equivalence"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 829,
    "chapter": 18,
    "section": "18.1",
    "question": "What makes diffusion models easy to train compared to GANs?",
    "answer": "Simple MSE loss (predict the noise), no adversarial dynamics, no mode collapse, and stable convergence. The training objective is straightforward.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "training",
      "stability"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 830,
    "chapter": 18,
    "section": "18.5",
    "question": "What is negative prompting?",
    "answer": "Specifying what you DON'T want in the generated image, implemented by subtracting the noise prediction conditioned on the negative prompt.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "negative-prompt",
      "guidance"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 831,
    "chapter": 18,
    "section": "18.6",
    "question": "What is ControlNet?",
    "answer": "A method to add spatial conditioning (edges, poses, depth maps) to pretrained diffusion models by training adapter networks.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "ControlNet",
      "spatial-conditioning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 832,
    "chapter": 18,
    "section": "18.4",
    "question": "How long does it take to generate one image with a diffusion model?",
    "answer": "Seconds to minutes depending on the model and number of steps. Much slower than GANs (single forward pass) but quality is typically higher.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "generation-time",
      "speed"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 833,
    "chapter": 18,
    "section": "18.2",
    "question": "What is the variance schedule in DDPM?",
    "answer": "The sequence β₁,...,βT controlling noise added at each step. Linear schedule goes from β₁=10⁻⁴ to βT=0.02. Cosine schedules are also popular.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "variance-schedule"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 834,
    "chapter": 18,
    "section": "18.6",
    "question": "What is Imagen?",
    "answer": "Google's text-to-image diffusion model that uses a large T5 language model for text encoding and cascaded diffusion models for progressive resolution.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "Imagen",
      "text-to-image"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 835,
    "chapter": 18,
    "section": "18.5",
    "question": "What is the role of CLIP in text-to-image diffusion models?",
    "answer": "CLIP provides aligned text-image embeddings that condition the diffusion model, guiding generation to match the semantic content of text prompts.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "CLIP",
      "text-conditioning"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 836,
    "chapter": 18,
    "section": "18.1",
    "question": "What is the Markov property in diffusion models?",
    "answer": "Each step depends only on the previous step: q(xₜ|xₜ₋₁,x₀,...) = q(xₜ|xₜ₋₁). This simplifies the forward and reverse processes.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "Markov",
      "property"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 837,
    "chapter": 18,
    "section": "18.4",
    "question": "What is the tradeoff between number of sampling steps and quality?",
    "answer": "More steps = higher quality but slower. Fewer steps = faster but lower quality. Methods like DDIM help maintain quality with fewer steps.",
    "page": 0,
    "difficulty": "easy",
    "tags": [
      "steps",
      "quality-tradeoff"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 838,
    "chapter": 18,
    "section": "18.6",
    "question": "What is a cascaded diffusion model?",
    "answer": "A pipeline of diffusion models at increasing resolutions: first generate a low-res image, then upsample with subsequent diffusion models.",
    "page": 0,
    "difficulty": "hard",
    "tags": [
      "cascaded",
      "super-resolution"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 839,
    "chapter": 18,
    "section": "18.1",
    "question": "True or False: Diffusion models can only compute a lower bound on data likelihood.",
    "answer": "True. Like VAEs, diffusion models optimize a variational lower bound on the log-likelihood, though this bound can be very tight.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "likelihood",
      "lower-bound",
      "true-false"
    ],
    "equation": null,
    "figure": null
  },
  {
    "id": 840,
    "chapter": 18,
    "section": "18.5",
    "question": "What is the main advantage of classifier-free guidance over classifier guidance?",
    "answer": "No separate classifier needed. A single model handles both conditional and unconditional generation. Simpler pipeline and often better results.",
    "page": 0,
    "difficulty": "medium",
    "tags": [
      "classifier-free",
      "advantage"
    ],
    "equation": null,
    "figure": null
  }
];
