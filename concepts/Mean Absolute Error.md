---
aliases:
  - MAE
  - Mean Absolute Errors
tags:
  - optimization
  - machine-learning
status: refined
date created: Tuesday, November 15th 2022, 11:09:05 am
date modified: Friday, August 21st 2026, 2:06:53 pm
---

# Mean Absolute Error

## Definition

The [Mean Absolute Error](Mean%20Absolute%20Error.md) is the [Empirical Risk](Empirical%20Risk.md) when the [Loss Function](Loss%20Function.md) is the [L1 Loss](Least%20Absolute%20Error.md), i.e. the [Mean](Mean.md) of the absolute errors over the $N$ examples. [^1] [^2]

$$
\text{MAE} = \frac{1}{N} \sum_{n=1}^{N} \lvert y_{n} - \hat{y}_{n} \rvert
$$

For vector-valued labels, with the loss computed elementwise, the [Loss Function](Loss%20Function.md) is the mean of the [L1 Loss](Least%20Absolute%20Error.md) over a batch of size $b_n$ [^3]

$$
f(y_{n}, \hat{y}_{n}) =
\frac{1}{b_{n}}
\sum_{b=1}^{b_{n}}
\lVert y_{b} - \hat{y}_{b} \rVert_{1}
$$

### Properties

- Unlike the [Mean Squared Error](Mean%20Squared%20Error.md), it grows only linearly with the residual, so it is much less sensitive to outliers; a single corrupted label barely moves the fit [^1] [^4]
- The constant that minimizes the expected absolute error is the (conditional) median of $y$ rather than its mean [^5] [^6]
- Minimizing it gives the [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md) under Laplace-distributed noise [^5]

## References

[^1]: Dive into Deep Learning, Ch. 2.1.1.3, p. 77
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 12.5, p. 420
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5, p. 176
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5.2, p. 176
[^5]: Dive into Deep Learning, Ch. 2.1.3.3, p. 84
[^6]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5.2, p. 177
