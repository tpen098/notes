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

The [Cross Entropy](Cross%20Entropy.md) of the [Ground Truth](../Model%20Label.md) and prediction $y, \hat{y}$, both in terms of the continuous [Random Variable](../Random%20Variable.md) $X$, is defined as the [Inner Product](../Inner%20Product%20of%20Functions.md) of the truth $y$ with the negative [Logarithm](Logarithm.md) of the prediction $-\log \hat{y}$, i.e. the [Integral](Integral.md) of their product with respect to $X$.

$$
\begin{align}
H(y, \hat{y})
&= \langle y, -\log(\hat{y}) \rangle \\
&= - \int_{a}^{b} y \log(\hat{y}) \, dx
\end{align}
$$
