---
aliases:
  - Mean Cross Entropy
  - Batch Cross Entropies
tags:
  - optimization
  - statistics-probability
  - machine-learning
status: refined
date created: Tuesday, November 15th 2022, 1:14:08 pm
date modified: Friday, August 21st 2026, 3:47:52 pm
---

# Batch Cross Entropy

## Definition

The [Batch Cross Entropy](Batch%20Cross%20Entropy.md) is the [Empirical Mean](Empirical%20Mean.md) of the [Cross Entropy](Cross%20Entropy.md), [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md), or [Binary Cross Entropy](Binary%20Cross%20Entropy.md). It is defined as the following: [^1] [^2] [^3]

$$
H_{b}(y, \hat{y}) =
\frac{1}{b_{n}}
\sum_{b=1}^{b_{n}}
H(y_{b}, \hat{y}_{b})
$$

With one-hot labels, each term reduces to the negative log probability of the true class $c_{b}$, so the batch cross entropy is the average negative log likelihood of the batch: [^3]

$$
H_{b}(y, \hat{y}) = -\frac{1}{b_{n}} \sum_{b=1}^{b_{n}} \log \hat{y}_{b, c_{b}}
$$

> [!NOTE] Maximum Likelihood
> Minimizing the batch cross entropy is therefore equivalent to [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md) of the model's parameters. [^1] [^4]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 10.3.2.1, p. 351
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 10.2.3.1, p. 342
[^3]: Dive into Deep Learning, Ch. 25.1.3, p. 2560
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 6.2.5, p. 216
