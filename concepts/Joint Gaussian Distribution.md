---
aliases: [Joint Gaussian, Joint Gaussian Distributions]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 9:02:49 pm
date modified: Sunday, August 23rd 2026, 11:53:38 am
---

# Joint Gaussian Distribution

## Definition

---

Given two continuous, multivariate [Random Variables](Random%20Variable.md) $X, Y$ that are jointly Gaussian with marginals $p(X) \sim \mathcal{N}(\mu_{X}, \Sigma_{X}), p(Y) \sim \mathcal{N}(\mu_{Y}, \Sigma_{Y})$, the [Joint Gaussian Distribution](Joint%20Gaussian%20Distribution.md) is written in the following notation

$$
p(x, y) = \mathcal{N}
\left(
\begin{bmatrix}
\mu_{x} \\ \mu_{y}
\end{bmatrix},
\begin{bmatrix}
\Sigma_{xx} & \Sigma_{xy} \\
\Sigma_{yx} & \Sigma_{yy}
\end{bmatrix}
\right)
$$

Where the diagonal components $\Sigma_{xx}, \Sigma_{yy}$ are marginal [Covariance Matrices](Covariance.md) for the [Variance](Variance.md) of $x$ and $y$ respectively, and $\Sigma_{xy}, \Sigma_{yx}$ are the cross-[Covariance Matrices](Covariance.md) between $x$ and $y$.

## References

1. Mathematics for Machine Learning, pp. 198-199
