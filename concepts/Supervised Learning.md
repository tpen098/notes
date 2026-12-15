---
aliases: []
tags: [machine-learning]
date created: Sunday, November 13th 2022, 1:04:00 pm
date modified: Friday, August 21st 2026, 3:32:05 pm
---

# Supervised Learning

## Conditional Probability

Given a [Dataset](Dataset.md) $\mathcal{D} = {(x_{n}, y_{n})}$, the target [Model](Machine%20Learning%20Model.md) with a conditional [Probability](Probability.md) $p(\mathcal{D}|\theta)$, assuming a linear model $x_{n}^{\top} \theta$, can be written as the following

$$
p(\mathcal{D}|\theta) \to (\hat{y}_{n}|x_{n}, \theta)
$$

Further assuming an [IID Dataset](Independent%20and%20Identically%20Distributed.md), the [Model](Machine%20Learning%20Model.md) can be represented as a product of [Probabilities](Probability.md) or a sum of [Probabilities](Probability.md) under [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md).

$$
\begin{align}
p(\mathcal{D}|\theta)
&= p(\mathcal{Y}|\mathcal{X}, \theta) \\
&= \prod_{n=1}^{N} p(\hat{y}_{n}|x_{n}, \theta) \\
\\
\mathcal{L}_{\mathcal{D}}
&= -\log(p(\mathcal{Y}|\mathcal{X}, \theta)) \\
&= -\sum_{n=1}^{N} \log(p(\hat{y}_{n}|x_{n}, \theta)) \\
\end{align}
$$

## Gaussian Distribution

Assuming an [Independent](Statistical%20Independence.md) [Gaussian](Gaussian%20Distribution.md) noise with zero [Mean](Mean.md) and standard deviation $\sigma^2$ $\epsilon_{n} \sim \mathcal{N}(0, \sigma^2)$, the likelihood of each [Example](Model%20Input.md)-[Label](Model%20Label.md) pair $(x_{n}, y_{n})$ can be defined as the following

$$
p(y_{n}|x_{n}, \theta) =
\mathcal{N}(y_{n}|x_{n}^{\top}\theta, \sigma^2)
$$

Under an [IID Dataset](Independent%20and%20Identically%20Distributed.md), this is further expressed as the following

$$
\begin{align}
p(\mathcal{D}|\theta)
&= p(\mathcal{Y}|\mathcal{X}, \theta) \\
&= \prod_{n=1}^{N} p(\hat{y}_{n}|x_{n}^{\top}\theta, \sigma^2) \\
\\
\mathcal{L}_{\mathcal{D}}
&= -\log(p(\mathcal{Y}|\mathcal{X}, \theta)) \\
&= -\sum_{n=1}^{N} \log(p(\hat{y}_{n}|x_{n}^{\top}\theta, \sigma^2)) \\
\end{align}
$$

In full expression of the [Gaussian Distribution](Gaussian%20Distribution.md), the [Conditional CDF](Conditional%20Cumulative%20Distribution%20Function.md) or [Conditional PMF](Conditional%20Probability%20Mass%20Function.md) can be expressed as an [Empirical Risk](Empirical%20Risk.md) with a constant term

$$
\begin{align}
\mathcal{L}_{\mathcal{D}}(\theta)
&=
-\sum_{n=1}^{N}\log\left( \frac{1}{\sqrt{ 2\pi \sigma^2 }}
\exp\left( - \frac{(\hat{y}_{n} - x_{n}^{\top}\theta)^2}{2\sigma^2} \right)
\right) \\
&= \sum_{n=1}^{N}
\left( \frac{(\hat{y}_{n} - x_{n}^{\top}\theta)^2}{2\sigma^2} \right)
- \sum_{n=1}^{N}
 \log\left( \frac{1}{\sqrt{ 2\pi \sigma^2 }} \right)
\end{align}
$$

## References
1. Mathematics for Machine Learning, pp. 266-268
