---
aliases: [Matrix Traces, Trace, Traces]
tags: [linear-algebra]
date created: Monday, October 17th 2022, 6:14:38 pm
date modified: Friday, August 21st 2026, 2:02:30 pm
---

# Matrix Trace

## Definition

The [Matrix Trace](Matrix%20Trace.md) of a [Square Matrix](unrefined/Square%20Matrix.md) $A$ is defined as the sum of the [Matrix](Matrix.md)'s diagonal elements.

$$
tr(A) := \sum_{i=1}^{n} a_{ii}
$$

## Definition Using Eigenvalues

The [Matrix Trace](Matrix%20Trace.md) of a [Square Matrix](unrefined/Square%20Matrix.md) $A \in \mathbb{R}^{n \times n}$ equals the sum of its [Eigenvalues](Eigenvalue%20Equation.md) $\lambda_i \in \mathbb{C}$, repeated according to their algebraic multiplicity, as shown in the following.

$$
tr(A) = \sum_{i=1}^{n}\lambda_i
$$

## Trace of Matrix Sum

$$tr(A+B) = tr(A) + tr(B), A, B \in \mathbb{R}^{n \times n}$$

## Trace of Matrix Scaling

$$tr(\alpha A) = \alpha tr(A), A \in \mathbb{R}^{n \times n}, \alpha \in \mathbb{R}$$

## Trace of Vectors

$$tr(xy^{\top})=tr(y^{\top}x)=y^{\top}x$$

## Invariance in Cyclic Permutations

$$
\begin{align}
tr(A_1 A_2) &= tr(A_2 A_1) \\
tr(A_1 A_2 A_3) &= tr(A_2 A_3 A_1) \\
tr(A_1 A_2\ldots A_n) &= tr(A_2\ldots A_nA_1) \\
\end{align}
$$

## Independence of Basis

Given a [Linear Mapping](Linear%20Mapping.md) $\Phi: V \to V$, where $V$ is a [Vector Space](Vector%20Space.md). Defining the trace of this map using the [Matrix Trace](Matrix%20Trace.md) representation of $\Phi$, $\Phi$ can be described using the [Transformation Matrix](Transformation%20Matrix.md).

For a different basis of $V$, the corresponding [Transformation Matrix](Transformation%20Matrix.md) $B$ of $\Phi$ can be obtained by a [basis change](Basis%20Change.md) of the form $S^{-1}AS$. Using the [Invariance in Cyclic Permutations](#Invariance%20in%20Cyclic%20Permutations), the following holds.

$$
tr(B)=tr(S^{-1}AS)=tr(ASS^{-1})=tr(A)
$$

> [!note] Independent from Basis
> Matrix representations of [Linear Mappings](Linear%20Mapping.md) are [Basis](Basis.md) dependent but the [Trace](Matrix%20Trace.md) of a [Linear Mapping](Linear%20Mapping.md) is independent of the [Basis](Basis.md).

## References

1. Mathematics for Machine Learning, Ch.4, pp. 103-104, 113
