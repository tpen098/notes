---
aliases: [Least-Squares Problems]
tags: [optimization, machine-learning]
date created: Sunday, November 13th 2022, 12:01:55 pm
date modified: Friday, August 21st 2026, 10:05:51 am
---

# Least-Squares Problem

## Definition

Given an [Empirical Risk](Empirical%20Risk.md) of a [Predictor](Machine%20Learning%20Model.md) $f(x_{n}, \theta) = \theta ^{\top} x_{n}$, and [IID](Independent%20and%20Identically%20Distributed.md) [Dataset](Dataset.md) $\mathcal{D} = \{ (x_n, y_n) \}$, the [Loss Function](unrefined/Loss%20Function.md) can be defined using the [L2 Loss](Least%20Squares%20Error.md) to form the [Mean Squared Error](unrefined/Mean%20Squared%20Error.md). Minimizing this risk or loss leads to the [Model](Machine%20Learning%20Model.md) fitting the [Dataset](Dataset.md)

$$
\min_{\theta \in \mathbb{R}^D}
\frac{1}{N} \sum_{n=1}^N (y_{n} - f(x_{n}, \theta))^2
$$

Substituting the predictor output $\hat{y}_{n} = f(x_{n}, \theta) = \theta ^{\top} x_{n}$ allows the form to be expressed as the following, with the [Matrix](Matrix.md) $X = [x_{1}, \dots, x_{N}]^{\top} \in \mathbb{R}^{N \times D}$ and $y = [y_{1}, \dots, y_{N}]^{\top} \in \mathbb{R}^{N}$

$$
\min_{\theta \in \mathbb{R}^D}
\frac{1}{N} \sum_{n=1}^N (y_{n} - \theta^{\top} x_{n})^2 =
\min_{\theta \in \mathbb{R}^D}
\frac{1}{N} \lVert y - X \theta \rVert_{2}^2
$$

## References

1. Mathematics for Machine Learning, pp. 260-261
