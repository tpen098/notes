---
aliases: []
tags: [statistics-probability]
status: refined
date created: Sunday, August 16th 2026, 11:00:37 pm
date modified: Friday, August 21st 2026, 3:02:42 pm
---

# Product Rule

## Definition

The [Product Rule](Product%20Rule.md) relates the [Joint Probability Density Function](Joint%20Probability%20Density%20Function.md) or [Joint Probability Mass Function](Joint%20Probability%20Mass%20Function.md) to the [Conditional Probability Density Function](Conditional%20Probability%20Density%20Function.md) or [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) using the [Marginal Probability Density Function](Marginal%20Probability%20Density%20Function.md) or [Marginal Probability Mass Function](Marginal%20Probability%20Mass%20Function.md) via the following [Expression](Expression.md): [^1][^2]

$$
p(x, y) = p(y|x)p(x) = p(x|y)p(y)
$$

## Discrete Connection

For the discrete case, [Probability Mass Function](Probability%20Mass%20Function.md), the [Joint Probability Mass Function](Joint%20Probability%20Mass%20Function.md) can be obtained using the [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) if $X=x_{i}$ were known and confirming it by multiplying with the [Marginal Probability Mass Function](Marginal%20Probability%20Mass%20Function.md) of $X$

## Continuous Connection

For the continuous case in a [Probability Density Function](Probability%20Density%20Function.md), the [Joint Probability Density Function](Joint%20Probability%20Density%20Function.md) can be obtained using the [Conditional Probability Density Function](Conditional%20Probability%20Density%20Function.md) if $X=x_{i}$ were known and confirming it by multiplying with the [Marginal Probability Density Function](Marginal%20Probability%20Density%20Function.md) of $X$.

> [!warning] No Product Rule for CDFs
> The [Product Rule](Product%20Rule.md) does not carry over to a [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md): the [Joint Cumulative Distribution Function](Joint%20Cumulative%20Distribution%20Function.md) is generally **not** the product of the [Conditional Cumulative Distribution Function](Conditional%20Cumulative%20Distribution%20Function.md) $F_{Y|X}(y|x)$ and the [Marginal Cumulative Distribution Function](Marginal%20Cumulative%20Distribution%20Function.md) $F_{X}(x)$. Instead, the conditional CDF must be integrated against the marginal density
>
> $$F_{X, Y}(x, y) = \int_{-\infty}^{x} F_{Y|X}(y|t) \, p(t) \, dt$$

## References

[^1]: Mathematics for Machine Learning, pp. 184-185
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.2, p. 1189
