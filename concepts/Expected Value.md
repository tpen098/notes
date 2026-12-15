---
aliases: [Expected Values, Expectation, Expectations]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 2:08:24 pm
date modified: Thursday, August 20th 2026, 6:46:21 pm
---

# Expected Value

## Univariate Continuous Definition

The [Expected Value](Expected%20Value.md) of a [Function](Function.md) $g: \mathbb{R} \to \mathbb{R}$ of a univariate, continuous [Random Variable](Random%20Variable.md) $X \sim p(x)$ by a [Target Space](Target%20Space.md) $\mathcal{X}$ is given as the following

$$
\mathbb{E}_{x}[g(x)] = \int_{\mathcal{X}} g(x)p(x) \, dx
$$

## Univariate Discrete Definition

The [Expected Value](Expected%20Value.md) of a [Function](Function.md) $g: \mathbb{R} \to \mathbb{R}$ of a univariate, discrete [Random Variable](Random%20Variable.md) $X \sim p(x)$ by a [Target Space](Target%20Space.md) $\mathcal{X}$ is given as the following [^1][^2]

$$
\mathbb{E}_{x}[g(x)] = \sum_{x \in \mathcal{X}} g(x)p(x)
$$

## Multivariate Definition

The [Expected Value](Expected%20Value.md) of a multivariate [Random Variable](Random%20Variable.md) $X \sim p(x)$ by a [Target Space](Target%20Space.md) $\mathcal{X}$ is given as the following [Matrix](Matrix.md)

$$
\mathbb{E}_{x}[g(x)] =
\begin{bmatrix}
\mathbb{E}_{x_{1}}[g(x_{1})] \\
\vdots \\
\mathbb{E}_{x_{D}}[g(x_{D})]
\end{bmatrix}
$$

## Linearity

Given a real-valued [Function](Function.md) as shown in the following

$$
f(x) = ag(x) + bh(x), \;
a, b \in \mathbb{R}, x \in \mathbb{R}^D
$$

It can be shown that the [Expectation](Expected%20Value.md) is a linear operator

$$
\begin{align}
\mathbb{E}_{X}[f(x)]
&= \int f(x)p(x) \, dx \\
&= \int [ag(x)+bh(x)]p(x) \, dx \\
&= a \int g(x)p(x) \, dx + b \int h(x)p(x) \, dx \\
&= a \mathbb{E}_{X}[g(x)] + b\mathbb{E}_{X}[h(x)]
\end{align}
$$

## Mean of an Affine Transformation

Given a [Random Variable](Random%20Variable.md) $X$ with an [Affine Transformation](Affine%20Transformation.md) $y = Ax + b$, the [Mean](Mean.md) is defined as the following

$$
\mathbb{E}_{Y}[y]
= E_{X}[Ax] + b
= A E_{X}[x] + b
$$

## References

[^1]: Mathematics for Machine Learning, pp. 187-189, 194
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.3, pp. 1192-1193
