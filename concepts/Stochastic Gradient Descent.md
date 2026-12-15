---
aliases: [SGD]
tags: [optimization, machine-learning]
status: refined
date created: Tuesday, November 15th 2022, 1:49:56 pm
date modified: Friday, August 21st 2026, 3:16:51 pm
---

# Stochastic Gradient Descent

## Definition

In standard [Gradient Descent](Gradient%20Descent.md), the entire [Dataset](Dataset.md) is used to estimate the [Gradient](Partial%20Derivative.md) of a [Function](Function.md) to determine its minimum. If the [Dataset](Dataset.md) is too large, the [Gradient Descent](Gradient%20Descent.md) can opt to use random samples of the [Dataset](Dataset.md), _mini-batch_ $\mathcal{B}_{i}$ drawn anew at every step, for an approximation of the [Gradient](Partial%20Derivative.md) instead. [^1]

$$
\begin{align}
f(\theta) &
= \sum_{n=1}^{N} f_{n}(\theta) \\
\theta_{i+1} &
= \theta_{i}
- \epsilon_{i}
  \sum_{n \in \mathcal{B}_{i}} ((\nabla f_{n}) (\theta_{i}))
^ {\top}
, \mathcal{B}_{i} \subseteq \{ 1, \dots, N \}, \lvert \mathcal{B}_{i} \rvert = n_{s} \leq N \\
\end{align}
$$

## References

[^1]: Mathematics for Machine Learning, pp. 231-233
