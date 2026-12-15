---
aliases:
  - Beta-Bernoulli
tags:
  - statistics-probability
status: refined
date created: 2022-11-08T15:40:53
date modified: 2026-08-18T21:20:43
---

# Beta-Bernoulli Conjugacy

## Definition

Let $x \in \{ 0, 1 \}$ be distributed according to the [Bernoulli Distribution](Bernoulli%20Distribution.md)

$$
p(x| \theta) = \theta^x(1-\theta)^{1-x},
\theta \in [0, 1]
$$

If the parameter $\theta$ is distributed according to a [Beta Distribution](Beta%20Distribution.md) with parameters $\alpha, \beta$ as shown

$$
p(\theta| \alpha, \beta)
\propto \theta^{\alpha-1}(1-\theta)^{\beta-1}
$$

Then the _posterior_ by [Conjugacy](Conjugate%20Prior.md) can be computed as the following

$$
\begin{align}
p(\theta|x, \alpha, \beta)
&\propto p(x|\theta)p(\theta|\alpha, \beta) \\
&\propto
\theta^x(1-\theta)^{1-x}
\theta^{\alpha-1}(1-\theta)^{\beta-1} \\
&\propto
\theta^{\alpha+x-1} (1-\theta)^{\beta+(1-x)-1} \\
&\propto
p(\theta|\alpha + x, \beta + (1-x)) \\
&\propto
Beta (\alpha + x, \beta + (1-x))
\end{align}
$$

## References

1. Mathematics for Machine Learning, p. 209
