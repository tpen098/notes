---
tags: [statistics-probability]
aliases: [Beta, Beta Distributions]
date created: Tuesday, November 8th 2022, 12:45:49 pm
date modified: Tuesday, August 18th 2026, 9:19:58 pm
---

# Beta Distribution

## Definition

The [Beta Distribution](Beta%20Distribution.md) is a [Probability Density Function](Probability%20Density%20Function.md) of a continuous [Random Variable](Random%20Variable.md) on a finite interval $\mu \in [0, 1]$, with shape parameters $\alpha, \beta > 0$. The definition uses the [Gamma Function](Gamma%20Function.md) as shown:

$$
p(\mu|\alpha, \beta) =
\dfrac{\Gamma(\alpha + \beta)}
	 {\Gamma(\alpha) \Gamma(\beta)}
\mu^{\alpha-1}(1-\mu)^{\beta-1}
$$

## Mean

The [Mean](Mean.md) of a [Beta Distribution](Beta%20Distribution.md) is defined as the following

$$
\mathbb{E}[\mu] = \dfrac{\alpha}{\alpha + \beta}
$$

## Variance

The [Variance](Variance.md) of a [Beta Distribution](Beta%20Distribution.md) is defined as the following

$$
\mathbb{V}[\mu] =
\dfrac{\alpha\beta}
{(\alpha+\beta)^2 (\alpha + \beta + 1)}
$$

## Intuition

The [Variable](Variable.md) $\alpha$ moves the distribution towards $1$, whereas the [Variable](Variable.md) $\beta$ moves the distribution towards $0$.

### Special Cases

- For $\alpha = \beta = 1$, the [Beta Distribution](Beta%20Distribution.md) becomes a [Uniform Distribution](unrefined/Uniform%20Distribution.md) $\mathcal{U}[0, 1]$
- For $\alpha, \beta < 1$, the [Beta Distribution](Beta%20Distribution.md) spikes at $0$ and $1$
- For $\alpha, \beta > 1$, the [Beta Distribution](Beta%20Distribution.md) is unimodal or has one spike
- For $\alpha = \beta > 1$, the [Beta Distribution](Beta%20Distribution.md) is unimodal, symmetric, and centered (the [Mean](Mean.md) is $\frac{1}{2}$)

## Exponential Family Representation

Given the [Exponential Family](Exponential%20Family.md) representation of the [Bernoulli Distribution](Bernoulli%20Distribution.md) as shown

$$
p(x|\mu)
= \exp\left(
x\log\left(
\frac{\mu}{1-\mu} \right)
+ \log(1-\mu)
\right)
$$

The canonical [Conjugate Prior](unrefined/Conjugate%20Prior.md) will then have the following form

$$
p(\mu|\alpha, \beta)
= \frac{1}{\mu(1-\mu)}
\exp\left(
\alpha \log\frac{\mu}{1-\mu}
+ (\beta+\alpha)\log(1-\mu)
- A_{c}(\gamma)
\right)
$$

If the following parameters are used

$$
\gamma := \begin{bmatrix}
\alpha \\ \beta+\alpha
\end{bmatrix}
\atop
h_{c}(\mu) := \dfrac{1}{\mu(1-\mu)}
$$

Then the [Conjugate Prior](unrefined/Conjugate%20Prior.md) expression simplifies to the following, since $\alpha \log\frac{\mu}{1-\mu} + (\beta+\alpha)\log(1-\mu) = \alpha \log \mu + \beta \log(1-\mu)$ and $h_{c}(\mu)$ subtracts one from each exponent

$$
p(\mu|\alpha, \beta)
= \exp(
(\alpha-1)\log \mu
+ (\beta-1)\log(1-\mu)
- A_{c}(\alpha, \beta)
)
$$

In non-[Exponential Family](Exponential%20Family.md) representation, this reverts back to

$$
p(\mu|\alpha, \beta) \propto
\mu^{\alpha-1} (1-\mu)^{\beta-1}
$$

## References

1. Mathematics for Machine Learning, pp. 206-207, 213-214
