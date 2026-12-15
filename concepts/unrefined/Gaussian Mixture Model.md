---
aliases:
  - Gaussian Mixture Models
tags:
  - statistics-probability
  - machine-learning
date created: Tuesday, December 6th 2022, 4:06:24 pm
date modified: Friday, August 21st 2026, 3:47:44 pm
---

# Gaussian Mixture Model

## Definition

A [Gaussian Mixture Model](Gaussian%20Mixture%20Model.md) is a [Mixture Model](Mixture%20Model.md) of $K$ [Gaussians](../Gaussian%20Distribution.md) $\mathcal{N}(x|\mu_{k}, \Sigma_{k})$ with parameters $\theta := \{ \pi_{k}, \mu_{k}, \Sigma_{k}: k=1, \dots, K \}$

$$
p(x|\theta)
= \sum_{k=1}^{K} \pi_{k} p_{k}(x)
= \sum_{k=1}^{K} \pi_{k} \; \mathcal{N}(x|\mu_{k}, \Sigma_{k})
$$
