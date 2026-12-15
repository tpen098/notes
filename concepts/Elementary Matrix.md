---
tags: [linear-algebra]
status: refined
aliases: [Elementary Matrices]
date created: Monday, September 12th 2022, 3:27:48 pm
date modified: Thursday, August 20th 2026, 6:24:27 pm
---

# Elementary Matrix

## Definition

An [Elementary Matrix](Elementary%20Matrix.md) is an [Identity Matrix](Identity%20Matrix.md) with one applied [Elementary Row Operation](Elementary%20Row%20Operations.md)

> [!info]
> The [Identity Matrix](Identity%20Matrix.md) is, by definition, an [Elementary Matrix](Elementary%20Matrix.md).

## Swapped Rows

$$
R_1 \leftrightarrow R_3
\begin{bmatrix}
	0 & 0 & 1 \\
	0 & 1 & 0 \\
	1 & 0 & 0 \\
\end{bmatrix}
$$

## Scaled Row

$$
(10 R_2)
\begin{bmatrix}
	1 & 0 & 0 \\
	0 & 10 & 0 \\
	0 & 0 & 1 \\
\end{bmatrix}
$$

## Adding a Multiple of a Row to Another Row

$$
R_2 + 3 R_1
\begin{bmatrix}
	1 & 0 & 0 \\
	3 & 1 & 0 \\
	0 & 0 & 1 \\
\end{bmatrix}
$$

## Properties

### Representation in Products

Let $A \in \mathbb{R}^{m \times n}$ and let $E$ be the $m \times m$ [Elementary Matrix](Elementary%20Matrix.md) obtained by applying an [Elementary Row Operation](Elementary%20Row%20Operations.md) to $I_m$. If $B$ is obtained from $A$ by applying the same [Elementary Row Operation](Elementary%20Row%20Operations.md), then:

$$B = EA$$

## References

1. Elementary Linear Algebra, Ch. 2, pp. 87-88
