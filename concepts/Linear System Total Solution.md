---
aliases: [Total Solution, Total Solutions]
tags: [linear-algebra]
date created: Wednesday, October 19th 2022, 2:24:38 pm
date modified: Sunday, August 23rd 2026, 11:53:56 am
---

# Linear System Total Solution

## Definition

The [[Linear System Total Solution|Total Solution]] of a [[Linear System]] is the sum of its [[Linear System Particular Solution]] and [[Linear System General Solution]].

$$
x \in \mathbb{R}^n,
\lambda_i \in \mathbb{R}:
x=
\begin{bmatrix}
	x_{p1} \\ x_{p2} \\ \vdots\\ x_{pn}
\end{bmatrix}
+
\lambda_1
\begin{bmatrix}
	x_{11} \\ x_{12} \\ \vdots \\ x_{1n}
\end{bmatrix}
+
\lambda_2
\begin{bmatrix}
	x_{21} \\ x_{22} \\ \vdots\\ x_{2n}
\end{bmatrix}
+
\ldots
$$

> [!note] Terminology
> Mathematics for Machine Learning calls this set of all solutions the "general solution" of $Ax = b$.

## References

1. Mathematics for Machine Learning, Ch.2, pp. 27-33
