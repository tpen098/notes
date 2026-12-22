---
tags:
  - linear-algebra
status: refined
aliases:
  - Angles
date created: 2022-09-20T18:34:30
date modified: 2026-08-20T20:42:24
---

# Angle

## Statement

Assume $x \neq 0, y \neq 0$, with an [Inner Product](Inner%20Product.md) $\langle \cdot, \cdot \rangle$ and its induced [Norm](Norm.md) $\lVert \cdot \rVert$. Using the [Cauchy-Schwarz Inequality](Cauchy-Schwarz%20Inequality.md), the following holds:

$$
-1
\leq
\dfrac{\langle x, y \rangle}
	  {\lVert x\rVert \lVert y\rVert}
\leq
1
$$

Therefore, there exists a unique [Variable](Variable.md), called [Angle](Angle.md), $\omega \in [ 0, \pi ]$ between [Vectors](Vector%20Space.md) $x, y$

$$
\cos{\omega}
=
\dfrac{\langle x, y \rangle}
	  {\lVert x\rVert \lVert y\rVert}
$$

## References

1. Mathematics for Machine Learning, Ch. 3, p. 76
