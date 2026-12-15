---
tags: [linear-algebra]
aliases: [REF, REF Matrix, Matrix Row Echelon Forms]
date created: Wednesday, October 19th 2022, 12:20:58 pm
date modified: Sunday, August 23rd 2026, 12:18:09 pm
---

# Matrix Row Echelon Form

## Conditions

1. All zero rows appear at the bottom of the [Matrix](Matrix.md)
2. For each nonzero row, the first nonzero entry or leading entry must be to the right of the preceding row's leading entry
3. The nonzero leading entry must be equal to one

> [!note] Convention
> Condition 3 follows Elementary Linear Algebra. Some texts (e.g. Mathematics for Machine Learning) only require conditions 1 and 2 for row echelon form and require leading ones only for the [[Matrix Row Reduced Row Echelon Form|RREF]].

> [!tip]
> A [[Square Matrix]] in [[Matrix Row Echelon Form]] is an [[Upper Triangular Matrix]]. The converse does not hold, e.g. $\begin{bmatrix} 0 & 1 \\ 0 & 1 \end{bmatrix}$ is upper triangular but not in [[Matrix Row Echelon Form|REF]]. A [[Matrix]] in [[Matrix Row Echelon Form|REF]] can have fully zero rows or have zero diagonals.

## References
1. Elementary Linear Algebra, Ch. 1, p. 18
