---
aliases: [L2 Loss, Least-Squares Loss, Squared Error Loss]
tags: [optimization, machine-learning]
date created: Sunday, November 13th 2022, 10:19:14 am
date modified: Friday, August 21st 2026, 10:00:34 am
---

# Least Squares Error

## Definition

The [Loss Function](unrefined/Loss%20Function.md) can be defined using the [Dot Product](Dot%20Product.md) [^1]

$$
\begin{align}
f(y_{n}, \hat{y}_{n})
&= \lVert y_{n} - \hat{y}_{n} \rVert_{2}^{2} \\
&= \sum_{i=1}^{M} (y_{n, i} - \hat{y}_{n, i} )^2 \\
&= (y_{n} - \hat{y}_{n})^{\top}(y_{n} -\hat{y}_{n}) \\
\end{align}
$$

## Normalization

The [[Least Squares Error|L2 Loss]] can sometimes be factored by $\frac{1}{M}$ to normalize the [[Loss Function]] by the number of components $M$ of $y_{n} \in \mathbb{R}^{M}$. Averaging the loss over the samples instead gives the [[Mean Squared Error]].

$$
\begin{align}
f(y_{n}, \hat{y}_{n})
&= \frac{1}{M}
\lVert y_{n} - \hat{y}_{n} \rVert_{2}^{2} \\
&= \frac{1}{M}
\sum_{i=1}^{M} (y_{n, i} - \hat{y}_{n, i} )^2 \\
&= \frac{1}{M}
(y_{n} - \hat{y}_{n})^{\top}(y_{n} -\hat{y}_{n}) \\
\end{align}
$$

## Square Root Application

The [[Root Function|Square Root Function]] may be applied to the entirety of the [[Least Squares Error|L2 Loss]], giving the [[Euclidean Norm]] of the residual. Since the square root is monotonically increasing, the minimizer is unchanged, although the [[Partial Derivative|Gradient]] differs.

$$
\begin{align}
f(y_{n}, \hat{y}_{n})
&= \lVert y_{n} - \hat{y}_{n} \rVert_{2} \\
&= \sqrt{ \sum_{i=1}^{M} (y_{n, i} - \hat{y}_{n, i} )^2} \\
&= \sqrt{(y_{n}-\hat{y}_{n})^{\top}(y_{n} -\hat{y}_{n})} \\
\end{align}
$$

## References

[^1]: Mathematics for Machine Learning, pp. 260-261
