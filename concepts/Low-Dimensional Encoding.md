---
aliases: []
tags:
  - machine-learning
status: refined
date created: Friday, August 21st 2026, 3:46:04 pm
date modified: Friday, August 21st 2026, 3:46:23 pm
---

# Low-Dimensional Encoding

## Definition

A [Low-Dimensional Encoding](Low-Dimensional%20Encoding.md) is a mapping $f_{e}: \mathbb{R}^{D} \to \mathbb{R}^{M}$, $M < D$, called the encoder, that sends a data point $x$ to a low-dimensional representation $z = f_{e}(x)$, the latent vector, whose values are not observed in the data. [^1] [^2] It is paired with a [Low-Dimensional Decoding](Low-Dimensional%20Decoding.md) $f_{d}$ that maps $z$ back to the data space, and the two are trained so that the reconstruction $r(x) = f_{d}(f_{e}(x))$ is close to $x$, e.g. by minimizing $\lVert r(x) - x \rVert_{2}^{2}$. [^2]

### Linear Encoding

In [Principal Component Analysis](Principal%20Component%20Analysis.md), the encoding is the [Linear Mapping](Linear%20Mapping.md) given by a [Matrix](Matrix.md) $W \in \mathbb{R}^{D \times M}$ with [Orthonormal](Orthonormal.md) columns, which orthogonally [Projects](Projection.md) the data onto the subspace spanned by the columns of $W$: [^3] [^4]

$$
z = W^{\top} x, \qquad z_{i} = w_{i}^{\top} x
$$

> [!NOTE] Nonlinear Encoders
> Autoencoders replace the linear map with a nonlinear one, e.g. a neural network; a model with nonlinear encoder and decoder is strictly more powerful than PCA. [^2] [^5]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2, p. 659
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 20.3, p. 679
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 20.1, p. 657
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 20.1.2.1, p. 660
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 20.3.1, p. 680
