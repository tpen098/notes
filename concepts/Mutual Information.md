---
aliases: []
tags: [statistics-probability, information-theory]
status: refined
date created: 2022-09-19T18:39:05
date modified: 2026-08-21T14:15:47
---

# Mutual Information

## Definition

Given two [Random Variables](Random%20Variable.md) $X, Y$, the [Mutual Information](Mutual%20Information.md) measures the [Average](Mean.md) reduction in [Uncertainty](Entropy.md) about one of the [Random Variables](Random%20Variable.md) if the other is given. It is defined using the individual [Entropy](Entropy.md) of the first [Random Variable](Random%20Variable.md) minus the [Conditional Entropy](Conditional%20Entropy.md) given the second [Random Variable](Random%20Variable.md), defined as the following [^1] [^2] [^3]

$$
I(X;Y) = H(X) - H(X|Y) = H(Y) - H(Y|X) = I(Y;X)
$$

The symmetry $I(X;Y) = I(Y;X)$ follows from the chain rule of [Joint Entropy](Joint%20Entropy.md), $H(X, Y) = H(X) + H(Y|X) = H(Y) + H(X|Y)$ [^3]

## General Bounds

$$0 \leq I(X;Y) \leq \min \{H(X), H(Y)\}$$

## Independent Events

If the [Random Variables](Random%20Variable.md) $X, Y$ are [Statistically Independent](Statistical%20Independence.md), then their [Mutual Information](Mutual%20Information.md) is zero as knowing the other doesn't provide a change of [Entropy](Entropy.md) to the other [Random Variable](Random%20Variable.md)

$$
\begin{align}
I(X;Y) = I(Y;X)
&= H(X) - H(X|Y) \\
&= H(X) - H(X) \\
&= 0 \\
I(X;Y) = I(Y;X)
&= H(Y) - H(Y|X) \\
&= H(Y) - H(Y) \\
&= 0 \\
\end{align}
$$

[^1]: [_Introduction to Information Theory Part 1_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=T6FUNttz2Ss)

[^2]: [_Introduction to Information Theory Part 2_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=twzLpppO6ug)

[^3]: Information Theory, Inference, and Learning Algorithms, Ch. 8.1, p. 139
