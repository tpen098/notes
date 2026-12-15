---
aliases:
  - Metrics
tags:
  - linear-algebra
status: refined
date created: Tuesday, September 20th 2022, 3:43:07 pm
date modified: Friday, August 21st 2026, 2:08:09 pm
---

# Metric

## Statement

The following mapping on a [Vector Space](Vector%20Space.md) $V$ is called a [Metric](Metric.md) if it satisfies the properties below

$$
\begin{align}
d: V \times V \rightarrow \mathbb{R} \\
(x, y) \mapsto d(x, y)
\end{align}
$$

> [!tldr] TLDR
> [Metric](Metric.md) is a measure of [distance](Distance.md), e.g. the one induced by an [Inner Product](Inner%20Product.md) $d(x, y) = \lVert x - y \rVert = \sqrt{ \langle x - y, x - y \rangle }$

## Positive Definite Property

$$
d(x, y) \geq 0, \forall x, y \in V
$$

$$
d(x, y) = 0 \Longleftrightarrow x=y
$$

## Symmetric Property

$$
d(x, y) = d(y, x),
\forall x, y \in V
$$

## Triangle Inequality Property

$$
d(x, z) \leq d(x, y) + d(y, z),
\forall x, y, z \in V
$$

## References

1. Mathematics for Machine Learning, Ch. 3, pp. 75-76
