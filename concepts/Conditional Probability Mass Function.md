---
aliases: [Conditional PMF]
tags: [statistics-probability]
status: refined
date created: Tuesday, November 1st 2022, 1:06:57 pm
date modified: Friday, August 21st 2026, 3:45:24 pm
---

# Conditional Probability Mass Function

## Definition

Given [Random Variables](Random%20Variable.md) $X, Y$, the _Conditional [Probability Mass Function](Probability%20Mass%20Function.md)_ $p(x|y)$ is defined as the [Probability](Probability.md) of $X=x_i$ given that $Y=y_j$ is guaranteed. [^1][^2][^3]

From the [Product Rule](Product%20Rule.md), the [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) can be defined using the [Joint Probability Mass Function](Joint%20Probability%20Mass%20Function.md) and [Marginal Probability Mass Function](Marginal%20Probability%20Mass%20Function.md) as shown (for $p(y) > 0$)

$$
p(x|y) = \frac{p(x, y)}{p(y)}
$$

## Two-Dimensional Example

Given [Random Variables](Random%20Variable.md) $X, Y$, the [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) $p(x_{i}|y_{j})$ is the cell at the intersection of $x_i$ and $y_j$ divided by the sum of all cells in the column $y_j$ (the [Marginal Probability](Marginal%20Probability%20Mass%20Function.md) $p(y_{j})$)

$$
p(x_{i}|y_{j}) = \frac{p_{ij}}{\sum_{k=1}^{m} p_{kj}}
$$

$$
\begin{matrix}
x_{1} \\ x_{2} \\ \vdots \\ x_{m} \\
\end{matrix}
\begin{array}{| c | }
\hline
p_{1j} \\
\hline
p_{2j} \\
\hline
\vdots \\
\hline
p_{mj} \\
\hline
\end{array}
\atop
y_{j}
$$

> [!note] Non-Intersecting
> The numerator in a [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) can be zero if $x_i$ and $y_j$ has no intersection.

## References

[^1]: Mathematics for Machine Learning, pp. 179-180, 184-185
[^2]: Introduction to Mathematical Statistics, p. 94
[^3]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.3, p. 1192
