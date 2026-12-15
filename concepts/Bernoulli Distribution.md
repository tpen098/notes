---
aliases:
  - Bernoulli
tags:
  - statistics-probability
status: refined
date created: Monday, November 7th 2022, 5:36:54 pm
date modified: Sunday, August 16th 2026, 4:00:23 pm
---

# Bernoulli Distribution

## Definition

The [Bernoulli Distribution](Bernoulli%20Distribution.md) is a [Probability Mass Function](Probability%20Mass%20Function.md) for a single binary [Random Variable](Random%20Variable.md) $X$ with state $x \in \{ 0, 1 \}$. It is mainly described by a single, continuous parameter $\mu \in [0, 1]$ that represents the [Probability](Probability.md) $p(X=1)$ [^1][^2]

$$
p(x|\mu) = \mu^x (1-\mu)^{1-x}
$$

## Mean

The [Mean](Mean.md) of a [Bernoulli Distribution](Bernoulli%20Distribution.md) is equal to its describing parameter $\mu$ as shown in the following

$$
\mathbb{E}[x] = \mu
$$

## Variance

The [Variance](Variance.md) of a [Bernoulli Distribution](Bernoulli%20Distribution.md) is equal to the product of parameter $\mu$ by $(1-\mu)$ as shown in the following

$$
\mathbb{V}[x] = \mu (1-\mu)
$$

## Exponential Family Representation

Consider a [Bernoulli Distribution](Bernoulli%20Distribution.md) described as the following

$$
p(x|\mu) = \mu^x (1-\mu)^{1-x}, x \in \{ 0, 1 \}
$$

The expression can be rewritten as a member of the [Exponential Family](Exponential%20Family.md) as shown in the following

$$
\begin{align}
p(x|\mu)
&= \exp(\log(\mu^x (1-\mu)^{1-x})) \\
&= \exp(x \log(\mu)+(1-x)\log(1-\mu)) \\
&= \exp(x \log(\mu)-x\log(1-\mu)+\log(1-\mu)) \\
&= \exp\left( x\log\left( \frac{\mu}{1-\mu} \right) + \log(1-\mu) \right)
\end{align}
$$

The properties of the [Exponential Family](Exponential%20Family.md) are listed as follows

$$
\begin{align}
h(x) &= 1 \\
\theta &= \log\left( \frac{\mu}{1-\mu} \right) \\
\phi(x) &= x \\
A(\theta) &= -\log (1-\mu) = \log(1+ \exp(\theta))
\end{align}
$$

### Sigmoid Function

The original $\mu$ parameter relates to $\theta$ using the [Sigmoid Activation Function](Sigmoid%20Activation%20Function.md) as shown in the following. This effectively squeezes a real value $\theta \in \mathbb{R}$ into the open interval $\mu \in (0, 1)$ (the endpoints $\mu = 0, 1$ have no finite natural parameter $\theta$)

$$
\mu = \frac{1}{1+\exp(-\theta)}
$$

## References

[^1]: Mathematics for Machine Learning, pp. 205-206, 212-213
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix C.4, pp. 1196, 1199-1200
