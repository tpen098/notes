---
aliases: []
tags:
  - machine-learning
status: refined
date created: Friday, August 21st 2026, 3:46:02 pm
date modified: Friday, August 21st 2026, 3:46:29 pm
---

# Low-Dimensional Decoding

## Definition

A [Low-Dimensional Decoding](Low-Dimensional%20Decoding.md) is a mapping $f_{d}: \mathbb{R}^{M} \to \mathbb{R}^{D}$, $M < D$, called the decoder, that maps a low-dimensional representation $z$, produced by a [Low-Dimensional Encoding](Low-Dimensional%20Encoding.md) $f_{e}$, back to the data space. [^1] The composition $r(x) = f_{d}(f_{e}(x))$ is the reconstruction of $x$, and its quality is measured by the reconstruction error, e.g. $\lVert r(x) - x \rVert_{2}^{2}$. [^1] [^2]

### Linear Decoding

In [Principal Component Analysis](Principal%20Component%20Analysis.md), the decoding is the [Linear Mapping](Linear%20Mapping.md) given by the same [Matrix](Matrix.md) $W \in \mathbb{R}^{D \times M}$ with [Orthonormal](Orthonormal.md) columns that defines the encoding, so each $x$ is approximated by a [Linear Combination](Linear%20Combination.md) of the columns $w_{k}$ weighted by the latent values: [^2] [^3]

$$
\hat{x} = W z = \sum_{k=1}^{M} z_{k} w_{k}
$$

Encoding and decoding in succession gives $\hat{x} = W W^{\top} x$, the orthogonal [Projection](Projection.md) of $x$ onto the principal subspace, and PCA chooses $W$ to minimize the average reconstruction error $\frac{1}{N} \sum_{n} \lVert x_{n} - W W^{\top} x_{n} \rVert_{2}^{2}$. [^2] [^4]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 20.3, p. 679
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 20.1, p. 657
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2, p. 659
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2.1, p. 660
