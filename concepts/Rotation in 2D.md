---
aliases: [Rotations in 2D]
tags: [linear-algebra]
status: refined
date created: 2026-08-16T13:17:07
date modified: 2026-08-21T14:44:47
---

# Rotation in 2D

## Statement

With respect to the following standard [Basis](Basis.md)

$$
\left \{ 
	e_1 
	= 
	\begin{bmatrix} 
	1 \\ 0 \\
	\end{bmatrix},
	e_2
	= 
	\begin{bmatrix} 
	0 \\ 1 \\
	\end{bmatrix}
\right\}
\text{ of } \mathbb{R}^2
$$

The following [Rotation](Rotation.md) [matrix](Matrix.md) $R(\theta)$ rotates every [Vector](Vector%20Space.md) of $\mathbb{R}^2$ counter-clockwise by the [Angle](Angle.md) $\theta$ about the origin. Its columns are the rotated standard basis vectors $\Phi(e_1) = [\cos\theta, \sin\theta]^{\top}$ and $\Phi(e_2) = [-\sin\theta, \cos\theta]^{\top}$

$$
R(\theta)
=
\begin{bmatrix}
	\cos{\theta} & -\sin{\theta} \\
	\sin{\theta} & \cos{\theta} \\
\end{bmatrix}
$$

## References

1. Mathematics for Machine Learning, Ch. 3, pp. 91-92
