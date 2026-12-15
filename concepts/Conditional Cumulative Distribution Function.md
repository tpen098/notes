---
aliases: [Conditional CDF]
tags: [statistics-probability]
date created: Wednesday, November 2nd 2022, 12:59:55 pm
date modified: Sunday, August 16th 2026, 10:58:52 pm
---

# Conditional Cumulative Distribution Function

## Definition

Given [[Random Variable|Random Variables]] $X, Y$, the [[Conditional Cumulative Distribution Function]] $F_{X|Y}(x|y)$ is the [[Probability]] of $X \le x$ given that $Y = y$ is observed. For continuous $X, Y$ it is obtained by integrating the [[Conditional Probability Density Function]] $p(x|y) = \frac{p(x, y)}{p(y)}$ (for $p(y) > 0$)

$$
F_{X|Y}(x|y) = P(X \leq x | Y = y) = \int_{-\infty}^{x} p(t|y) \, dt
$$

> [!warning] Not a ratio of CDFs
> The ratio of the [[Joint Cumulative Distribution Function]] and the [[Marginal Cumulative Distribution Function]] is the [[Probability]] of $X \leq x$ conditioned on the _event_ $Y \leq y$, which is a different quantity:
>
> $$P(X \leq x | Y \leq y) = \frac{F_{X, Y}(x, y)}{F_{Y}(y)} \neq F_{X|Y}(x|y) \text{ in general}$$

## References

1. Mathematics for Machine Learning, pp. 184-185
2. Introduction to Mathematical Statistics, pp. 94-95
