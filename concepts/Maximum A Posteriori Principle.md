---
aliases: [Maximum A Posteriori Estimation, MAP Estimation]
tags: [statistics-probability]
date created: Sunday, November 13th 2022, 1:29:43 pm
date modified: Friday, August 21st 2026, 2:04:07 pm
---

# Maximum A Posteriori Principle

## Statement

Using [Bayes' Theorem](unrefined/Bayes%27%20Theorem.md), prior knowledge on the distribution of parameters $\theta$ and a given likelihood function leads to a term proportional to the posterior $p(\theta|\mathcal{D})$. Since the [Probability](Probability.md) $p(\mathcal{D})$ is not a [Function](Function.md) that's dependent on $\theta$, it does not affect the optimization.

$$
p(\theta|\mathcal{D})
= \frac{p(\mathcal{D}|\theta)p(\theta)}{p(\mathcal{D})}
\propto p(\mathcal{D}|\theta)p(\theta)
$$

Instead of estimating the minimum of the negative log-likelihood as in [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md), the minimum of the negative log-posterior can be estimated instead, known as the [Maximum A Posteriori Estimation](Maximum%20A%20Posteriori%20Principle.md) as shown. The term $\log(p(\mathcal{D}))$ is constant in $\theta$ and drops out of the $\arg\max$

$$
\begin{align}
\log p(\theta|\mathcal{D})
&= \log(p(\mathcal{D}|\theta))
+ \log(p(\theta))
- \log(p(\mathcal{D}))
\\
arg\max_{\theta} \log(p(\theta|\mathcal{D}))
&= arg\max_{\theta} (\log(p(\mathcal{D}|\theta)) + \log(p(\theta)))
\\
arg\max_{\theta} \log(p(\theta|\mathcal{D}))
&= arg\min_{\theta} (-\log(p(\mathcal{D}|\theta)) - \log(p(\theta)))
\end{align}
$$

## Parameter as Gaussian Distribution

If the [Probability Distribution](Probability.md) of the parameter $p(\theta)$ is assumed to be a [Gaussian Distribution](Gaussian%20Distribution.md) with zero [Mean](Mean.md), then the [Regularization](Regularization.md) component $-\log(p(\theta))$ becomes [Weight Penalty Regularization](unrefined/Weight%20Penalty%20Regularization.md).

$$
\begin{align}
p(\theta) = \mathcal{N}(0, \sigma^{2}I)
&\implies -\log(p(\theta))
= \frac{1}{2\sigma^{2}}\theta ^{\top}\theta + \text{const}
= \lambda\theta ^{\top}\theta + \text{const}
\end{align}
$$

## References

1. Mathematics for Machine Learning, pp. 268-270
