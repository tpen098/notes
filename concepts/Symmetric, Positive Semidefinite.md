---
tags: [linear-algebra]
aliases: [Symmetric Positive Semidefinite Matrix]
date created: Wednesday, October 19th 2022, 2:46:50 pm
date modified: Friday, August 21st 2026, 3:34:13 pm
---

# Symmetric, Positive Semidefinite

## Definition

If the following holds for a [Symmetric Matrix](unrefined/Symmetric%20Matrix.md) $A$, then it is a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) [Matrix](Matrix.md)

$$
\forall x \in V: x^{\top}Ax \geq 0
$$

where $V$ is a [Vector Space](Vector%20Space.md).

## Generation Using Self Matrix Transpose

Given a [Matrix](Matrix.md) $A \in \mathbb{R}^{m \times n}$, a [Symmetric, Positive Semidefinite](Symmetric%2C%20Positive%20Semidefinite.md) [Square Matrix](unrefined/Square%20Matrix.md) $S \in \mathbb{R}^{n \times n}$ can be obtained through self [Matrix Transpose](Matrix%20Transpose.md).

$$
S := A^{\top}A
$$

## References

1. Mathematics for Machine Learning, Ch.3, pp. 72 - 74
2. Mathematics for Machine Learning, Ch. 4.2, p. 111
3. Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.2, p. 1222
