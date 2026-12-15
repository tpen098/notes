---
aliases: [Model, Predictor, Machine Learning Models, Models, Predictors]
tags: [machine-learning]
status: refined
date created: Sunday, November 13th 2022, 10:57:45 am
date modified: Friday, August 21st 2026, 10:20:49 am
---

# Machine Learning Model

## Definition as a Linear Function Predictor

A [Machine Learning Model](Machine%20Learning%20Model.md) can be thought of as a [Function](Function.md) that, given a particular [Model Input](Model%20Input.md), produces a prediction. Assuming a linear [Function](Function.md) of the input, the [Function](Function.md) applies a scaling factor $\theta$ to the input and adds a bias $\theta_{0}$ (strictly an affine function; it is a [Linear Mapping](Linear%20Mapping.md) only when $\theta_{0} = 0$)

$$
\begin{align}
f(x, \theta) &= \theta_{0} + \theta ^{\top} x \\
f(x, \theta) &= \theta_{0} + \sum_{d=1}^{D} \theta_{d} x^{(d)} \\
\end{align}
$$

## Definition as a Probabilistic Predictor

Given that [Model Inputs](Model%20Input.md) may be noisy, there is a need to quantify the effect of the noise and express a level of confidence or certainty on the output, or prediction. A [Machine Learning Model](Machine%20Learning%20Model.md) [Function](Function.md) can then be thought of as a [Probability Distribution](Probability.md).

## References

1. Mathematics for Machine Learning, pp. 254-256, 259
