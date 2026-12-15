---
aliases: [General Solution, General Solutions, Linear System General Solutions]
tags: [linear-algebra]
status: refined
date created: Thursday, September 15th 2022, 6:25:16 pm
date modified: Friday, August 21st 2026, 10:10:55 am
---

# Linear System General Solution

## Definition

In this vault, the [Linear System General Solution](Linear%20System%20General%20Solution.md) of a [Linear System](Linear%20System.md) $Ax = b$ with $A \in \mathbb{R}^{m \times n}$ is the set of all solutions of the homogeneous system $Ax = 0$, i.e. the [Kernel](Kernel.md) of $A$. It is written as all [Linear Combinations](Linear%20Combination.md) of $k = n - rk(A)$ [Linearly Independent](Linear%20Independence.md) vectors $x_1, \ldots, x_k \in \mathbb{R}^n$ (one per free variable).

$$
x =
\lambda_1 x_1 + \lambda_2 x_2 + \ldots + \lambda_k x_k,
\quad \lambda_i \in \mathbb{R}
$$

> [!warning] Terminology
> In Mathematics for Machine Learning and most textbooks, the "general solution" of $Ax = b$ means the set of **all** solutions $x_p + \sum_i \lambda_i x_i$, which this vault calls the [Linear System Total Solution](Linear%20System%20Total%20Solution.md). The part described here is the solution set of the homogeneous system $Ax = 0$.

> [!tip] Common Shortcut
> The [Minus 1 Trick](Minus%201%20Trick.md) is often used to determine the vectors.

## References

1. Mathematics for Machine Learning, Ch.2, pp. 27-33
