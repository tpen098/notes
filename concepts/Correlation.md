---
aliases:
  - Correlations
tags:
  - statistics-probability
status: refined
date created: Friday, August 21st 2026, 2:39:11 pm
date modified: Friday, August 21st 2026, 2:39:21 pm
---

# Correlation

## Definition

The (Pearson) [Correlation](Correlation.md) coefficient of two [Random Variables](Random%20Variable.md) $X$ and $Y$ is their [Covariance](Covariance.md) normalized by the product of their [Standard Deviations](Standard%20Deviation.md), which gives a measure of linear dependence with a finite lower and upper bound. [^1]

$$
\rho = \operatorname{corr}[X, Y] = \frac{\operatorname{Cov}[X, Y]}{\sqrt{\mathbb{V}[X] \, \mathbb{V}[Y]}}
$$

### Properties

- $-1 \leq \rho \leq 1$ [^1]
- $\operatorname{corr}[X, Y] = 1$ if and only if $Y = aX + b$ with $a > 0$ for some parameters $a$ and $b$; the coefficient measures the degree of linearity of the relationship, not the slope of the regression line [^1]
- [Statistical Independence](Statistical%20Independence.md) implies $\operatorname{corr}[X, Y] = 0$, but uncorrelated variables need not be independent, e.g. $X \sim U(-1, 1)$ and $Y = X^{2}$ [^2]
- Correlation does not imply causation: two variables can be strongly correlated because of a hidden common cause [^2]

### Correlation Matrix

For a random vector $x$ with auto-covariance [Matrix](Matrix.md) $K_{xx} = \Sigma$, the correlation matrix has entries $\operatorname{corr}[X_{i}, X_{j}]$ and ones on the diagonal: [^3]

$$
\operatorname{corr}(x) = \operatorname{diag}(K_{xx})^{-\frac{1}{2}} \, K_{xx} \, \operatorname{diag}(K_{xx})^{-\frac{1}{2}}
$$

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 3.1.2, p. 78
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 3.1.3-3.1.4, p. 79
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 3.1.2, pp. 78-79
