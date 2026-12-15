---
aliases: [Probability Integral Transforms, Probability Integral Transformation, Probability Integral Transformations]
tags: [statistics-probability]
status: refined
date created: Wednesday, November 9th 2022, 7:13:50 pm
date modified: Friday, August 21st 2026, 2:31:58 pm
---

# Probability Integral Transform

## Definition

Given a continuous [Random Variable](Random%20Variable.md) $X$ with a strictly [Monotonic](Monotonicity.md) (increasing) [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) $F_{X}(x)$, then the [Random Variable](Random%20Variable.md) $Y := F_{X}(X)$ has a [Uniform Distribution](Uniform%20Distribution.md) on $[0, 1]$, since $P(Y \leq y) = P(X \leq F_{X}^{-1}(y)) = F_{X}(F_{X}^{-1}(y)) = y$ for $y \in [0, 1]$

## References

1. Mathematics for Machine Learning, pp. 216-217
