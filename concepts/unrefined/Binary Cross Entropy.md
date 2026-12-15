---
aliases: []
tags:
  - optimization
  - statistics-probability
  - machine-learning
date created: Tuesday, November 15th 2022, 1:17:26 pm
date modified: Friday, August 21st 2026, 3:46:42 pm
---

# Binary Cross Entropy

## Definition

The [Binary Cross Entropy](Binary%20Cross%20Entropy.md) is the [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md) of the ground truth and prediction $y, \hat{y}$, both in terms of the [Random Variable](../Random%20Variable.md) $X$ that has a [Bernoulli Distribution](../Bernoulli%20Distribution.md). It is defined as shown in the following:

$$
H(y, \hat{y}) =
-\sum_{i}
\left[ y_{i}\log(\hat{y}_{i}) +(1-y_{i})\log(1-\hat{y}_{i}) \right]
$$
