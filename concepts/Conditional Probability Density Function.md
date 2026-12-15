---
aliases: [Conditional PDF]
tags: [statistics-probability]
date created: Wednesday, November 2nd 2022, 1:12:54 pm
date modified: Sunday, August 16th 2026, 11:01:00 pm
---

# Conditional Probability Density Function

## Definition

Given [[Random Variable|Random Variables]] $X, Y$, the [[Conditional Probability Density Function]] $p(x|y)$ is the density of $X$ given that $Y = y$ is observed. It is not itself a [[Probability]]; probabilities are obtained by integrating it, e.g. $P(a \leq X \leq b | Y = y) = \int_{a}^{b} p(x|y) \, dx$.

From the [[concepts/Product Rule|Product Rule]], the [[Conditional Probability Density Function]] can be defined using the [[Joint Probability Density Function]] and [[Marginal Probability Density Function]] as shown (for $p(y) > 0$)

$$
p(x|y) = \frac{p(x, y)}{p(y)}
$$

## References

1. Mathematics for Machine Learning, pp. 184-185
2. Introduction to Mathematical Statistics, pp. 94-95
