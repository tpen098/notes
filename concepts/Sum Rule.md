---
aliases:
  - Marginalization
tags:
  - statistics-probability
date created: Sunday, August 16th 2026, 3:58:49 pm
date modified: Friday, August 21st 2026, 3:31:09 pm
---

# Sum Rule

## Marginal Probability Mass Function via Joint Probability Mass Function

For [Random Variables](Random%20Variable.md) $X = \{ X_{1}, \dots, X_{D}\} \in \mathbb{R}^D$ in a Discrete [Target Space](Target%20Space.md), the [Marginal Probability Mass Function](Marginal%20Probability%20Mass%20Function.md) $p(x_{i})$ can be defined as sequential summations of the [Joint Probability Mass Function](Joint%20Probability%20Mass%20Function.md) $p(x_{1}, \dots, x_{n})$ with respect to every [Target Space](Target%20Space.md) except $\mathcal{T}_{i}$

$$ p(x_{i}) =
\sum_{X_{n}}
\dots
\sum_{X_{1}}
p(x_{1}, \dots, x_{n}) $$

Where the summations are over all points in the range of $X = \{ X_1,\dots, X_{n} \} \setminus \{ X_{i} \}$ where $X_{i} = x_{i}$

## Marginal Cumulative Distribution via Joint Cumulative Distribution


For [Random Variables](Random%20Variable.md) $X = \{ X_{1}, \dots, X_{D}\} \in \mathbb{R}^D$ in a Continuous [Target Space](Target%20Space.md), the [Marginal Cumulative Distribution Function](Marginal%20Cumulative%20Distribution%20Function.md) $p(x_{i})$ can be defined as sequential integrations of the [Joint Cumulative Distribution Function](Joint%20Cumulative%20Distribution%20Function.md) $p(x_{1}, \dots, x_{n})$ with respect to every [Target Space](Target%20Space.md) except $\mathcal{T}_{i}$

$$ p(x_{i}) =
\int
\dots
\int
p(x_{1}, \dots, x_{n})
\;
d_{x_{1}} \dots d_{x_{i-1}} d_{x_{i+1}} \dots d_{x_{n}}
$$

Where the integrations are all over points in the range $X = \{ X_1,\dots, X_{n} \} \setminus \{ X_{i} \}$ where $X_{i} = x_{i}$

## Marginal Probability Density Function via Joint Probability Density Distribution

For [Random Variables](Random%20Variable.md) $X = \{ X_{1}, \dots, X_{D}\} \in \mathbb{R}^D$ in a Continuous [Target Space](Target%20Space.md), the [Marginal Probability Density Function](Marginal%20Probability%20Density%20Function.md) $p(x_{i})$ can be defined as sequential integrations of the [Joint Probability Density Function](Joint%20Probability%20Density%20Function.md) $p(x_{1}, \dots, x_{n})$ with respect to every [Target Space](Target%20Space.md) except $\mathcal{T}_{i}$

$$ p(x_{i}) =
\int
\dots
\int
p(x_{1}, \dots, x_{n})
\;
d_{x_{1}} \dots d_{x_{i-1}} d_{x_{i+1}} \dots d_{x_{n}}
$$

Where the integrations are all over points in the range $X = \{ X_1,\dots, X_{n} \} \setminus \{ X_{i} \}$ where $X_{i} = x_{i}$

## References

1. Mathematics for Machine Learning, pp. 184
2. Applied Statistics and Probability for Engineers, p. 108
