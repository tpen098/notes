---
aliases:
  - Bilinear
  - Bilinear Mappings
tags:
  - mathematics
  - linear-algebra
status: refined
date created: Tuesday, September 20th 2022, 1:14:00 pm
date modified: Tuesday, August 18th 2026, 9:22:16 pm
---

# Bilinear Mapping

## Statement

Let $V$ be a [Vector Space](Vector%20Space.md) and $\Omega: V \times V \rightarrow \mathbb{R}$ be a [Bilinear Mapping](Bilinear%20Mapping.md) that takes two [Vectors](Vector%20Space.md) and maps them to a real number.

## Properties

Consider a [Vector Space](Vector%20Space.md) $V$, for all $x, y, z \in V, \lambda, \psi \in \mathbb{R}$, the following holds for a [Bilinear Mapping](Bilinear%20Mapping.md):

$$
\begin{align}
	\Omega (\lambda x + \psi y, z)
	&= \lambda \Omega(x, z) + \psi \Omega(y, z)
	\\
	\Omega (x, \lambda y + \psi z)
	&= \lambda \Omega(x, y) + \psi \Omega(x, z)
\end{align}
$$

## Symmetric

A [Bilinear Mapping](Bilinear%20Mapping.md) is symmetric if the order of the arguments do not matter

$$
\Omega(x, y) = \Omega(y, x), \forall x, y \in V
$$

## Positive Definite

A [Bilinear Mapping](Bilinear%20Mapping.md) is positive definite if the following holds:

$$
\forall x \in V \setminus \{ 0\}:
\Omega(x, x) > 0, \Omega(0, 0) = 0
$$

## References

1. Mathematics for Machine Learning, ch.3, pp. 72-73
