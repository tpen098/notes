---
aliases: []
tags: [optimization, machine-learning]
date created: Sunday, November 13th 2022, 12:20:47 pm
date modified: Sunday, August 23rd 2026, 12:05:40 pm
---

# Weight Penalty Regularization

## Definition

Given a [Empirical Risk](../Empirical%20Risk.md) with [Loss Function](Loss%20Function.md) as [L2 Loss](../Least%20Squares%20Error.md) to utilize the [Mean Squared Error](Mean%20Squared%20Error.md) definition for a [Predictor](../Machine%20Learning%20Model.md) $f$, the weight penalty adds the scaled [Dot Product](../Dot%20Product.md) of the parameter vector with itself to discourage parameters with large magnitude, as in the [Regularized Least-Squares Problem](../Regularized%20Least-Squares%20Problem.md).

$$
R_{emp}(f, X, y) =
\frac{1}{N}
\sum_{n=1}^{N}(y_{n} - \hat{y}_{n})^2
+ \boxed{\lambda \theta ^{\top} \theta}
$$
