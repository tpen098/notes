---
aliases: [Negative-Log, Negative-Log Likelihood, Negative-Log Likelihood Function, Negative-Log Likelihood Functions, Negative-Log Function, Negative-Log Functions]
tags: [statistics-probability]
status: refined
date created: Sunday, November 13th 2022, 12:26:14 pm
date modified: Friday, August 21st 2026, 2:06:01 pm
---

# Maximum Likelihood Estimation

## Definition

Given the [Conditional Probability Mass Function](Conditional%20Probability%20Mass%20Function.md) or the likelihood function $p(x|\theta)$ that represents the probability of $x$ in an [IID](Independent%20and%20Identically%20Distributed.md) [Dataset](Dataset.md) given parameters $\theta$, the [Negative-Log Likelihood Function](Maximum%20Likelihood%20Estimation.md) is given by

$$
\mathcal{L}_{x}(\theta) = - \log(p(x|\theta))
$$

> [!NOTE] Fixed Dataset, Varying Parameters
> The variables $x$ are implied to be constant as opposed to the parameters $\theta$ that might change. Thus, $\mathcal{L}_{x}$ can be written as $\mathcal{L}$ instead.

The [Negative-Log Likelihood Function](Maximum%20Likelihood%20Estimation.md) tells how likely the particular setting of $\theta$ is for the fixed observation $x$ from the [Dataset](Dataset.md).

## Intuition for the Use of the Log Function

The [Logarithm](Logarithm%20Function.md) function is used as it is strictly increasing, so it doesn't change the location of the optima, and it represents very small numbers (e.g. products of many probabilities for an [IID](Independent%20and%20Identically%20Distributed.md) [Dataset](Dataset.md), which become sums $-\sum_{n} \log p(x_{n}|\theta)$) as more representable values.

The negative sign turns the maximization of the likelihood into a minimization. For a discrete [Probability Distribution](Probability.md) with values in $[0, 1]$, the [Logarithm](Logarithm%20Function.md) is non-positive, so the negative-log is non-negative. For a [Probability Density Function](Probability%20Density%20Function.md), densities can exceed $1$, so the negative-log likelihood can also be negative.

## Intuition for Maximum Likelihood

The likelihood of parameters $\theta$ fitting data $x$ is at its peak when the [Negative-Log Likelihood](Maximum%20Likelihood%20Estimation.md) is at its minimum, $\theta_{ML} = \arg\min_{\theta} \mathcal{L}(\theta)$. For discrete data the ideal lower bound is $\mathcal{L} = -\log(1) = 0$, although the attained minimum is generally larger.

Conversely, the likelihood is at its worst when the negative-log is at its maximum $\mathcal{L} = -\log(p(x|\theta) = 0) \to \infty$.

## References

1. Mathematics for Machine Learning, pp. 265-266
