---
aliases: [Parameter-Based Linear Regression Problem, Parameter-Based Linear Regression Problems, Parameter-Based Linear Regressions]
tags: [statistics-probability, machine-learning]
date created: Saturday, November 26th 2022, 11:59:22 am
date modified: Friday, August 21st 2026, 2:22:37 pm
---

# Parameter-Based Linear Regression

## Non-Featured Model Representation

The goal of [Parameter-Based Linear Regression](Parameter-Based%20Linear%20Regression.md) is to find parameters $\theta$ of a [Function](Function.md) [Model](Machine%20Learning%20Model.md) $f$ that maps the [Domain](Domain.md) $x \in \mathbb{R}^D$ to [Codomain](Codomain.md) $f(x) \in \mathbb{R}$ assuming a [Dataset](Dataset.md) wherein $y_{n} = f(x_{n}) + \epsilon$. The $\epsilon$ term is a [IID](Independent%20and%20Identically%20Distributed.md) [Random Variable](Random%20Variable.md) that describes the measurement noise and potentially unmodelled processes.

$$
y = f(x) + \epsilon
$$

Alternatively, for a [Normal Distribution](Gaussian%20Distribution.md) Noise with Zero [Mean](Mean.md), the [Model](Machine%20Learning%20Model.md) can be interpreted as a [Conditional Gaussian Distribution](Conditional%20Gaussian%20Distribution.md) given input $x$

$$
p(y|x) = \mathcal{N}(y|f(x), \sigma^{2})
\atop
y =
x^{\top}\theta + \epsilon,
\epsilon = \mathcal{N}(0, \sigma^2)
$$

The collection of all [Model Inputs](Model%20Input.md) $x$ can be defined using the Design [Transformation Matrix](Transformation%20Matrix.md) $X$

$$
X
:= [x_{1}, \dots, x_{N}]^{\top} \in \mathbb{R}^{N\times D}
$$

## Parameter Estimation

Given a [Parameter-Based Linear Regression](Parameter-Based%20Linear%20Regression.md) setting with a given [Dataset](Dataset.md), the [Likelihood function](unrefined/Bayes%27%20Theorem.md) for [Codomain](Codomain.md) $\mathcal{Y}$ is defined as shown

$$
\begin{align}
p(\mathcal{Y}|\mathcal{X}, \theta)
&= p(y_{1}, \dots, y_{N}|x_{1}, \dots, x_{N}, \theta) \\
&= \prod_{n=1}^{N} p(y_{n}|x_{n}, \theta) \\
&= \prod_{n=1}^{N} \mathcal{N}(y_{n}|x_{n}^{\top}\theta, \sigma^2) \\
\end{align}
$$

The parameters $\theta$ must maximize the [Likelihood Function](unrefined/Bayes%27%20Theorem.md) to minimize the [Loss](unrefined/Loss%20Function.md)

$$
\theta_{ML}
= \arg \max_{\theta}
  p(\mathcal{Y}|\mathcal{X},\theta) \in \mathbb{R}^D
$$

## Featured Model Representation

For nonlinear [Functions](Function.md), an arbitrary nonlinear transformation $\phi: \mathbb{R}^D \to \mathbb{R}^K$ can be applied for [Domain](Domain.md) $x \in \mathbb{R}^D$ to retain the [Linear Combination](Linear%20Combination.md). This changes the [Model](Machine%20Learning%20Model.md) [Function](Function.md) and [Probability](Probability.md) [Likelihood Function](unrefined/Bayes%27%20Theorem.md) to the following

$$
\begin{align}
p(y|x, \theta)
&= \mathcal{N}(y|\phi ^{\top}(x)\theta, \sigma^2) \\
\Longleftrightarrow
\phi ^{\top}(x)\theta + \epsilon
&= \sum_{k=0}^{K-1}\theta_{k}\phi_{k}(x)+\epsilon
\end{align}
$$

The collection of the nonlinear transformation $\phi$ on all [Model Inputs](Model%20Input.md) $x$ can be defined using the Design [Matrix](Matrix.md) $\Phi$

$$
\Phi
:=
\begin{bmatrix}
\phi ^{\top}(x_{1}) \\ \vdots \\ \phi ^{\top}(x_{N})
\end{bmatrix}
=
\begin{bmatrix}
\phi_{0}(x_{1}) & \dots & \phi_{k-1}(x_{1}) \\
\vdots & \ddots & \vdots \\
\phi_{0}(x_{N}) & \dots & \phi_{k-1}(x_{N}) \\
\end{bmatrix}
\in \mathbb{R}^{N \times K}
$$

The parameter vector $\theta$ that best approximates the [Model](Machine%20Learning%20Model.md) or provides the [Model](Machine%20Learning%20Model.md) [Codomain](Codomain.md) with minimal [Loss](unrefined/Loss%20Function.md) is determined via [Unconstrained Optimization](Unconstrained%20Optimization.md) or [Constrained Optimization](Constrained%20Optimization.md) techniques on Statistical Learning Theories

## References

1. Mathematics for Machine Learning, pp. 289-315
