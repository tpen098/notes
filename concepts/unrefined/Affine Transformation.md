---
aliases: [Affine Transformations]
tags: [statistics-probability]
date created: Thursday, August 20th 2026, 6:33:10 pm
date modified: Sunday, August 23rd 2026, 12:01:06 pm
---

# Affine Transformation

## Definition

An [Affine Transformation](Affine%20Transformation.md) is a [Linear Mapping](../Linear%20Mapping.md) followed by a constant translation, $f(x) = Ax + b$ with a [Matrix](../Matrix.md) $A$ and an offset vector $b$; in the scalar-valued case $f(x) = a^{\top}x + b$. [^1] [^2] For $b \neq 0$ it is not linear, since it does not leave the origin fixed. [^3]

$$
f(x) = Ax + b
$$

In machine learning, the "linear" model $\hat{y} = w^{\top}x + b$ with weights $w$ and bias $b$ is strictly an affine function of the features. [^1] [^4]

### Moments of an Affine Transformation

If $x$ is a random vector with [Mean](../Mean.md) $\mu$ and [Covariance](../Covariance.md) $\Sigma$, then $y = Ax + b$ has [^2]

$$
\mathbb{E}[y] = A\mu + b, \qquad \operatorname{Cov}[y] = A \Sigma A^{\top}
$$

In the scalar case, $\mathbb{V}[cX + d] = c^{2}\,\mathbb{V}[X]$: the shift drops out of the [Variance](../Variance.md) while the scale factor comes out squared. [^5]

### Homogeneous Coordinates

Adding a constant coordinate turns an affine transformation into a linear one: $w^{\top}x + b = \tilde{w}^{\top}\tilde{x}$ with $\tilde{w} = [b, w]$ and $\tilde{x} = [1, x]$. [^4] Likewise, an affine transformation of the plane acts on homogeneous coordinates $(x, y, 1)$ as a $3 \times 3$ [Matrix](../Matrix.md) whose last row is $(0, 0, 1)$. [^6]

## References

[^1]: Dive into Deep Learning, Ch. 2.1.1.2, pp. 74-75
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 2.8.4, pp. 69-70
[^3]: Linear Algebra (Hefferon), Topic: Computer Graphics, p. 394
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.1.5, p. 8
[^5]: Dive into Deep Learning, Ch. 24.1.2.2, p. 2313
[^6]: Linear Algebra (Hefferon), Topic: Computer Graphics, p. 396
