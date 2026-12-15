---
aliases: [PCA]
tags: [machine-learning]
date created: Sunday, August 16th 2026, 1:15:04 pm
date modified: Sunday, August 23rd 2026, 12:03:15 pm
---

# Principal Component Analysis

## Definition

[Principal Component Analysis](Principal%20Component%20Analysis.md) is a dimensionality reduction method that finds a linear, orthogonal [Projection](../Projection.md) of centered data $x_{n} \in \mathbb{R}^{D}$ onto a lower-dimensional subspace $z_{n} \in \mathbb{R}^{M}$, $M < D$, such that reconstructing the data from the projection loses as little as possible in squared $\ell_2$ distance. [^1] With a [Matrix](../Matrix.md) $W \in \mathbb{R}^{D \times M}$ with [Orthonormal](../Orthonormal.md) columns, the [Low-Dimensional Encoding](Low-Dimensional%20Encoding.md) is $z = W^{\top}x$ and the [Low-Dimensional Decoding](Low-Dimensional%20Decoding.md) is $\hat{x} = Wz$, and PCA minimizes the average reconstruction error [^1] [^2]

$$
L(W) = \frac{1}{N} \sum_{n=1}^{N} \lVert x_{n} - W W^{\top} x_{n} \rVert_{2}^{2}
$$

The minimizer $W = U_{M}$ contains the $M$ eigenvectors with the largest eigenvalues of the [Empirical Covariance](../Empirical%20Covariance.md) matrix $S = \frac{1}{N} \sum_{n} x_{n} x_{n}^{\top}$; these directions are the principal components. [^1] [^3] [^4]

### Maximum Variance View

Minimizing the reconstruction error is equivalent to maximizing the [Variance](../Variance.md) of the projected data: the first principal component solves $\max_{w} w^{\top} S w$ subject to $\lVert w \rVert = 1$, which by a [Lagrange Multiplier](../Lagrange%20Multiplier.md) gives the [Eigenvalue Equation](../Eigenvalue%20Equation.md) $S w = \lambda w$ with projected variance $\lambda$. [^3] [^4]

### Practical Notes

- Standardizing each feature (i.e. using the correlation matrix instead of the covariance matrix) prevents PCA from being misled by directions whose variance is high only because of the measurement scale [^5]
- PCA can equivalently be computed from the truncated [Singular Value Decomposition](../Singular%20Value%20Decomposition.md) of the centered data matrix, which is often preferable computationally [^6]
- [Probabilistic Principal Component Analysis](Probabilistic%20Principal%20Component%20Analysis.md) recovers PCA as a maximum likelihood latent variable model [^1]

The step-by-step procedure is described in [Deterministic Principal Component Analysis](Deterministic%20Principal%20Component%20Analysis.md).

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 20.1, p. 657
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2, p. 659
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2.1, p. 660
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2.2, p. 661
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.3.1, p. 662
[^6]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.3.3, p. 663
