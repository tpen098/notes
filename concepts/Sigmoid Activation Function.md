---
aliases:
  - Sigmoid Activation
  - Sigmoid Activations
  - Sigmoid Activation Functions
tags:
  - optimization
  - machine-learning
status: refined
date created: Monday, October 24th 2022, 1:53:17 pm
date modified: Friday, August 21st 2026, 2:52:58 pm
---

# Sigmoid Activation Function

## Definition

The [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md) is the [Activation Function](Activation%20Function.md) defined by the logistic [Sigmoid Function](Sigmoid%20Function.md), a smooth approximation of the Heaviside step function used in the perceptron. [^1] It squashes any real input into the interval $(0, 1)$. [^2]

$$
\sigma(x) = \frac{1}{1+e^{-x}}
$$

> [!note] Differentiability
> The [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md) is differentiable everywhere, with [Derivative](Derivative.md) [^2] [^3]
> $$
> \sigma'(x) = \sigma(x)\bigl(1 - \sigma(x)\bigr) \leq \frac{1}{4}
> $$

### Saturation

The sigmoid saturates at $1$ for large positive inputs and at $0$ for large negative inputs, where its gradient is close to zero. [^1] Since $\sigma' \leq \frac{1}{4}$, multiplying it across $K$ layers shrinks gradients by at least $4^{-K}$ (the vanishing gradient problem), so sigmoids are now mostly used as bounded gates rather than as hidden-layer activations. [^2] [^4]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, p. 429
[^2]: Dive into Deep Learning, Ch. 4.1.4, pp. 202-203
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 13.4.3, p. 449
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 13.4.3, pp. 448-449
