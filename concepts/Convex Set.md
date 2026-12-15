---
aliases:
  - Convex Sets
tags:
  - optimization
  - mathematics
status: refined
date created: Tuesday, November 15th 2022, 3:12:06 pm
date modified: Friday, August 21st 2026, 3:47:58 pm
---

# Convex Set

## Definition

A [Set](Set.md) $\mathcal{C}$ is [convex](Convex%20Set.md) if $\forall x, y \in \mathcal{C}$, and for any scalar $0 \leq \theta \leq 1$, the following is true [^1]

$$
\theta x + (1 - \theta)y \in \mathcal{C}
$$

The point $\theta x + (1 - \theta)y$ is a convex combination of $x$ and $y$. Intuitively, a [Set](Set.md) is convex if, for any two points in it, every point on the line segment between them also lies in the [Set](Set.md) [^1] [^2]

## References

[^1]: Introduction to Algorithms, Ch. 33.3, p. 1032
[^2]: Introduction to Algorithms, Ch. 29.1, p. 855
