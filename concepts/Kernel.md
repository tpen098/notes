---
tags: [linear-algebra]
status: refined
aliases: [Kernel, Null Space, Kernels, Null Spaces]
date created: Friday, September 16th 2022, 1:18:06 pm
date modified: Friday, August 21st 2026, 9:58:02 am
---

# Kernel

## Definition

For the [Linear Mapping](Linear%20Mapping.md) $\Phi: V \rightarrow W$, the [Kernel](Kernel.md) or [null space](Kernel.md) is the [Set](Set.md) of [Vectors](Vector%20Space.md) $v \in V$ that $\Phi$ maps onto the neutral element $\bf{0}_W \in W$

$$
ker(\Phi) := \Phi^{-1}(0_W)
=
\{ v \in V: \Phi(v) = 0_W \}
$$

> [!note]
> If $\Phi(x) = Ax$, the [Kernel](Kernel.md) is the set of all solutions of the [homogeneous system of linear equations](Linear%20System%20General%20Solution.md) $Ax = 0$

## Properties

- It's always true that $\Phi(0_V) = 0_W$ so $0_V \in ker(\Phi)$. The [Null Space](Kernel.md) is never empty
- $ker(\Phi) \subseteq V$ is a [Vector Subspace](Vector%20Subspace.md) of $V$

## References

1. Mathematics for Machine Learning, Ch.2, pp. 58-59
