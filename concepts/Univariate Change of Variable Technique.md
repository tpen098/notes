---
aliases: [Univariate Change of Variable Techniques, Change of Variables, Change of Variable]
tags: [statistics-probability]
date created: Wednesday, November 9th 2022, 7:17:11 pm
date modified: Friday, August 21st 2026, 3:41:26 pm
---

# Univariate Change of Variable Technique

## Intuition Using Substitution Rule

The idea _change of variables_ comes from the idea of changing the variable of integration when faced with a difficult [Integral](unrefined/Integral.md). For univariate functions, the [Substitution Rule](unrefined/Substitution%20Rule.md) is used

$$
\begin{align}
\int f(g(x))g'(x)\, dx &= \int f(u) \, du \\
u &= g(x) \\
du &= g'(x)dx \\
\end{align}
$$

## Cumulative Distribution Function

Consider a univariate [Random Variable](Random%20Variable.md) $X$ and an [Invertible](Inverse.md) [Function](Function.md) $U$ which gives another [Random Variable](Random%20Variable.md) $Y=U(X)$. Assuming $x \in [a, b]$, the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) is defined as the following

$$
F_{Y}(y) = P(Y \leq y)
$$

In an interest for a [Function](Function.md) $U$ of the [Random Variable](Random%20Variable.md) $X$

$$
P(Y \leq y) = P(U(X) \leq y)
$$

Assuming $U$ is strictly increasing, applying the inverse $U^{-1}$ to the arguments of the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) results to

$$
P(U(X) \leq y)
= P(U^{-1}(U(X)) \leq U^{-1}(y))
= P(X \leq U^{-1}(y))
$$

This can then be expressed formally using the [Integral](unrefined/Integral.md) definition of the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) as shown

$$
P(X \leq U^{-1}(y)) = \int _{a}^{U^{-1}(y)} f(x) \, dx
$$

## Probability Density Function

The [Probability Density Function](Probability%20Density%20Function.md) can be obtained by [Differentiation](Derivative.md) of the [Cumulative Distribution Function](Cumulative%20Distribution%20Function.md) from earlier, with respect to $y$

$$
f(y)
= \frac{d}{dy} F_{Y}(y)
= \frac{d}{dy} \int _{a}^{U^{-1}(y)} f(x) \, dx
$$

However, this representation is in terms of $x$. Using the [Substitution Rule](unrefined/Substitution%20Rule.md) with $x = U^{-1}(s)$, $dx = (U^{-1})'(s) \, ds$, the integration variable and its limits change from $x \in [a, U^{-1}(y)]$ to $s \in [U(a), y]$

$$
f(y) =
\frac{d}{dy}
\int_{U(a)}^{y}
f_{x}(U^{-1}(s)) \, (U^{-1})'(s) \, ds
$$

By the Fundamental Theorem of Calculus, the [Derivative](Derivative.md) of an [Integral](unrefined/Integral.md) with respect to its upper limit is the integrand evaluated at that limit, giving the following form

$$
f(y) = f_{x}(U^{-1}(y)) \cdot
\left( \frac{d}{dy} U^{-1}(y) \right)
$$

If $U$ is strictly decreasing instead, then the derivative term is taken by its absolute value to retain the same expression

$$
f(y) =
f_{x}(U^{-1}(y))
\left\lvert \frac{d}{dy} U^{-1}(y) \right\rvert
$$

> [!note] Change in Unit Volume
> The [Jacobian](Partial%20Derivative.md) term measures the change in unit volume when applying [Function](Function.md) $U$

## References

1. Mathematics for Machine Learning, pp. 217-219
