---
aliases: [Statistically Independent, Independent]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 6:22:12 pm
date modified: Friday, August 21st 2026, 3:16:14 pm
---

# Statistical Independence

## Definition

Two [Random Variables](Random%20Variable.md) $X, Y$ are [Statistically Independent](Statistical%20Independence.md) if the value of $y$ doesn't add any additional information about $x$ or vice versa. Alternatively, the [Conditional PDF](Conditional%20Probability%20Density%20Function.md), [Conditional CDF](Conditional%20Cumulative%20Distribution%20Function.md), or [Conditional PMF](Conditional%20Probability%20Mass%20Function.md) only yields the [Marginal PDF](Marginal%20Probability%20Density%20Function.md), [Marginal CDF](Marginal%20Cumulative%20Distribution%20Function.md), or [Marginal PMF](Marginal%20Probability%20Mass%20Function.md) respectively as shown. [^1]

$$
p(y|x) = p(y)
\atop
p(x|y) = p(x)
$$

Mathematically, this is if and only if the following holds [^2]

$$
p(x, y) = p(x)p(y)
$$

## Covariance

The [Covariance](Covariance.md) of the two [Random Variables](Random%20Variable.md) is zero as a result.

$$
Cov_{X, Y}[x, y] = Cov_{Y, X}[y, x] = 0
$$

> [!warning] The Converse doesn't hold
> Two [Random Variables](Random%20Variable.md) can have zero [Covariance](Covariance.md) but not be [Statistically Independent](Statistical%20Independence.md).

## Variance

The [Variance](Variance.md) of the sums of the [Random Variables](Random%20Variable.md) is simply the sum of the [Variance](Variance.md) of $X$ and the [Variance](Variance.md) of $Y$ as the [Covariances](Covariance.md) are zero

$$
\mathbb{V}_{X, Y}[x + y]
= \mathbb{V}_{X}[x] + \mathbb{V}_{Y}[y]
$$

## References

[^1]: Mathematics for Machine Learning, pp. 194-195
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.2, p. 1188; C.3, p. 1192
