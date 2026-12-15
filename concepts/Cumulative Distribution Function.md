---
aliases: [CDF]
tags: [statistics-probability]
status: refined
date created: Tuesday, November 1st 2022, 1:40:26 pm
date modified: Sunday, August 16th 2026, 11:25:03 pm
---

# Cumulative Distribution Function

## Definition

Given a [Random Variable](Random%20Variable.md) $X$ of a continuous [Target Space](Target%20Space.md), the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) of $X \in \mathbb{R}$ with state $x \in \mathcal{T}$ is defined as the following

$$
\begin{align}
F_{X}(x)
&= P(X \leq x) \\
&= \int_{-\infty}^{x}
f(t) \; dt
\end{align}
$$

## Definition Using the Probability Density Function

Alternatively, the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) can be thought of as the [Probability](Probability.md) given by the [Probability Density Function](Probability%20Density%20Function.md) over the range $(-\infty, x]$. Conversely, where $F_{X}$ is differentiable, the density is its [Derivative](Derivative.md) $f(x) = \frac{d}{dx} F_{X}(x)$.

$$
\begin{align}
F_{X}(x)
&= P(X \leq x) \\
&= P(-\infty < X \leq x) \\
\end{align}
$$

> [!warning] CDF vs. PDF
> The two are not interchangeable: $F_{X}(x)$ is a [Probability](Probability.md) in $[0, 1]$, whereas $f(x)$ is a density that can exceed $1$. The integral form above only applies when $X$ has a [Probability Density Function](Probability%20Density%20Function.md); $F_{X}(x) = P(X \leq x)$ is defined for every [Random Variable](Random%20Variable.md).

## References

1. Mathematics for Machine Learning, pp. 181-182
2. Applied Statistics and Probability for Engineers, p. 98
3. Introduction to Mathematical Statistics, p. 74
