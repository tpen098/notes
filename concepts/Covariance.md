---
aliases: [Covariances, Covariance Matrix, Covariance Matrices]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 2:52:29 pm
date modified: Sunday, August 16th 2026, 11:20:58 pm
---
# Covariance

## Univariate Definition

The [Covariance](Covariance.md) between two univariate [Random Variables](Random%20Variable.md) $X, Y \in \mathbb{R}$ is given by the expected product of their deviations from their respective means as shown

$$
Cov_{X, Y}[x, y] := \mathbb{E}_{X, Y}
[(x-\mathbb{E}_{X}[x])(y-\mathbb{E}_{Y}[y])]
$$

Using the linearity of [Expectations](Expected%20Value.md), the definition can be rewritten as the [Expected Value](Expected%20Value.md) of the products minus the product of the [Means](Mean.md) as shown

$$
Cov_{X, Y}
= \mathbb{E}_{X, Y} [xy]
- \mathbb{E}_{X} [x] \mathbb{E}_{Y} [y]
$$

## Multivariate Definition

The [Covariance](Covariance.md) between two multivariate [Random Variables](Random%20Variable.md) $X \in \mathbb{R}^D, Y \in \mathbb{R}^E$ can be defined using [Matrix Transpose](Matrix%20Transpose.md) as shown in the following

$$
\begin{align}
Cov[x, y]
&= \mathbb{E}_{X, Y}
[(x-\mathbb{E}_{X}[x])(y-\mathbb{E}_{Y}[y])^{\top}] \\
&= \mathbb{E}_{X, Y} [xy^{\top}]
- \mathbb{E}_{X} [x] \mathbb{E}_{Y} [y]^{\top} \\
&= Cov[y, x]^{\top}
\end{align}
$$

## Covariance Matrix

 Alternatively, the [Covariance](Covariance.md) between two multivariate [Random Variables](Random%20Variable.md) $X \in \mathbb{R}^D, Y \in \mathbb{R}^E$ can be arranged into a [Matrix](Matrix.md) known as the cross-[Covariance Matrix](Covariance.md) as shown below. When $Y = X$, this is the [Covariance Matrix](Covariance.md) $\mathbb{V}_{X}[x] = Cov[x, x]$, which is symmetric positive semidefinite

$$
Cov_{X, Y}[x, y] =
\begin{bmatrix}
Cov[x_{1}, y_{1}] & \dots & Cov[x_{1}, y_{E}] \\
\vdots & \ddots & \vdots \\
Cov[x_{D}, y_{1}] & \dots & Cov[x_{D}, y_{E}]
\end{bmatrix}
$$

## Covariance of an Affine Transformation

Given a [Random Variable](Random%20Variable.md) $X$ with [Mean](Mean.md) $\mu = \mathbb{E}[x]$ and an [Affine Transformation](Affine%20Transformation.md) $y = Ax + b$, the [Covariance](Covariance.md) is defined as the following

$$
\begin{align}
Cov[x, y]
&= \mathbb{E}[x(Ax+b)^{\top}]
- \mathbb{E}[x]\mathbb{E}[Ax+b]^{\top} \\
&= \mathbb{E}[x]b^{\top}
+ \mathbb{E}[xx^{\top}] A^{\top}
- \mu b^{\top}
- \mu \mu^{\top}A^{\top} \\
&= \mu b^{\top} - \mu b^{\top}
+ (\mathbb{E}[xx^{\top}] - \mu \mu^{\top})A^{\top} \\
&= \mathbb{V}_{X}[x]A^{\top}
\end{align}
$$

> [!NOTE] Bias
> The Bias of the Affine Transformation doesn't affect the final [Covariance](Covariance.md)

## References

1. Mathematics for Machine Learning, pp. 187-191, 194
