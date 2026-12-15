---
aliases: [MinMax Inequalities, MinMax]
tags: [optimization]
status: refined
date created: 2022-11-15T14:30:48
date modified: 2026-08-21T14:09:24
---

# MinMax Inequality

## Statement

For any [Function](Function.md) $f$ with two arguments $x, y$, the maximum of the minimum of the [Function](Function.md) is less than or equal to the minimum of its maximum.

$$
\max_{y}\min_{x} f(x, y) \leq \min_{x}\max_{y} f(x, y)
$$

This intuition is derived from the following inequality, which holds for every fixed $x', y'$

$$
\min_{x} f(x, y') \leq f(x', y') \leq \max_{y} f(x', y)
$$

The left side depends only on $y'$ and the right side only on $x'$, so maximizing the left side over $y'$ and minimizing the right side over $x'$ preserves the inequality.

## References

1. Mathematics for Machine Learning, pp. 234-235
