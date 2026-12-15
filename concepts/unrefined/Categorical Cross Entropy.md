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

The [[Categorical Cross Entropy|Discrete Cross Entropy]] or [[Categorical Cross Entropy]] of the [[Model Label|Ground Truth]] and prediction $y, \hat{y}$, both in terms of the discrete [[Random Variable]] $X$, is defined as the [[Expected Value]] with respect to the true distribution $P = y$ of the information content $-\log Q$ of the predicted distribution $Q = \hat{y}$, or equivalently the [[Entropy]] of $P$ plus the [[Kullback–Leibler Divergence|Relative Entropy]] of $Q$ from $P$.

$$
\begin{align}
H(y, \hat{y})
&= H(y) + D_{KL}(y \mid\mid \hat{y}) \\
&= -\sum_{x \in X} y(x) \log(\hat{y}(x)) \\
\end{align}
$$
