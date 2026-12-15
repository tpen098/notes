---
aliases: [Empirical Covariances, Population Covariance, Population Covariances, Sample Covariance, Sample Covariances]
tags: [linear-algebra, statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 5:39:47 pm
date modified: Thursday, August 20th 2026, 6:26:41 pm
---

# Empirical Covariance

## Definition

The [Empirical Covariance](Empirical%20Covariance.md) is a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) $D \times D$ [Matrix](Matrix.md) estimating the [Covariance](Covariance.md) from a finite [Dataset](Dataset.md) of $N$ observations $x_1, \dots, x_N \in \mathbb{R}^D$, where each $x_n = [x_{n1}, \dots, x_{nD}]^{\top}$ holds one value per [Variable](Variable.md). It is defined with the [Empirical Mean](Empirical%20Mean.md) $\bar{x}$ as shown in the following

$$
\Sigma :=
\frac{1}{N}
\sum_{n=1}^N (x_{n}-\bar{x})(x_{n}-\bar{x})^{\top}
$$

> [!warning]
> The $\frac{1}{N}$ factor gives the biased (maximum likelihood) estimate. The unbiased sample covariance uses $\frac{1}{N-1}$ instead, and the population covariance is the true covariance of the distribution, not this estimate.

## References
1. Mathematics for Machine Learning, Ch. 6, pp. 192-193
