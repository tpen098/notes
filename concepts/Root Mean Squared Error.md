---
aliases: [Root Mean Squared Deviation, RMSE, RMDE]
tags: [optimization, machine-learning]
status: refined
date created: 2022-11-13T10:42:46
date modified: 2026-08-21T14:43:51
---

# Root Mean Squared Error

## Definition

---

The [Loss Function](Loss%20Function.md) can be defined as the square root of the [Mean](Mean.md) of the [Least-Squares Loss](Least%20Squares%20Error.md) over the $N$ samples, or the square root of the [Mean Squared Error](Mean%20Squared%20Error.md), with $y, \hat{y} \in \mathbb{R}^{N}$ collecting the [Labels](Model%20Label.md) and predictions of all samples. [^1]

$$
f(y, \hat{y})
= \sqrt{ \frac{1}{N} \lVert y - \hat{y} \rVert_{2}^{2} }
= \sqrt{ \frac{1}{N} \sum_{n=1}^N (y_{n} - \hat{y}_{n})^2 }
$$

## References

[^1]: Mathematics for Machine Learning, p. 298
