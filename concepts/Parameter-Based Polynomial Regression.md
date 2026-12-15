---
aliases: [Parameter-Based Polynomial Regressions]
tags: [machine-learning]
status: refined
date created: Saturday, November 26th 2022, 5:42:52 pm
date modified: Friday, August 21st 2026, 2:26:46 pm
---

# Parameter-Based Polynomial Regression

## Model Definition

A [Parameter-Based Polynomial Regression](Parameter-Based%20Polynomial%20Regression.md) is a special case of a Featured [Parameter-Based Linear Regression](Parameter-Based%20Linear%20Regression.md) $y = \phi ^{\top}(x)\theta+\epsilon$ with [Feature](Model%20Input.md) $x \in \mathbb{R}$ and parameters $\theta \in \mathbb{R}^K$. The transformation $\phi(x)$ often defined as the following

$$
\phi(x)
=
\begin{bmatrix}
\phi_{0}(x) \\
\phi_{1}(x) \\
\phi_{2}(x) \\
\phi_{3}(x) \\
\vdots \\
\phi_{K-1}(x) \\
\end{bmatrix}
=
\begin{bmatrix}
1 \\ x \\ x^2 \\ x^3 \\ \vdots \\ x^{K-1}
\end{bmatrix}
\in \mathbb{R}^{K}
$$

Thus, the [Model](Machine%20Learning%20Model.md) is a [Linear Combination](Linear%20Combination.md) of monomials of increasing degree

$$
f(x) = \sum_{k=0}^{K-1} \theta_{k}x^k = \phi ^{\top}(x)\theta
$$

## Multivariate Model Definition

For a given [Dataset](Dataset.md) with $0, \dots, N-1$ [Model Inputs](Model%20Input.md) $x$, the Design [Matrix](Matrix.md) $\Phi$ is used

$$
\Phi
:=
\begin{bmatrix}
\phi ^{\top}(x_{0}) \\
\phi ^{\top}(x_{1}) \\
\phi ^{\top}(x_{2}) \\
\phi ^{\top}(x_{3}) \\
\vdots \\
\phi ^{\top}(x_{N-1})
\end{bmatrix}
=
\begin{bmatrix}
\phi_{0}(x_{0}) & \dots & \phi_{K-1}(x_{0}) \\
\phi_{0}(x_{1}) & \dots & \phi_{K-1}(x_{1}) \\
\phi_{0}(x_{2}) & \dots & \phi_{K-1}(x_{2}) \\
\phi_{0}(x_{3}) & \dots & \phi_{K-1}(x_{3}) \\
\vdots & \ddots & \vdots \\
\phi_{0}(x_{N-1}) & \dots & \phi_{K-1}(x_{N-1}) \\
\end{bmatrix}
\in \mathbb{R}^{N \times K}
$$

Thus, the [Model](Machine%20Learning%20Model.md) can be expressed as the [Matrix Multiplication](Matrix%20Multiplication.md) of the Design [Matrix](Matrix.md) and the parameter vector. The parameter vector can be substituted with its optimized form using [Parameter-Based Linear Regression (MAP)](Parameter-Based%20Linear%20Regression%20%28MAP%29.md) or [Parameter-Based Linear Regression (MLE)](Parameter-Based%20Linear%20Regression%20%28MLE%29.md) application as shown, where the MLE requires $\Phi^{\top}\Phi$ to be [Invertible](Matrix%20Inverse.md) (e.g. $N \geq K$ distinct inputs) and the MAP estimate assumes the prior $\theta \sim \mathcal{N}(0, b^{2}I)$ and noise variance $\sigma^{2}$

$$
\begin{align}
f
&= \Phi\theta \\
f_{ML}
&= \Phi \theta_{ML} = \Phi (\Phi^{\top}\Phi)^{-1} \Phi^{\top} y \\
f_{MAP}
&= \Phi \theta_{MAP} = \Phi \left( \Phi ^{\top}\Phi+\frac{\sigma^2}{b^2}I \right)^{-1} \Phi ^{\top} y \\
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 295-299, 302
