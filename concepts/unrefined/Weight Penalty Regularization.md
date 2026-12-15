---
aliases: []
tags: [optimization, machine-learning]
date created: Sunday, November 13th 2022, 12:20:47 pm
date modified: Sunday, August 23rd 2026, 12:05:40 pm
---

# Weight Penalty Regularization

## Definition

Given an [Empirical Risk](../Empirical%20Risk.md) with the [L2 Loss](../Least%20Squares%20Error.md) as [Loss Function](Loss%20Function.md), i.e. the [Mean Squared Error](Mean%20Squared%20Error.md) of a [Predictor](../Machine%20Learning%20Model.md) $f$, the weight penalty adds the scaled [Dot Product](../Dot%20Product.md) of the weight vector with itself, $\lambda w^{\top}w = \lambda \lVert w \rVert_{2}^{2}$, to discourage weights with large magnitude, as in the [Regularized Least-Squares Problem](../Regularized%20Least-Squares%20Problem.md). [^1] [^2] [^3]

$$
R_{emp}(f, X, y) =
\frac{1}{N}
\sum_{n=1}^{N}(y_{n} - \hat{y}_{n})^2
+ \boxed{\lambda w ^{\top} w}
$$

This [Regularization](../Regularization.md) is called $\ell_2$ regularization or weight decay, and for linear regression ridge regression. [^1] [^2] [^3]

### Properties

- The regularization constant $\lambda \geq 0$ sets the trade-off: $\lambda = 0$ recovers unregularized least squares, and a larger $\lambda$ pulls $w$ towards $0$, giving a less flexible model [^1] [^3]
- Only the weights are penalized, not the bias (offset) term, since the bias only shifts the average output and does not contribute to overfitting [^2] [^3]
- It is the [Maximum A Posteriori Principle](../Maximum%20A%20Posteriori%20Principle.md) estimate under a zero-mean [Gaussian](../Gaussian%20Distribution.md) prior on the weights [^1] [^2]
- Some texts scale the penalty as $\frac{\lambda}{2} \lVert w \rVert_{2}^{2}$ so the factor cancels on differentiation [^3]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 4.5.3, p. 123
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 11.3, p. 381
[^3]: Dive into Deep Learning, Ch. 2.7.1.1, pp. 127-128
