---
aliases: [Gaussian Linear Transformations]
tags: [statistics-probability]
status: refined
date created: Wednesday, November 9th 2022, 5:24:16 pm
date modified: Thursday, August 20th 2026, 6:55:52 pm
---

# Gaussian Linear Transformation

## Linear Transformation

Given a [Gaussian](Gaussian%20Distribution.md) [Random Variable](Random%20Variable.md) $X \sim \mathcal{N}(\mu, \Sigma)$ and a [Matrix](Matrix.md) $A$, the [Random Variable](Random%20Variable.md) $Y$ defined by the transformation $y = Ax$, the [Mean](Mean.md) and [Covariance Matrix](Covariance.md) can be computed as shown in the following

$$
\mathbb{E}[y]
= \mathbb{E}[Ax]
= A\mathbb{E}[x]
= A\mu
\atop
\mathbb{V}[y]
= \mathbb{V}[Ax]
= A\mathbb{V}[x] A^{\top}
= A\Sigma A^{\top}
$$

Since a linear transformation of a [Gaussian](Gaussian%20Distribution.md) [Random Variable](Random%20Variable.md) is again [Gaussian](Gaussian%20Distribution.md), $Y$ is fully described by these two moments

$$
p(y) = \mathcal{N}(y|A\mu, A \Sigma A^{\top})
$$

## Reverse Linear Transformation

Given a full-rank [Matrix](Matrix.md) $A \in \mathbb{R}^{M \times N}$ with $M \geq N$ and a [Gaussian](Gaussian%20Distribution.md) [Random Variable](Random%20Variable.md) $Y$ whose mean is a linear transformation of $x$, $p(y) = \mathcal{N}(y|Ax, \Sigma)$, the [Probability Density Function](Probability%20Density%20Function.md) $p(x)$ can be defined by using $x=A^{-1}y$ and applying the rules for [Linear Transformation](#Linear%20Transformation).

However, since $A$ is not always invertible, both sides must be multiplied by $A^{\top}$ to make it into a [Symmetric Positive Definite Matrix](Symmetric%20Positive%20Definite.md) $A^{\top}A$ (assuming $A$ has full column rank) and then invert that.

$$
y = Ax \Leftrightarrow (A^{\top}A)^{-1}A^{\top}y=x
$$

This leads to the following [Probability Density Function](Probability%20Density%20Function.md)

$$
p(x) = \mathcal{N}
(x|(A^{\top}A)^{-1}A^{\top}y,
(A^{\top}A)^{-1}A^{\top} \Sigma A (A^{\top}A)^{-1})
$$

## References

1. Mathematics for Machine Learning, pp. 198-204
