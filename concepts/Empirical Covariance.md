---
aliases: [Empirical Covariances, Population Covariance, Population Covariances, Sample Covariance, Sample Covariances]
tags: [linear-algebra]
date created: Sunday, November 6th 2022, 5:39:47 pm
date modified: Thursday, August 20th 2026, 6:26:41 pm
---

# Empirical Covariance

## Definition

The [Empirical Covariance](Empirical%20Covariance.md) is a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) [Matrix](Matrix.md) representing the [Covariance](Covariance.md) of the observations in the finite [Dataset](Dataset.md) $n \in N$ for each [Variable](Variable.md) $x_n(n) = [x_{1}(n), \dots, x_{D}(n)]$, defined with the [Empirical Mean](Empirical%20Mean.md) as shown in the following

$$
\Sigma :=
\frac{1}{N}
\sum_{n=1}^N (x_{n}-\bar{x})(x_{n}-\bar{x})^{\top}
$$

## References
1. Mathematics for Machine Learning, pp. 192-193
