---
aliases: [Marginal Probability, Discrete Marginal Probability, Marginal PMF]
tags: [statistics-probability]
status: refined
date created: Tuesday, November 1st 2022, 1:00:06 pm
date modified: Friday, August 21st 2026, 10:24:12 am
---

# Marginal Probability Mass Function

## Definition

Given [Random Variables](Random%20Variable.md) $X_{1}, X_{2}, \dots, X_{n}$ of a discrete [Target Space](Target%20Space.md), the _Marginal [Probability Mass Function](Probability%20Mass%20Function.md)_ of $X_i$ is defined as the [Probability](Probability.md) of $X_{i}=x_{i}$ irrespective of the other [Random Variables](Random%20Variable.md) [^1][^2]

$$
p(x_{i}) = P(X_{i}=x_{i})
$$

## Two-Dimensional Example

Given [Random Variables](Random%20Variable.md) $X, Y$, the [Marginal Probability Mass Function](Marginal%20Probability%20Mass%20Function.md) $P(X=x_{i})$ is given as the sum of the entire row of $x_i$ divided by the total count $N = \sum_{i, j} n_{ij}$, if the following array of counts $n_{ij}$ were used to represent the events

$$
P(X=x_{i}) = \frac{\sum_{j=1}^n n_{ij}}{N}
$$

$$
\begin{matrix}
x_{1} \\ x_{2} \\ \vdots \\ x_{m} \\
\end{matrix}
\begin{array}{| c | c | c | c |}
\hline
n_{11} & n_{12} & \dots & n_{1n}\\
\hline
n_{21} & n_{22} & \dots & n_{2n} \\
\hline
\vdots & \vdots & \ddots & \vdots \\
\hline
n_{m1} & n_{m2} & \dots & n_{mn} \\
\hline
\end{array}
\atop
\begin{matrix}
y_{1} & y_{2} & \;\;\;\; \dots & y_{n} \\
\end{matrix}
$$

## References

[^1]: Mathematics for Machine Learning, Ch. 6.2.1, p. 179
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.3, p. 1192
