---
aliases:
  - Probabilistic PCA
tags:
  - statistics-probability
  - machine-learning
date created: Wednesday, November 30th 2022, 6:06:23 pm
date modified: Friday, August 21st 2026, 2:29:53 pm
---

# Probabilistic Principal Component Analysis

Given a [Model Input](../Model%20Input.md) [IID Dataset](../Independent%20and%20Identically%20Distributed.md) $\mathcal{X} = \{ x_{1}, \dots, x_{N} \}, x_{n} \in \mathbb{R}^{D}$ with zero [Mean](../Mean.md) $\mu = 0$ and a [Covariance Matrix](../Covariance.md) $S$ as shown

$$
S
= \frac{1}{N} \sum_{n=1}^N x_{n} x_{n}^{\top}
= \frac{1}{N} X X^{\top}
, X \in \mathbb{R}^{D \times N}
$$

There exists a [Low-Dimensional Representation](Low-Dimensional%20Encoding.md)
