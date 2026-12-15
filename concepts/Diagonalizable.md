---
aliases: []
tags: [linear-algebra]
date created: Wednesday, October 19th 2022, 3:56:56 pm
date modified: Thursday, August 20th 2026, 6:42:05 pm
---

# Diagonalizable

## Definition

A [[Square Matrix]] $A$ is [[Diagonalizable]] if it is [[Similar]] to a [[Diagonal Matrix]]. In other words, if there exists an invertible [[Square Matrix]] $P$ such that the following holds then [[Matrix]] $A$ is [[Diagonalizable]].

$$
D = P^{-1}AP
$$

## Diagonalizability of Symmetric Matrices

All [[Symmetric Matrix|Symmetric Matrices]] are [[Diagonalizable]]

## Diagonalizability of Defective Matrices

A [[Square Matrix]] $A \in \mathbb{R}^{n \times n}$ is [[Diagonalizable]] if and only if it is not [[Defective]], i.e. if and only if its [[Eigenvalue Equation|Eigenvectors]] form a [[Basis]] of $\mathbb{R}^n$.

## References

1. Mathematics for Machine Learning, Ch.4, pp. 116-117
