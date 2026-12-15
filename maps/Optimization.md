---
tags: [map]
---

# Optimization

Continuous optimization for machine learning: gradient descent, constrained optimization and duality, convex programs, loss functions, and training neural networks. The order follows Mathematics for Machine Learning (MML, Ch. 3, 5, 7 and 8), with loss and activation functions from Probabilistic Machine Learning and Dive into Deep Learning.

## Prerequisites: Norms and Linear Approximation

- [Manhattan Norm](../concepts/Manhattan%20Norm.md): $\ell_1$ norm: sum of absolute values of the components
- [Euclidean Norm](../concepts/Euclidean%20Norm.md): $\ell_2$ norm: square root of the sum of squared components
- [Local Linear Approximation](../concepts/Local%20Linear%20Approximation.md): first-order Taylor polynomial approximating a function near $x_0$

## Unconstrained Optimization and Gradient Descent

- [Unconstrained Optimization](../concepts/Unconstrained%20Optimization.md): minimize a real-valued function over its arguments with no constraints
- [Gradient Descent](../concepts/Gradient%20Descent.md): first-order method stepping along the negative gradient toward a local minimum
- [Gradient Descent Momentum](../concepts/Gradient%20Descent%20Momentum.md): gradient descent that adds a scaled previous update for faster convergence
- [Stochastic Gradient Descent](../concepts/Stochastic%20Gradient%20Descent.md): gradient descent using gradients estimated from random data subsets

## Constrained Optimization and Lagrange Duality

- [Constrained Optimization](../concepts/Constrained%20Optimization.md): minimize a function subject to inequality constraints $g_i(\theta) \leq 0$
- [Lagrange Multiplier](../concepts/Lagrange%20Multiplier.md): folds each constraint into the objective, scaled by a multiplier $\lambda_i$
- [Lagrangian Duality](../concepts/Lagrangian%20Duality.md): dual problem: maximize the Lagrangian dual function over the multipliers
- [MinMax Inequality](../concepts/MinMax%20Inequality.md): max over $y$ of the min over $x$ never exceeds the min of the max
- [Weak Duality](../concepts/Weak%20Duality.md): primal optimum is always at least the dual optimum
- [Equality Constrained Optimization](../concepts/Equality%20Constrained%20Optimization.md): constrained optimization that also has equality constraints $h_j(\theta) = 0$

## Convex Optimization

- [Convex Set](../concepts/Convex%20Set.md): set containing the line segment between any two of its points
- [Convex](../concepts/Convex.md): function whose chord between any two points lies on or above the graph
- [Linear Program](../concepts/Linear%20Program.md): minimize a linear objective $c^{\top}\theta$ subject to linear constraints
- [Linear Program Lagrangian Duality](../concepts/Linear%20Program%20Lagrangian%20Duality.md): the Lagrangian dual problem of a linear program
- [Quadratic Program](../concepts/Quadratic%20Program.md): minimize a convex quadratic objective subject to linear constraints
- [Quadratic Program Lagrangian Duality](../concepts/Quadratic%20Program%20Lagrangian%20Duality.md): the Lagrangian dual problem of a quadratic program

## Loss Functions and Regularization

- [Loss Function](../concepts/Loss%20Function.md): maps a label and a prediction to a non-negative penalty
- [Least Squares Error](../concepts/Least%20Squares%20Error.md): squared $\ell_2$ norm of the residual as a loss
- [Least Absolute Error](../concepts/Least%20Absolute%20Error.md): $\ell_1$ (Manhattan) norm of the residual as a loss
- [Least-Squares Problem](../concepts/Least-Squares%20Problem.md): minimize the mean squared error of a linear predictor
- [Regularized Least-Squares Problem](../concepts/Regularized%20Least-Squares%20Problem.md): least-squares problem with an added penalty term against overfitting
- [Weight Penalty Regularization](../concepts/Weight%20Penalty%20Regularization.md): adds a scaled squared norm of the weights to the empirical risk
- [Mean Squared Error](../concepts/Mean%20Squared%20Error.md): empirical risk with the squared loss: mean of squared errors
- [Root Mean Squared Error](../concepts/Root%20Mean%20Squared%20Error.md): square root of the mean squared error
- [Mean Absolute Error](../concepts/Mean%20Absolute%20Error.md): empirical risk with the absolute loss: mean of absolute errors
- [Cross Entropy](../concepts/Cross%20Entropy.md): average surprisal under a model distribution of data from the true distribution
- [Categorical Cross Entropy](../concepts/Categorical%20Cross%20Entropy.md): discrete case of cross entropy between ground-truth and predicted distributions
- [Binary Cross Entropy](../concepts/Binary%20Cross%20Entropy.md): cross entropy for two classes, between label and predicted probability
- [Batch Cross Entropy](../concepts/Batch%20Cross%20Entropy.md): empirical mean of a cross entropy loss over a batch

## Training Neural Networks

- [Identity Activation Function](../concepts/Identity%20Activation%20Function.md): activation that returns its input unchanged
- [Sigmoid Activation Function](../concepts/Sigmoid%20Activation%20Function.md): activation squashing inputs into $(0, 1)$ via the logistic sigmoid
- [Rectified Linear Unit Activation Function](../concepts/Rectified%20Linear%20Unit%20Activation%20Function.md): activation $\max(0, x)$: zeroes negative inputs, passes positive ones
- [Backpropagation](../concepts/Backpropagation.md): chain-rule computation of loss gradients for every layer of a deep network
