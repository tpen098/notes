---
aliases:
  - Tanh Activation Function
  - Hyperbolic Tangent Activation Functions
  - Tanh Activation Functions
tags:
  - machine-learning
status: refined
date created: Monday, October 24th 2022, 1:53:18 pm
date modified: Friday, August 21st 2026, 3:47:24 pm
---

# Hyperbolic Tangent Activation Function

## Definition

The [Hyperbolic Tangent Activation Function](Hyperbolic%20Tangent%20Activation%20Function.md) is the [Activation Function](Activation%20Function.md) defined by the [Hyperbolic Tangent Function](Hyperbolic%20Tangent%20Function.md). It has the same S-shape as the [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md) but is zero-centered, with range $(-1, 1)$, and is a rescaled sigmoid. [^1] [^2] [^3]

$$
\sigma(x) = \tanh(x) = \frac{1 - e^{-2x}}{1 + e^{-2x}} = 2\,\sigma_{\text{sigmoid}}(2x) - 1
$$

> [!note] Differentiability
> The [Hyperbolic Tangent Activation Function](Hyperbolic%20Tangent%20Activation%20Function.md) is differentiable everywhere, with [Derivative](Derivative.md) [^1]
> $$
> \tanh'(x) = 1 - \tanh^{2}(x) \leq 1
> $$

### Saturation

Like the sigmoid, $\tanh$ saturates (at $-1$ and $+1$) for inputs of large magnitude, where its gradient approaches zero, which causes vanishing gradients in deep networks. [^1] [^2]

## References

[^1]: Dive into Deep Learning, Ch. 4.1.4, pp. 202-203
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, p. 429
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 13.4.3, p. 448
