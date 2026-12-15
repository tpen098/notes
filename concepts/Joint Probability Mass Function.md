---
aliases: [Joint Probability, Discrete Joint Probability]
tags: [statistics-probability]
status: refined
date created: Tuesday, November 1st 2022, 12:36:56 pm
date modified: Sunday, August 23rd 2026, 11:53:44 am
---

# Joint Probability Mass Function

## Definition

Given [Random Variables](Random%20Variable.md) $X_{1}, X_{2}, \dots, X_{n}$ of a discrete [Target Space](Target%20Space.md), the Joint [Probability Mass Function](Probability%20Mass%20Function.md) is defined as the following: [^1][^2]

$$
\begin{align}
p(x_{i_{1}}, \dots, x_{i_{n}})
&= P(X_{1}=x_{i_{1}}, \dots, X_{n}=x_{i_{n}}) \\
&= P(X_{1}=x_{i_{1}} \cap \dots \cap X_{n}=x_{i_{n}})
\end{align}
$$

## Two-Dimensional Example

Given [Random Variables](Random%20Variable.md) $X, Y$, the [Joint Probability](Joint%20Probability%20Mass%20Function.md) $P(X=x_{i}, Y=y_{j})$ is given by the cell that intersects $x_i$ and $y_j$. If the array below holds counts, where $n_{ij}$ is the number of events with $X=x_{i}$ and $Y=y_{j}$ simultaneously and $N = \sum_{i, j} n_{ij}$ is the total number of events, then

$$
P(X=x_{i}, Y=y_{j}) 
= \frac{n_{ij}}{N}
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

[^1]: Mathematics for Machine Learning, pp. 177-178
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.3, p. 1191
