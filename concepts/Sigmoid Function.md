---
aliases:
  - Sigmoid Functions
tags:
  - mathematics/functions
status: refined
date created: Friday, August 21st 2026, 2:52:33 pm
date modified: Friday, August 21st 2026, 2:52:42 pm
---

# Sigmoid Function

## Definition

The (logistic) [Sigmoid Function](Sigmoid%20Function.md) is the S-shaped [Function](Function.md) that maps the whole real line to the interval between $0$ and $1$, which lets its output be interpreted as a [Probability](Probability.md). [^1] [^2]

$$
\sigma(x) = \frac{1}{1 + e^{-x}} = \frac{e^{x}}{1 + e^{x}}
$$

It can be thought of as a "soft" version of the Heaviside step function $H(x) = \mathbb{I}(x > 0)$. [^2]

### Properties

- Symmetry: $1 - \sigma(x) = \sigma(-x)$ [^3]
- [Derivative](Derivative.md): $\frac{d}{dx}\sigma(x) = \sigma(x)\bigl(1 - \sigma(x)\bigr)$ [^3]
- Its [Inverse](Inverse.md) is the logit (log-odds) function $\sigma^{-1}(p) = \log\left(\frac{p}{1-p}\right)$, using the natural [Logarithm](Logarithm%20Function.md) [^3]
- It is related to the [Hyperbolic Tangent Function](Hyperbolic%20Tangent%20Function.md) by $\tanh(x) = 2\sigma(2x) - 1$ [^4]

> [!NOTE] Use in Machine Learning
> In binary classification, the sigmoid turns an unconstrained score (logit) $a$ into the parameter $\sigma(a)$ of a [Bernoulli Distribution](Bernoulli%20Distribution.md), and as the [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md) it is used as an [Activation Function](Activation%20Function.md). [^1] [^5]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 2.4.2, pp. 51-52
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 2.4.2, p. 52
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 2.4.2, p. 51
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 13.4.3, p. 448
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, p. 429
