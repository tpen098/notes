---
tags: [map]
---

# Machine Learning

Data and models, empirical risk minimization with losses and regularization, gradient-based training, probabilistic regression, dimensionality reduction, mixture models and neural networks. The order follows Mathematics for Machine Learning (MML, Part II, Ch. 8-11, with Ch. 5 and 7 as prerequisites), supplemented by Probabilistic Machine Learning and Dive into Deep Learning.

## Data and Models

- [Model Input](../concepts/Model%20Input.md): example vectors; as a matrix, rows are examples and columns features
- [Model Label](../concepts/Model%20Label.md): property of interest $y_n$ assumed to depend on the input
- [Dataset](../concepts/Dataset.md): set of $N$ input-label pairs $(x_n, y_n)$
- [Machine Learning Model](../concepts/Machine%20Learning%20Model.md): function producing a prediction from an input, e.g. a linear predictor
- [Independent and Identically Distributed](../concepts/Independent%20and%20Identically%20Distributed.md): assumption that data points are mutually independent and share one distribution

## Empirical Risk Minimization

- [Loss Function](../concepts/Loss%20Function.md): maps a label and a prediction to a non-negative penalty
- [Empirical Risk](../concepts/Empirical%20Risk.md): empirical mean of the loss of a predictor over a dataset
- [Empirical Risk Minimization](../concepts/Empirical%20Risk%20Minimization.md): find parameters minimizing the empirical risk on the training data
- [Least Squares Error](../concepts/Least%20Squares%20Error.md): squared $\ell_2$ norm of the residual as a loss
- [Least-Squares Problem](../concepts/Least-Squares%20Problem.md): minimize the mean squared error of a linear predictor
- [Least Absolute Error](../concepts/Least%20Absolute%20Error.md): $\ell_1$ (Manhattan) norm of the residual as a loss
- [Mean Squared Error](../concepts/Mean%20Squared%20Error.md): empirical risk with the squared loss: mean of squared errors
- [Root Mean Squared Error](../concepts/Root%20Mean%20Squared%20Error.md): square root of the mean squared error
- [Mean Absolute Error](../concepts/Mean%20Absolute%20Error.md): empirical risk with the absolute loss: mean of absolute errors
- [Regularization](../concepts/Regularization.md): techniques that reduce overfitting so a model generalizes to new data
- [Regularized Least-Squares Problem](../concepts/Regularized%20Least-Squares%20Problem.md): least-squares problem with an added penalty term against overfitting
- [Weight Penalty Regularization](../concepts/Weight%20Penalty%20Regularization.md): adds a scaled squared norm of the weights to the empirical risk
- [Model Fitting](../concepts/Model%20Fitting.md): how model capacity leads to underfitting, overfitting or a good fit

## Training with Gradient Descent

- [Gradient Descent](../concepts/Gradient%20Descent.md): first-order method stepping along the negative gradient toward a local minimum
- [Gradient Descent Momentum](../concepts/Gradient%20Descent%20Momentum.md): gradient descent that adds a scaled previous update for faster convergence
- [Stochastic Gradient Descent](../concepts/Stochastic%20Gradient%20Descent.md): gradient descent using gradients estimated from random data subsets
- [Quadratic Program](../concepts/Quadratic%20Program.md): minimize a convex quadratic objective subject to linear constraints

## Probabilistic Modelling and Regression

- [Supervised Learning](../concepts/Supervised%20Learning.md): model each label as a conditional probability $p(y_n|x_n, \theta)$
- [Parameter-Based Linear Regression](../concepts/Parameter-Based%20Linear%20Regression.md): fit parameters $\theta$ of a model linear in $\theta$ to labelled data
- [Parameter-Based Linear Regression (MLE)](../concepts/Parameter-Based%20Linear%20Regression%20%28MLE%29.md): linear regression parameters by maximum likelihood under Gaussian noise
- [Parameter-Based Polynomial Regression](../concepts/Parameter-Based%20Polynomial%20Regression.md): linear regression on polynomial features $\phi(x)$ of a scalar input
- [Parameter-Based Linear Regression (MAP)](../concepts/Parameter-Based%20Linear%20Regression%20%28MAP%29.md): linear regression parameters by maximizing the posterior with a prior

## Dimensionality Reduction and Density Estimation

- [Algebraic Multiplicity](../concepts/Algebraic%20Multiplicity.md): number of times an eigenvalue appears as a root of the characteristic polynomial
- [Low-Dimensional Encoding](../concepts/Low-Dimensional%20Encoding.md): encoder mapping a data point to a lower-dimensional representation
- [Low-Dimensional Decoding](../concepts/Low-Dimensional%20Decoding.md): decoder mapping a low-dimensional representation back to data space
- [Principal Component Analysis](../concepts/Principal%20Component%20Analysis.md): linear orthogonal projection of centered data onto a lower-dimensional subspace
- [Deterministic Principal Component Analysis](../concepts/Deterministic%20Principal%20Component%20Analysis.md): PCA via the top eigenvectors of the data covariance matrix
- [Probabilistic Principal Component Analysis](../concepts/Probabilistic%20Principal%20Component%20Analysis.md): PCA as a latent-variable Gaussian model fitted by maximum likelihood
- [Gaussian Mixture Model](../concepts/Gaussian%20Mixture%20Model.md): mixture model of $K$ Gaussians with weights, means and covariances

## Neural Networks

- [Deep Neural Network](../concepts/Deep%20Neural%20Network.md): network modelled as a composition of layer functions
- [Activation Function](../concepts/Activation%20Function.md): elementwise function applied to a layer's affine pre-activations
- [Identity Activation Function](../concepts/Identity%20Activation%20Function.md): activation that returns its input unchanged
- [Sigmoid Activation Function](../concepts/Sigmoid%20Activation%20Function.md): activation squashing inputs into $(0, 1)$ via the logistic sigmoid
- [Hyperbolic Tangent Activation Function](../concepts/Hyperbolic%20Tangent%20Activation%20Function.md): zero-centered S-shaped activation, ranging over $(-1, 1)$
- [Rectified Linear Unit Activation Function](../concepts/Rectified%20Linear%20Unit%20Activation%20Function.md): activation $\max(0, x)$: zeroes negative inputs, passes positive ones
- [Backpropagation](../concepts/Backpropagation.md): chain-rule computation of loss gradients for every layer of a deep network
- [Cross Entropy](../concepts/Cross%20Entropy.md): average surprisal under a model distribution of data from the true distribution
- [Categorical Cross Entropy](../concepts/Categorical%20Cross%20Entropy.md): discrete case of cross entropy between ground-truth and predicted distributions
- [Binary Cross Entropy](../concepts/Binary%20Cross%20Entropy.md): cross entropy for two classes, between label and predicted probability
- [Batch Cross Entropy](../concepts/Batch%20Cross%20Entropy.md): empirical mean of a cross entropy loss over a batch
