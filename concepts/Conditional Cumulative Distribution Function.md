---
aliases: [Conditional CDF]
tags: [statistics-probability]
date created: Wednesday, November 2nd 2022, 12:59:55 pm
date modified: Sunday, August 16th 2026, 10:58:52 pm
---

# Conditional Cumulative Distribution Function

## Definition

Given [Random Variables](Random%20Variable.md) $X, Y$, the [Conditional Cumulative Distribution Function](Conditional%20Cumulative%20Distribution%20Function.md) $p(x|y)$ is defined as the [Probability](Probability.md) of $X \le x$ given that $Y \leq y$ is guaranteed.

From the [Product Rule](Product%20Rule.md), the [Conditional Cumulative Distribution Function](Conditional%20Cumulative%20Distribution%20Function.md) can be defined using the [Joint Cumulative Distribution Function](Joint%20Cumulative%20Distribution%20Function.md) and [Marginal Cumulative Distribution Function](Marginal%20Cumulative%20Distribution%20Function.md) as shown

$$
p(x|y) = \frac{p(x, y)}{p(y)}
$$

## References

1. Mathematics for Machine Learning, pp. 184-185
2. Introduction to Mathematical Statistics, pp. 94-95
