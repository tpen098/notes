---
tags: [machine-learning]
status: refined
aliases: [Activation Functions]
date modified: Sunday, August 23rd 2026, 12:01:03 pm
date created: Monday, October 24th 2022, 1:49:54 pm
---

# Activation Function

## Definition

An [Activation Function](Activation%20Function.md) is a [Function](Function.md) $\varphi: \mathbb{R} \to \mathbb{R}$ applied elementwise to the pre-activations of a neural network layer, i.e. to the [Affine Transformation](Affine%20Transformation.md) $a_{l} = W_{l} z_{l-1} + b_{l}$ of the previous layer's outputs. [^1]

$$
z_{l} = \varphi(a_{l}) = \varphi(W_{l} z_{l-1} + b_{l})
$$

For the network to be trainable with [Gradient Descent](Gradient%20Descent.md) and [Backpropagation](Backpropagation.md), $\varphi$ is chosen to be differentiable, since the [Chain Rule](Chain%20Rule.md) scales every incoming weight gradient by the local slope $\varphi'(a)$. [^1] [^2]

> [!NOTE] Nonlinearity
> If $\varphi$ is linear, stacking layers composes [Affine Transformations](Affine%20Transformation.md) into a single one, so a [Deep Neural Network](Deep%20Neural%20Network.md) reduces to a linear model; a nonlinear $\varphi$ is what lets hidden layers add expressive power. [^3] [^4] A single wide enough hidden layer with any continuous non-polynomial activation can approximate any continuous function on a compact set. [^5]

Where $\varphi'(a) \approx 0$ (saturation), gradient flow stalls; this is why non-saturating functions such as ReLU are preferred in deep networks over the sigmoid and tanh. [^2] [^6]

## Examples

- [Identity Activation Function](Identity%20Activation%20Function.md)
- [Rectified Linear Unit Activation Function](Rectified%20Linear%20Unit%20Activation%20Function.md)
- [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md)
- [Hyperbolic Tangent Activation Function](Hyperbolic%20Tangent%20Activation%20Function.md)

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.2, p. 428
[^2]: Dive into Deep Learning, Ch. 4.1.4, pp. 201-202
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, pp. 428-429
[^4]: Dive into Deep Learning, Ch. 4.1.2.2, pp. 198-199
[^5]: Dive into Deep Learning, Ch. 4.1.3.1, pp. 200-201
[^6]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, p. 429
