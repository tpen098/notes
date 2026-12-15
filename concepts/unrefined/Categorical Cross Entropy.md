---
aliases:
  - Discrete Cross Entropy
tags:
  - machine-learning
  - optimization
date created: Sunday, November 13th 2022, 9:42:15 pm
date modified: Friday, August 21st 2026, 3:45:15 pm
---


# Categorical Cross Entropy

## Definition

The [Discrete Cross Entropy](Categorical%20Cross%20Entropy.md) or [Categorical Cross Entropy](Categorical%20Cross%20Entropy.md) of the [Ground Truth](../Model%20Label.md) and prediction $y, \hat{y}$, both in terms of the discrete [Random Variable](../Random%20Variable.md) $X$, is defined as the [Expected Value](../Expected%20Value.md) with respect to the true distribution $P = y$ of the information content $-\log Q$ of the predicted distribution $Q = \hat{y}$, or equivalently the [Entropy](../Entropy.md) of $P$ plus the [Relative Entropy](../Kullback%E2%80%93Leibler%20Divergence.md) of $Q$ from $P$.

$$
\begin{align}
H(y, \hat{y})
&= H(y) + D_{KL}(y \mid\mid \hat{y}) \\
&= -\sum_{x \in X} y(x) \log(\hat{y}(x)) \\
\end{align}
$$
