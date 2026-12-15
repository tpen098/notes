---
tags: [linear-algebra]
status: refined
aliases: [Symmetric, Symmetric Matrices]
date created: Wednesday, October 19th 2022, 12:28:10 pm
date modified: Sunday, August 23rd 2026, 12:03:53 pm
---

# Symmetric Matrix

## Definition

A [Square Matrix](Square%20Matrix.md) is a [Symmetric Matrix](Symmetric%20Matrix.md) if the [Matrix](Matrix.md) is equal to its [Matrix Transpose](Matrix%20Transpose.md). [^1]

$$A = A^{\top}$$

$$
A = \begin{bmatrix}
	a_{d1} & a_{v2} & a_{v3} & a_{v4} & \ldots & a_{vn}
	\\
	a_{v2} & a_{d2} & a_{s3} & a_{sb4} &\ldots & a_{w2}
	\\
	a_{v3} & a_{s3} & a_{d3} & a_{sa4} &\ldots & a_{w3}
	\\
	a_{v4} & a_{sb4} & a_{sa4} & a_{d4} &\ldots & a_{w4}
	\\
	\vdots & \vdots & \vdots & \vdots &\ddots & \vdots
	\\
	a_{vn} & a_{w2} & a_{w3} & a_{w4} &\ldots & a_{dn}
\end{bmatrix}
$$

## References

[^1]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix D.1, p. 1217
