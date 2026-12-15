---
aliases: [Variances]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 3:03:05 pm
date modified: Friday, August 21st 2026, 3:42:47 pm
---

# Variance

## Univariate Definition

The [Covariance](Covariance.md) of a univariate [Random Variable](Random%20Variable.md) $X$ with itself $Cov[x, x]$ is referred to as the [Variance](Variance.md) $\mathbb{V}_{X}[x]$.

$$
\mathbb{V}_{X}[x]
= Cov_{X, X}[x, x]
= \mathbb{E}_{X, X}[x^2] - \mathbb{E}_{X}[x]^2
$$

Equivalently, with $\mu = \mathbb{E}_{X}[x]$ the [Mean](Mean.md) of the [Random Variable](Random%20Variable.md), the [Variance](Variance.md) is the expected squared deviation from the [Mean](Mean.md) [^1][^2]

$$
\mathbb{V}_{X}[x] := \mathbb{E}_{X}[(x-\mu)^2]
$$

## Covariance Matrix

 Alternatively, the [Variance](Variance.md) between a multivariate [Random Variables](Random%20Variable.md) $X \in \mathbb{R}^D$ with itself can be defined using a [Covariance Matrix](Covariance.md) as shown in the following

$$
\mathbb{V}_{X}[x] = Cov_{X, X}[x, x] =
\begin{bmatrix}
Cov[x_{1}, x_{1}] & \dots & Cov[x_{1}, x_{D}] \\
\vdots & \ddots & \vdots \\
Cov[x_{D}, x_{1}] & \dots & Cov[x_{D}, x_{D}]
\end{bmatrix}
$$

## Variance of Random Variable Sums

The [Variance](Variance.md) of the sum of two [Random Variables](Random%20Variable.md) $X, Y$ can be redefined as the following

$$
\mathbb{V}[x+y]
= \mathbb{V}[x]
+ \mathbb{V}[y]
+ Cov[x, y]
+ Cov[y, x]
$$

## Variance of Random Variable Differences

The [Variance](Variance.md) of the difference of two [Random Variables](Random%20Variable.md) $X, Y$ can be redefined as the following

$$
\mathbb{V}[x-y]
= \mathbb{V}[x]
+ \mathbb{V}[y]
- Cov[x, y]
- Cov[y, x]
$$

## Variance of an Affine Transformation

Given a [Random Variable](Random%20Variable.md) $X$ with an [Affine Transformation](Affine%20Transformation.md) $y = Ax + b$, the [Variance](Variance.md) is defined as the following

$$
\mathbb{V}_{Y}[y]
= V_{X}[Ax+b]
= V_{X}[Ax]
= A V_{X}[x] A^{\top}
$$

> [!NOTE] Bias
> The Bias of the Affine Transformation doesn't affect the final [Variance](Variance.md)

## References

[^1]: Mathematics for Machine Learning, pp. 190, 193-194
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.3, pp. 1194-1195
