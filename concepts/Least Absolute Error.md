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
status: refined
date created: Sunday, November 13th 2022, 10:16:27 am
date modified: Friday, August 21st 2026, 9:59:33 am
---

# Least Absolute Error

## Definition

The [Loss Function](Loss%20Function.md) can be defined using the [Manhattan Norm](Manhattan%20Norm.md) of the residual, i.e. the sum of the absolute errors of the $M$ components of $y_{n} \in \mathbb{R}^{M}$. [^1] [^2]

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

## Robustness

The [L2 Loss](Least%20Squares%20Error.md) penalizes deviations quadratically and is therefore sensitive to outliers; the [L1 Loss](Least%20Absolute%20Error.md) is a more robust alternative, because the [Derivative](Derivative.md) of $\lvert \hat{y} - y \rvert$ has constant magnitude $\pm 1$ however far an outlier lies. [^1] [^3] It is not differentiable at a zero residual, where its slope jumps from $-1$ to $+1$. [^4]

Minimizing the sum of absolute residuals is the [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md) of a regression model with Laplace-distributed noise, and for a linear model it can be solved as a [Linear Program](Linear%20Program.md). [^3] [^5]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5.2, p. 176
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5, p. 176
[^3]: Dive into Deep Learning, Ch. 2.1.3.3, p. 84
[^4]: Dive into Deep Learning, Ch. 2.1.3.3, p. 85
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 11.6.1, pp. 402-403
