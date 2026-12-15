---
aliases: [Identity Activation, Identity Activation Functions]
tags: [optimization, machine-learning]
status: refined
date created: Monday, October 24th 2022, 1:53:12 pm
date modified: Sunday, August 23rd 2026, 12:02:24 pm
---

# Identity Activation Function

## Definition

The [Identity Activation Function](Identity%20Activation%20Function.md) is the [Activation Function](Activation%20Function.md) that returns its input unchanged, i.e. the special case $c = 1$ of a linear activation $\varphi(a) = c\,a$. [^1] [^2]

$$
\sigma(x) = x
$$

> [!NOTE] Collapse of Layers
> With the identity activation, a hidden layer adds no expressive power: substituting $H = XW^{(1)} + b^{(1)}$ into the output layer $O = HW^{(2)} + b^{(2)}$ gives the single [Affine Transformation](Affine%20Transformation.md) $O = X W^{(1)}W^{(2)} + b^{(1)}W^{(2)} + b^{(2)}$. [^2] Any number of such layers therefore reduces to a regular linear model, which is why hidden layers use nonlinear activations. [^1] [^2]

## References

[^1]: Probabilistic Machine Learning - An Introduction, Ch. 13.2.3, pp. 428-429
[^2]: Dive into Deep Learning, Ch. 4.1.2.2, pp. 198-199
