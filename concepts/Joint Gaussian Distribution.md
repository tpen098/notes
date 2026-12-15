---
aliases: [Joint Gaussian, Joint Gaussian Distributions]
tags: [statistics-probability]
status: refined
date created: 2022-11-06T21:02:49
date modified: 2026-08-23T11:53:38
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
