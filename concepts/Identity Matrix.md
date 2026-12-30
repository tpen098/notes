---
tags: [linear-algebra]
status: refined
aliases: [Identity Matrices]
date created: 2022-10-19T12:28:31
date modified: 2026-08-23T11:52:51
---

# Identity Matrix

## Definition

---

An [Identity Matrix](Identity%20Matrix.md) is a [Square Matrix](Square%20Matrix.md) wherein all diagonal elements of the [Matrix](Matrix.md) have a value of 1 and all other entries are 0 [^1] [^2]

$$
I_n = [\delta_{ij}]:
\begin{cases}
	 \delta_{ij} = 1 & i = j\\
	 \delta_{ij} = 0 & i \neq j\\
\end{cases}
$$

$$I_n =
\begin{bmatrix}
	1 & 0 & 0 & \ldots & 0 \\
	0 & 1 & 0 &\ldots & 0 \\
	0 & 0 & 1 & \ldots & 0 \\
	\vdots & \vdots & \ddots &\ddots & \vdots \\
	0 & 0 & 0 &\ldots & 1
	\end{bmatrix}
$$

## Trace of the Identity Matrix

The [Matrix Trace](Matrix%20Trace.md) of the Identity Matrix is equal to its dimension

$$tr(I_n)=n$$

[^1]: Mathematics for Machine Learning, Ch. 2.2.1, p. 23

[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1215
