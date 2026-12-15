---
aliases:
  - MAE
  - Mean Absolute Errors
tags:
  - optimization
  - machine-learning
date created: Tuesday, November 15th 2022, 11:09:05 am
date modified: Friday, August 21st 2026, 2:06:53 pm
---

# Mean Absolute Error

## Definition

The [Loss Function](Loss%20Function.md) can be defined as the [Mean](../Mean.md) of the [L1 Loss](Least%20Absolute%20Error.md) by batch size $b_n$

$$

f(y_{n}, \hat{y}_{n}) =
\frac{1}{b_{n}}
\sum_{b=1}^{b_{n}}
\lVert y_{b} - \hat{y}_{b} \rVert_{1}
$$
