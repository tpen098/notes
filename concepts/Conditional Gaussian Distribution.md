---
aliases: [Conditional Gaussian, Conditional Gaussian Distributions]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 8:46:34 pm
date modified: Sunday, August 16th 2026, 10:59:43 pm
---

# Conditional Gaussian Distribution

## Definition

Given a [Joint Gaussian Distribution](Joint%20Gaussian%20Distribution.md) of $x$ and $y$, the [Conditional Gaussian Distribution](Conditional%20Gaussian%20Distribution.md) $p(x|y)$ is a [Gaussian Distribution](Gaussian%20Distribution.md) given as the following

$$
\begin{align}
p(x|y)
&= \mathcal{N}(\mu_{x|y}, \Sigma_{x|y}) \\
\mu_{x|y}
&= \mu_{x} + \Sigma_{xy}\Sigma_{yy}^{-1}(y-\mu_{y}) \\
\Sigma_{x|y}
&= \Sigma_{xx} - \Sigma_{xy}\Sigma_{yy}^{-1} \Sigma_{yx}
\end{align}
$$

Where the diagonal components $\Sigma_{xx}, \Sigma_{yy}$ are marginal [Covariance Matrices](Covariance.md) for the [Variance](Variance.md) of $x$ and $y$ respectively, and $\Sigma_{xy}, \Sigma_{yx}$ are the cross-[Covariance Matrices](Covariance.md) between $x$ and $y$.

## References

1. Mathematics for Machine Learning, p. 199
