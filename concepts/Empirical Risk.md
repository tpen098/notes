---
aliases: [Empirical Risks]
tags: [machine-learning]
status: refined
date created: Sunday, November 13th 2022, 11:49:16 am
date modified: Thursday, August 20th 2026, 6:27:50 pm
---

# Empirical Risk

## Definition

The [Empirical Risk](Empirical%20Risk.md) is defined as the [Empirical Mean](Empirical%20Mean.md) of a given [Loss Function](Loss%20Function.md), an [IID Dataset](Independent%20and%20Identically%20Distributed.md) $(X, y)$ and [Predictor](Machine%20Learning%20Model.md) $f$ with its prediction $\hat{y}_{n} = f(x_{n}, \theta)$.

$$
R_{emp}(f, X, y) = \frac{1}{N} \sum_{n=1}^N l(y_{n}, \hat{y}_{n})
$$

## References

1. Mathematics for Machine Learning, pp. 259-260
