---
aliases: [Random Variable Lengths]
tags: [statistics-probability]
date created: Sunday, November 6th 2022, 7:18:30 pm
date modified: Friday, August 21st 2026, 2:40:40 pm
---

# Random Variable Length

## Definition

The [Length](unrefined/Norm.md) of a [Random Variable](Random%20Variable.md) $X$, using the [Covariance](Covariance.md) as the [Inner Product](Inner%20Product.md), is simply its [Standard Deviation](Standard%20Deviation.md)

$$
\lVert X \rVert
= \sqrt{ Cov[x, x] }
= \sqrt{ \mathbb{V}_{X}[x] }
= \sigma[x]
$$

> [!NOTE] Intuition for Length
> The longer a [Random Variable](Random%20Variable.md) is, the greater the uncertainty. With that assessment, a [Length](unrefined/Norm.md) of $0$ means the [Random Variable](Random%20Variable.md) is deterministic (not actually random).

## References

1. Mathematics for Machine Learning, p.196
