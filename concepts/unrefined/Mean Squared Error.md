---
aliases:
  - Mean Squared Loss
  - Mean Squared Deviation
  - MSE
  - MDE
tags:
  - optimization
  - machine-learning
date created: Sunday, November 13th 2022, 10:42:46 am
date modified: Friday, August 21st 2026, 2:07:16 pm
---

# Mean Squared Error

## Definition

The [Mean Squared Error](Mean%20Squared%20Error.md) is the [Empirical Risk](../Empirical%20Risk.md) when the [Loss Function](Loss%20Function.md) is the [L2 Loss](../Least%20Squares%20Error.md), i.e. the [Mean](../Mean.md) of the squared errors over the $N$ examples. [^1] [^2]

$$
\text{MSE} = \frac{1}{N} \sum_{n=1}^{N} (y_{n} - \hat{y}_{n})^{2}
$$

For vector-valued labels, with the loss computed elementwise, the [Loss Function](Loss%20Function.md) is the mean of the [L2 Loss](../Least%20Squares%20Error.md) over a batch of size $b_n$ [^3]

$$
f(y_{n}, \hat{y}_{n}) =
\frac{1}{b_{n}}
\sum_{b=1}^{b_{n}}
\lVert y_{b} - \hat{y}_{b} \rVert_{2}^{2}
$$

### Properties

- Squaring penalizes over- and underestimates symmetrically and large residuals much more than small ones, so a single outlier can dominate the fit [^2]
- Minimizing the MSE gives the [Maximum Likelihood Estimation](../Maximum%20Likelihood%20Estimation.md) of a linear regression model under independent Gaussian noise of fixed variance [^4]
- The constant that minimizes the expected squared error is the (conditional) [Mean](../Mean.md) of $y$ [^5]
- Some texts include a factor $\frac{1}{2}$, which cancels the $2$ from differentiation without moving the minimum [^2]

Its square root is the [Root Mean Squared Error](../Root%20Mean%20Squared%20Error.md).

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.2, p. 9
[^2]: Dive into Deep Learning, Ch. 2.1.1.3, pp. 75-76
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5, p. 176
[^4]: Dive into Deep Learning, Ch. 2.1.3.2, p. 84
[^5]: Dive into Deep Learning, Ch. 2.1.3.3, p. 84
