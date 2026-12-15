---
aliases:
  - Cross Entropies
tags:
  - optimization
  - statistics-probability
  - machine-learning
date created: Sunday, November 13th 2022, 9:42:15 pm
date modified: Friday, August 21st 2026, 3:45:48 pm
---

# Cross Entropy

## Definition

The [Cross Entropy](Cross%20Entropy.md) from a true distribution $p$ (the [Ground Truth](../Model%20Label.md) $y$) to a model distribution $q$ (the prediction $\hat{y}$) of a [Random Variable](../Random%20Variable.md) $X$ is the average surprisal $-\log q(x)$ of a believer in $q$ on outcomes drawn from $p$, i.e. the [Expected Value](../Expected%20Value.md) under $p$ of the negative [Logarithm](Logarithm.md) of $q$. [^1] Here $p$ and $q$ are [Probability Mass Functions](../Probability%20Mass%20Function.md) or [Probability Density Functions](../Probability%20Density%20Function.md). [^2]

$$
H(p, q) = -\mathbb{E}_{x \sim p}\left[ \log q(x) \right]
$$

For a discrete $X$ this is the [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md) $-\sum_{x} p(x) \log q(x)$, and for a continuous $X$ the expectation is the [Integral](Integral.md) over the support of $X$: [^2] [^3] [^5]

$$
H(p, q) = -\int p(x) \log q(x) \, dx
$$

### Properties

- It decomposes into the [Entropy](../Entropy.md) of $p$ plus the [Relative Entropy](../Kullback%E2%80%93Leibler%20Divergence.md) of $q$ from $p$: $H(p, q) = H(p) + D_{KL}(p \parallel q)$ [^1] [^4]
- By [Gibbs' Inequality](../Gibbs%E2%80%99%20Inequality.md), $H(p, q) \geq H(p)$ with equality if and only if $q = p$ [^1]
- Since $H(p)$ does not depend on $q$, minimizing the cross entropy in $q$ is equivalent to minimizing the KL divergence [^1] [^4]
- Its interpretation in coding: the expected number of bits needed to compress samples from $p$ with a code designed for $q$ [^3]

> [!NOTE] Loss Function
> Minimizing the cross entropy from the empirical data distribution to a model is the same as minimizing the average negative log likelihood, i.e. [Maximum Likelihood Estimation](../Maximum%20Likelihood%20Estimation.md); this is why it is used as a [Loss Function](Loss%20Function.md) for classification. [^1] [^5]

## References

[^1]: Dive into Deep Learning, Ch. 25.1.2.3, p. 2558
[^2]: Dive into Deep Learning, Ch. 25.1.2.1, p. 2556
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 6.1.2, p. 209
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.6.1, p. 178
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 6.2.5, pp. 215-216
