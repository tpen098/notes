---
aliases: [Empirical Risk Minimizations]
tags: [machine-learning]
status: refined
date created: Sunday, November 13th 2022, 10:00:24 am
date modified: Thursday, August 20th 2026, 6:28:15 pm
---

# Empirical Risk Minimization

## Statement

Given a [Dataset](Dataset.md) with $N$ pairs, the goal is to find parameter values $\theta^*$ to the [Predictor](Machine%20Learning%20Model.md) $f(\cdot, \theta): \mathbb{R}^D \to \mathbb{R}$ such that the prediction $\hat{y}_{n}$ or output of the [Predictor](Machine%20Learning%20Model.md) is close to the [Ground Truths](Model%20Label.md), as measured by a [Loss Function](Loss%20Function.md)

$$
f(x_{n}, \theta^*) = \hat{y}_{n} \approx y_{n}, \forall n
$$

Minimizing the [Empirical Risk](Empirical%20Risk.md) $R_{emp}$ of the [Predictor](Machine%20Learning%20Model.md) by a given [Dataset](Dataset.md) requires finding the right parameters $\theta^*$.

## References

1. Mathematics for Machine Learning, pp. 259-260
