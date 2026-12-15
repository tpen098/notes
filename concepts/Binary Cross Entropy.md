---
aliases: []
tags:
  - optimization
  - statistics-probability
  - machine-learning
status: refined
date created: Tuesday, November 15th 2022, 1:17:26 pm
date modified: Friday, August 21st 2026, 3:46:42 pm
---

# Binary Cross Entropy

## Definition

The [Binary Cross Entropy](Binary%20Cross%20Entropy.md) is the [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md) for two classes, i.e. between a ground truth $y \in \{0, 1\}$ and a predicted probability $\hat{y} \in [0, 1]$ of class $1$, both describing a [Random Variable](Random%20Variable.md) $X$ that has a [Bernoulli Distribution](Bernoulli%20Distribution.md). [^1]

$$
H(y, \hat{y}) =
-\left[ y\log(\hat{y}) +(1-y)\log(1-\hat{y}) \right]
$$

Only one of the two terms is nonzero: the loss is $-\log \hat{y}$ if $y = 1$ and $-\log(1 - \hat{y})$ if $y = 0$. [^1]

> [!NOTE] Logistic Regression
> In binary logistic regression the prediction is $\hat{y}_{n} = \sigma(w^{\top}x_{n})$ with the [Sigmoid Function](Sigmoid%20Function.md) $\sigma$, and the negative log likelihood of the Bernoulli model, scaled by the dataset size $N$, is the [Batch Cross Entropy](Batch%20Cross%20Entropy.md) [^1]
> $$
> \text{NLL}(w) = -\frac{1}{N} \sum_{n=1}^{N} \left[ y_{n}\log(\hat{y}_{n}) + (1-y_{n})\log(1-\hat{y}_{n}) \right]
> $$

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 10.2.3.1, p. 342
