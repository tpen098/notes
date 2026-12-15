---
tags: [linear-algebra]
status: refined
aliases: [Singular Value Matrices]
date created: Wednesday, October 19th 2022, 7:10:31 pm
date modified: Friday, August 21st 2026, 2:57:00 pm
---

# Singular Value Matrix

## Definition

The [Singular Value Matrix](Singular%20Value%20Matrix.md) $\Sigma \in \mathbb{R}^{m \times n}$ is similar to a [Diagonal Matrix](Diagonal%20Matrix.md) wherein it only has diagonal components $\sigma_i \geq 0$ called _singular values_ (ordered $\sigma_1 \geq \sigma_2 \geq \ldots$) and zero for all other elements. However, a key distinction is that it is not always a [Square Matrix](Square%20Matrix.md) so it must use zero padding.

### $m > n$

$$
\Sigma =
\begin{bmatrix}
	\sigma_1 & \ldots & 0 \\
	0 & \ddots & 0 \\
	0 & \ldots & \sigma_n \\
	0 & \ldots & 0 \\
	\vdots & & \vdots \\
	0 & \ldots & 0 \\
\end{bmatrix}
$$

### $m < n$

$$
\Sigma =
\begin{bmatrix}
	\sigma_1 & \ldots & 0 & 0 & \ldots & 0\\
	0 & \ddots & 0 & \vdots & & \vdots\\
	0 & \ldots & \sigma_m & 0 & \ldots & 0 \\
\end{bmatrix}
$$

> [!note] Equal row and column length
> For $n = m$, the [Singular Value Matrix](Singular%20Value%20Matrix.md) reverts back into a [Diagonal Matrix](Diagonal%20Matrix.md).

## Uniqueness of the Singular Value Matrix

For a given [Matrix](Matrix.md) $A$, the [Singular Value Matrix](Singular%20Value%20Matrix.md) of its [Singular Value Decomposition](Singular%20Value%20Decomposition.md) is unique (with the singular values in descending order), whereas $U$ and $V$ are in general not unique.

## References

1. Mathematics for Machine Learning, Ch.4, pp. 119-120
