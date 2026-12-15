---
aliases: [Relative Entropy]
tags: [statistics-probability, information-theory]
date created: Sunday, November 13th 2022, 9:23:37 pm
date modified: Friday, August 21st 2026, 9:58:20 am
---

# Kullback–Leibler Divergence

## Definition

The [[Kullback–Leibler Divergence]] or [[Kullback–Leibler Divergence|Relative Entropy]] between two [[Probability|Probability Distribution]] [[Function|Functions]] $P(x), Q(x)$ that are defined in the same [[Sample Space]] is defined as the [[Mean]], with respect to $P$, of the log-ratio of $P(x)$ to $Q(x)$

$$
D_{KL}(P\mid\mid Q)
= \sum_{x}P(x)\log\left( \frac{P(x)}{Q(x)} \right)
$$

> [!NOTE] Lower Bounds
> The [[Gibbs’ Inequality]] states that the [[Kullback–Leibler Divergence|Relative Entropy]] is always greater or equal to zero.

## References

1. Information Theory, Inference, and Learning Algorithms, p. 46
