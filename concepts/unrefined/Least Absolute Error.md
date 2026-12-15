---
aliases:
  - L1 Loss
  - Least Absolute Deviations
  - Least Absolute Residuals
  - Least Absolute Values
  - LAD
  - LAE
  - LAR
  - LAV
tags:
  - optimization
  - machine-learning
date created: Sunday, November 13th 2022, 10:16:27 am
date modified: Friday, August 21st 2026, 9:59:33 am
---

# Least Absolute Error

## Definition

The [Loss Function](Loss%20Function.md) can be defined using the [Manhattan Norm](../Manhattan%20Norm.md)

$$
\begin{align}
f(y_{n}, \hat{y}_{n})
&= \lVert y_{n} - \hat{y}_{n} \rVert_{1} \\
&= \sum_{i=1}^{M} \lvert \hat{y}_{n, i} - y_{n, i} \rvert
\end{align}
$$

## Normalization

The [L1 Loss](Least%20Absolute%20Error.md) can sometimes be factored by $\frac{1}{M}$ to normalize the [Loss Function](Loss%20Function.md) by the number of components $M$ of $y_{n} \in \mathbb{R}^{M}$. Averaging the loss over the samples instead gives the [Mean Absolute Error](Mean%20Absolute%20Error.md).

$$
\begin{align}
f(y_{n}, \hat{y}_{n})
&= \frac{1}{M}
\lVert y_{n} - \hat{y}_{n} \rVert_{1} \\
&= \frac{1}{M}
\sum_{i=1}^{M} \lvert \hat{y}_{n, i} - y_{n, i} \rvert
\end{align}
$$

## References
