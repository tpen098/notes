---
aliases:
  - Deterministic PCA
tags:
  - machine-learning
date created: Tuesday, November 29th 2022, 6:59:24 pm
date modified: Friday, August 21st 2026, 3:46:33 pm
---

# Deterministic Principal Component Analysis

## Motivation

The [Principal Component Analysis](Principal%20Component%20Analysis.md) is an [Algorithm](../Algorithm.md) for determining a [Low-Dimensional Encoding](Low-Dimensional%20Encoding.md) and [Low-Dimensional Decoding](Low-Dimensional%20Decoding.md) of a given [Dataset](../Dataset.md) mainly focusing on the [Model Input](../Model%20Input.md) $\mathcal{X} = \{ x_{1}, \dots, x_{N} \}, x_{n} \in \mathbb{R}^{D}$, with zero [Mean](../Mean.md) $\mu = 0$ and a [Covariance Matrix](../Covariance.md) as shown

$$
S
= \frac{1}{N} \sum_{n=1}^N x_{n} x_{n}^{\top}
= \frac{1}{N} X X^{\top}
, X \in \mathbb{R}^{D \times N}
$$

## Centering

Subtract the [Mean](../Mean.md) of the entire [Model Input](../Model%20Input.md) [Dataset](../Dataset.md) $\mathcal{X}$ from every [Model Input](../Model%20Input.md) $x_{i}$ to center the data on the origin

$$
x' = x - \mu
$$

## Standardization

Divide the [Model Inputs](../Model%20Input.md) by the [Standard Deviation](../Standard%20Deviation.md) $\sigma_{d}$ of the [Model Input](../Model%20Input.md) [Dataset](../Dataset.md) $\mathcal{X}$ for each dimension $d$ to make the data unitless and normalize the [Variance](../Variance.md) to $1$ along each axis used.

$$
x'' = \frac{x'}{\sigma}
$$

## Low-Dimensional Encoder and Decoder

The [Matrix](../Matrix.md) $B$ with [Orthonormal](../Orthonormal.md) columns (eigenvectors) required to form the [Low-Dimensional Decoder](Low-Dimensional%20Decoding.md) $B$ and [Low-Dimensional Encoder](Low-Dimensional%20Encoding.md) $B^{\top}$ can be derived from the [Eigendecomposition](../Eigendecomposition.md) of the [Model Input](../Model%20Input.md) [Covariance Matrix](../Covariance.md) $S$ as follows

$$
S = BDB^{\top}
$$

The matrix $B_{m}$ keeps only the $m$ columns of $B$ that are the eigenvectors of the $m$ largest eigenvalues of $S$; $B_{m}B_{m}^{\top}$ is then the [Projection Matrix](../Projection.md) onto the principal subspace.

## Low-Dimensional Projection

Projecting the [Model Input](../Model%20Input.md) $x$ to a lower-dimension means applying [Low-Dimensional Encoding](Low-Dimensional%20Encoding.md) and [Low-Dimensional Decoding](Low-Dimensional%20Decoding.md) in succession.

$$
\tilde{x}_{norm} = B_{m}B_{m}^{\top}x
$$

## Back Projection

The centering and standardization must be removed to properly present the approximated [Model Input](../Model%20Input.md). These processes can be reversed by multiplying the current approximated [Model Input](../Model%20Input.md) $\tilde{x}_{norm}$ with the [Standard Deviation](../Standard%20Deviation.md) $\sigma$ per dimension and adding back the [Mean](../Mean.md) $\mu$

$$
\tilde{x}_{n} = \tilde{x}_{norm}\sigma + \mu
$$

## References

1. Mathematics for Machine Learning, Ch. 10, pp. 336-337
