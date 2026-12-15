---
aliases: [Random Variable Lengths]
tags: [statistics-probability]
status: refined
date created: 2022-11-06T19:18:30
date modified: 2026-08-21T14:40:40
---

# Random Variable Length

## Definition

The [Length](Norm.md) of a [Random Variable](Random%20Variable.md) $X$, using the [Covariance](Covariance.md) as the [Inner Product](Inner%20Product.md), is simply its [Standard Deviation](Standard%20Deviation.md)

$$
\lVert X \rVert
= \sqrt{ Cov[x, x] }
= \sqrt{ \mathbb{V}_{X}[x] }
= \sigma[x]
$$

> [!NOTE] Intuition for Length
> The longer a [Random Variable](Random%20Variable.md) is, the greater the uncertainty. With that assessment, a [Length](Norm.md) of $0$ means the [Random Variable](Random%20Variable.md) is deterministic (not actually random).

## References

1. Mathematics for Machine Learning, p.196
