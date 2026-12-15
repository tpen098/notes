---
aliases: [Gaussian Distributions, Normal Distribution, Gaussian, Normal, Gaussians]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 7:31:45 pm
date modified: Thursday, August 20th 2026, 6:55:24 pm
---

# Gaussian Distribution

## Univariate Probability Density Function

A continuous, univariate [Random Variable](Random%20Variable.md) with a [Gaussian Distribution](Gaussian%20Distribution.md) has the following [Probability Density Function](Probability%20Density%20Function.md)

$$
p(x|\mu, \sigma^2)
= \frac{1}{\sqrt{ 2\pi \sigma^2 }}
\exp\left( -\frac{(x-\mu)^2}{2\sigma^2} \right)
$$

Where $\mu \in \mathbb{R}$ is the [Mean](Mean.md), and $\sigma^2 > 0$ is the [Standard Deviation](Standard%20Deviation.md) squared, or the [Variance](Variance.md).

## Multivariate Probability Density Function

A continuous, multivariate [Random Variable](Random%20Variable.md) with a [Gaussian Distribution](Gaussian%20Distribution.md) has the following [Probability Density Function](Probability%20Density%20Function.md)

$$
p(x|\mu, \Sigma) =
(2\pi)^{-D/2}
\lvert \Sigma \rvert^{-1/2}
\exp\left( -\frac{1}{2}(x-\mu)^{\top}\Sigma^{-1}(x-\mu) \right)
$$

Where $\mu \in \mathbb{R}^D$ is the [Mean](Mean.md) vector, and $\Sigma$ is the (symmetric positive definite) [Covariance Matrix](Covariance.md) of the [Random Variable](Random%20Variable.md) with itself.

## Notation

The [Probability Density Function](Probability%20Density%20Function.md) is written as $p(x) = \mathcal{N}(x|\mu, \Sigma)$, and the [Random Variable](Random%20Variable.md) is said to be distributed as $X \sim \mathcal{N}(\mu, \Sigma)$

$$
p(x) = \mathcal{N}(x|\mu, \Sigma)
\atop
X \sim \mathcal{N}(\mu, \Sigma)
$$

## Exponential Family Representation

Consider a univariate [Gaussian Distribution](Gaussian%20Distribution.md) $\mathcal{N}(x|\mu, \sigma^2)$ and a [Sufficient Statistic](Fisher-Neyman%20Theorem.md) as shown

$$
\phi(x) =
\begin{bmatrix}
x \\ x^2 \\
\end{bmatrix}
$$

Then the [Gaussian Distribution](Gaussian%20Distribution.md) can be defined as member of the [Exponential Family](Exponential%20Family.md) as shown in the following

$$
\begin{align}
p(x|\theta)
&\propto \exp(\theta_{1}x+\theta_{2}x^{2})
\\
\theta
&= \begin{bmatrix}
\dfrac{\mu}{\sigma^2} \\ \dfrac{-1}{2 \sigma^2}
\end{bmatrix}
\\
p(x|\theta)
&\propto \exp
\left(\dfrac{x\mu}{\sigma^2}
- \dfrac{x^2}{2 \sigma^2} \right)
&\propto \exp
\left(-\dfrac{1}{2\sigma^2} (x-\mu)^2 \right)
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 198-204, 212
