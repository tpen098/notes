---
aliases: [PDF, Probability Density Functions]
tags: [statistics-probability]
date created: Tuesday, November 1st 2022, 1:40:26 pm
date modified: Friday, August 21st 2026, 2:31:25 pm
---

# Probability Density Function

## Definition

Given a continuous [Target Space](Target%20Space.md), the [Probability Density Function](Probability%20Density%20Function.md) is the [Function](Function.md) $f: \mathbb{R}^D \to \mathbb{R}$ whose [Integral](unrefined/Integral.md) gives the [Probability](Probability.md) that a [Random Variable](Random%20Variable.md) $X$ will take a value $x \in \mathcal{T}$ within the range $[a, b]$ (shown here for the univariate case).

$$
P(a \leq X \leq b)
= \int_{a}^{b} f(x) \; dx
$$

## Properties

All outputs of the [Probability Density Function](Probability%20Density%20Function.md) are non-negative and the integral of all possible outputs equal exactly $1$.

$$
\begin{align}
\forall x \in \mathbb{R}^D: f(x) \geq 0 \\
\int _{\mathbb{R}^D} f(x) \, dx = 1 \\
\end{align}
$$

> [!NOTE] Probability Density Function at a Point
> The [Probability](Probability.md) of a single point is zero, $P(X = a) = 0$, because the [Integral](unrefined/Integral.md) ends are equal $a=b$. The density value $f(a)$ itself need not be zero and can even exceed $1$.

## References

1. Mathematics for Machine Learning, pp. 181-182
2. Applied Statistics and Probability for Engineers, p. 98
