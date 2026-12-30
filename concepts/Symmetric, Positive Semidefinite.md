---
tags: [linear-algebra]
status: refined
aliases: [Symmetric Positive Semidefinite Matrix]
date created: 2022-10-19T14:46:50
date modified: 2026-08-21T15:34:13
---

# Symmetric, Positive Semidefinite

## Definition

If the following holds for a [Symmetric Matrix](Symmetric%20Matrix.md) $A$, then it is a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) [Matrix](Matrix.md) [^1] [^2]

$$
\forall x \in V: x^{\top}Ax \geq 0
$$

where $V$ is a [Vector Space](Vector%20Space.md).

## Generation Using Self Matrix Transpose

Given a [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times n}$, a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) [Square Matrix](Square%20Matrix.md) $S \in \mathbb{R}^{n \times n}$ can be obtained through self [Matrix Transpose](Matrix%20Transpose.md). [^3]

$$
S := A^{\top}A
$$

[^1]: Mathematics for Machine Learning, Ch.3, pp. 72 - 74

[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.2, p. 1222

[^3]: Mathematics for Machine Learning, Ch. 4.2, p. 111
