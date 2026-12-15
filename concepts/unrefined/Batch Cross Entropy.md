---
aliases:
  - Mean Cross Entropy
  - Batch Cross Entropies
tags:
  - optimization
  - statistics-probability
  - machine-learning
date created: Tuesday, November 15th 2022, 1:14:08 pm
date modified: Friday, August 21st 2026, 3:47:52 pm
---

# Batch Cross Entropy

## Definition

The [Batch Cross Entropy](Batch%20Cross%20Entropy.md) is the [Empirical Mean](../Empirical%20Mean.md) of the [Cross Entropy](Cross%20Entropy.md), [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md), or [Binary Cross Entropy](Binary%20Cross%20Entropy.md). It is defined as the following:

$$
H_{b}(y, \hat{y}) =
\frac{1}{b_{n}}
\sum_{b=1}^{b_{n}}
H(y_{b}, \hat{y}_{b})
$$
