---
aliases: [Orthogonality]
tags: [linear-algebra]
status: refined
date created: Tuesday, September 20th 2022, 6:45:28 pm
date modified: Friday, August 21st 2026, 2:18:46 pm
---

# Orthogonal

## Statement

Two [Vectors](Vector%20Space.md), $x, y$ are [Orthogonal](Orthogonal.md) if and only if their [Inner Product](Inner%20Product.md) is zero.

$$
x \bot y:\langle x, y \rangle = 0
$$

> [!NOTE] General Concept of Perpendicularity
> [Orthogonality](Orthogonal.md) is the generalization of the concept of perpendicularity to bilinear forms that do not have to be the [Dot Product](Dot%20Product.md)

> [!tip]
> The $\bf{0}$-vector is [Orthogonal](Orthogonal.md) to every vector in the [Vector Space](Vector%20Space.md)

## Example

$$
\langle \sin{x}, \cos{x} \rangle |_{-\pi}^{+\pi}
= \int_{-\pi}^{+\pi} \sin{x} \cos{x} \, dx = 0
$$

## References

1. Mathematics for Machine Learning, Ch. 3, pp. 77, 80-81
