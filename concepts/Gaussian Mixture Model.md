---
aliases:
  - Gaussian Mixture Models
tags:
  - statistics-probability
  - machine-learning
status: refined
date created: Tuesday, December 6th 2022, 4:06:24 pm
date modified: Friday, August 21st 2026, 3:47:44 pm
---

# Gaussian Mixture Model

## Definition

A [Gaussian Mixture Model](Gaussian%20Mixture%20Model.md) is a [Mixture Model](Mixture%20Model.md) of $K$ [Gaussians](Gaussian%20Distribution.md) $\mathcal{N}(x|\mu_{k}, \Sigma_{k})$ with mixture weights $\pi_{k}$, means $\mu_{k}$ and covariances $\Sigma_{k}$, collected in the parameters $\theta := \{ \pi_{k}, \mu_{k}, \Sigma_{k}: k=1, \dots, K \}$. It is also called a mixture of Gaussians. [^1] [^2]

$$
p(x|\theta)
= \sum_{k=1}^{K} \pi_{k} p_{k}(x)
= \sum_{k=1}^{K} \pi_{k} \; \mathcal{N}(x|\mu_{k}, \Sigma_{k})
$$

Each component contributes its own set of elliptical density contours, and with sufficiently many components a [Gaussian Mixture Model](Gaussian%20Mixture%20Model.md) can approximate any smooth distribution over $\mathbb{R}^{D}$. [^1] A [Univariate Gaussian Mixture](Univariate%20Gaussian%20Mixture.md) is the one-dimensional case.

### Clustering

GMMs are used for unsupervised clustering: after fitting $\theta$ (e.g. by [Maximum Likelihood Estimation](Maximum%20Likelihood%20Estimation.md)), the responsibility of cluster $k$ for a data point $x_{n}$ is the posterior probability of its latent component $z_{n}$, given by [Bayes' Theorem](Bayes%27%20Theorem.md) [^1] [^3]

$$
r_{nk} = p(z_{n} = k \mid x_{n}, \theta) = \frac{\pi_{k} \, \mathcal{N}(x_{n}|\mu_{k}, \Sigma_{k})}{\sum_{k'=1}^{K} \pi_{k'} \, \mathcal{N}(x_{n}|\mu_{k'}, \Sigma_{k'})}
$$

Assigning each point to its most probable cluster $\hat{z}_{n} = \arg\max_{k} r_{nk}$ is called hard clustering. [^3]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 3.5.1, p. 97
[^2]: Probabilistic Machine Learning - An Introduction, Ch. 3.5, p. 96
[^3]: Probabilistic Machine Learning - An Introduction, Ch. 3.5.1, p. 98
