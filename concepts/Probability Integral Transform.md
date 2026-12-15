---
aliases: [Probability Integral Transforms, Probability Integral Transformation, Probability Integral Transformations]
tags: [statistics-probability]
status: refined
date created: 2022-11-09T19:13:50
date modified: 2026-08-21T14:31:58
---

# Probability Integral Transform

## Definition

Given a continuous [Random Variable](Random%20Variable.md) $X$ with a strictly [Monotonic](Monotonicity.md) (increasing) [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) $F_{X}(x)$, then the [Random Variable](Random%20Variable.md) $Y := F_{X}(X)$ has a [Uniform Distribution](Uniform%20Distribution.md) on $[0, 1]$, since $P(Y \leq y) = P(X \leq F_{X}^{-1}(y)) = F_{X}(F_{X}^{-1}(y)) = y$ for $y \in [0, 1]$

## References

1. Mathematics for Machine Learning, pp. 216-217
