---
aliases: [Conditional PDF]
tags: [statistics-probability]
status: refined
date created: Wednesday, November 2nd 2022, 1:12:54 pm
date modified: Sunday, August 16th 2026, 11:01:00 pm
---

# Conditional Probability Density Function

## Definition

Given [Random Variables](Random%20Variable.md) $X, Y$, the [Conditional Probability Density Function](Conditional%20Probability%20Density%20Function.md) $p(x|y)$ is the density of $X$ given that $Y = y$ is observed. It is not itself a [Probability](Probability.md); probabilities are obtained by integrating it, e.g. $P(a \leq X \leq b | Y = y) = \int_{a}^{b} p(x|y) \, dx$.

From the [Product Rule](Product%20Rule.md), the [Conditional Probability Density Function](Conditional%20Probability%20Density%20Function.md) can be defined using the [Joint Probability Density Function](Joint%20Probability%20Density%20Function.md) and [Marginal Probability Density Function](Marginal%20Probability%20Density%20Function.md) as shown (for $p(y) > 0$)

$$
p(x|y) = \frac{p(x, y)}{p(y)}
$$

## References

1. Mathematics for Machine Learning, pp. 184-185
2. Introduction to Mathematical Statistics, pp. 94-95
