---
aliases:
  - Error Function
  - Risk Function
  - Loss
tags:
  - optimization
  - machine-learning
date created: Monday, October 24th 2022, 4:03:26 pm
date modified: Friday, August 21st 2026, 10:17:59 am
---

# Loss Function

## Definition

The [Loss Function](Loss%20Function.md) is a [Function](../Function.md) that maps a ground truth label $y_{n}$ and prediction $\hat{y}_{n}$ to a non-negative number, referred to as the [Loss](Loss%20Function.md), that penalizes the discrepancy between them and vanishes when the two agree. [^1] [^2]

$$
L = f(y_{n}, \hat{y}_{n})
$$

Averaging the loss of a [Predictor](../Machine%20Learning%20Model.md) over the training set gives the [Empirical Risk](../Empirical%20Risk.md), and fitting the model by minimizing it is [Empirical Risk Minimization](../Empirical%20Risk%20Minimization.md). [^2] [^3]

### Examples

- Zero-one loss $f(y, \hat{y}) = \mathbb{I}(y \neq \hat{y})$ for classification, whose empirical risk is the misclassification rate [^2]
- [L2 Loss](../Least%20Squares%20Error.md) $(y - \hat{y})^2$ for regression, whose empirical risk is the [Mean Squared Error](Mean%20Squared%20Error.md) [^4]
- [L1 Loss](Least%20Absolute%20Error.md) $\lvert y - \hat{y} \rvert$, a more robust alternative to the L2 loss [^5]
- Negative log probability $-\log p(y \mid \hat{y})$ for probabilistic models, which leads to the [Cross Entropy](Cross%20Entropy.md) loss for classification [^6] [^8]

> [!NOTE] Choosing a Loss
> The choice of loss determines which statistic of $y$ the model predicts: the squared loss is minimized by the conditional [Mean](../Mean.md) and the absolute loss by the conditional median. [^7]

## References

[^1]: Dive into Deep Learning, Ch. 2.1.1.3, p. 75
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.1.4, p. 6
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.1.4, p. 7
[^4]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.2, p. 9
[^5]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.5.2, p. 176
[^6]: Probabilistic Machine Learning - An Introduction, Ch. 1.2.1.6, p. 8
[^7]: Dive into Deep Learning, Ch. 2.1.3.3, p. 84
[^8]: Probabilistic Machine Learning - An Introduction, Ch. 5.1.6.1, p. 178
