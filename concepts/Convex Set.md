---
aliases:
  - Convex Sets
tags:
  - optimization
status: refined
date created: 2022-11-15T15:12:06
date modified: 2026-08-21T15:47:58
---

# Convex Set

## Definition

A [Set](Set.md) $\mathcal{C}$ is [convex](Convex%20Set.md) if $\forall x, y \in \mathcal{C}$, and for any scalar $0 \leq \theta \leq 1$, the following is true [^1]

$$
\theta x + (1 - \theta)y \in \mathcal{C}
$$

The point $\theta x + (1 - \theta)y$ is a convex combination of $x$ and $y$. Intuitively, a [Set](Set.md) is convex if, for any two points in it, every point on the line segment between them also lies in the [Set](Set.md) [^1] [^2]

[^1]: Introduction to Algorithms, 4th ed., Ch. 33.3, p. 1032
[^2]: Introduction to Algorithms, 4th ed., Ch. 29.1, p. 855
