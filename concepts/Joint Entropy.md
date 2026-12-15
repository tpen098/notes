---
aliases: [Joint Entropies]
tags: [statistics-probability, information-theory]
status: refined
date created: Monday, September 19th 2022, 7:14:10 pm
date modified: Sunday, August 23rd 2026, 11:53:32 am
---

# Joint Entropy

## Definition

For [Random Variables](Random%20Variable.md) $X_1, X_2, \ldots, X_n$, with [Joint Probability Mass Function](Joint%20Probability%20Mass%20Function.md) $P(X_1 \cap X_2 \cap \ldots \cap X_n) = P(X_1, X_2, \ldots, X_n)$, the _Joint [Entropy](Entropy.md)_ is defined by the following

$$
H(X_1, \ldots, X_n) =
- \sum_{
  (x_1, \ldots, x_n) \in
  (\bar{X_1} \times \ldots \times \bar{X_n})
}
P(x_1, \ldots, x_n)
\log P(x_1, \ldots, x_n)
$$

> [!tip]
> [Joint Entropy](Joint%20Entropy.md) is determining the [Entropy](Entropy.md) of the entire system by determining the value of all the [Random Variables](Random%20Variable.md) simultaneously

## General Bounds

The [Joint Entropy](Joint%20Entropy.md) is at most the sum of the [Entropy](Entropy.md) values of the individual [Random Variables](Random%20Variable.md) $X_i$, with equality if and only if their [Probabilities](Probability.md) are [Statistically Independent](Statistical%20Independence.md)

$$
H(X_{1}, \dots, X_{N}) \leq \sum_{i=1}^{N} H(X_{i})
$$

## Definition Using Conditional Entropy

The [Joint Entropy](Joint%20Entropy.md) of two [Random Variables](Random%20Variable.md) $X, Y$ can be defined as the sum of the first [Random Variable](Random%20Variable.md)'s [Entropy](Entropy.md) and the [Conditional Entropy](Conditional%20Entropy.md) of the second [Random Variable](Random%20Variable.md) given the first

$$
\begin{align}
H(X, Y)
&= H(X) + H(Y|X) \\
&= H(Y) + H(X|Y)
\end{align}
$$

## References

1. [_Introduction to Information Theory Part 1_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=T6FUNttz2Ss)
2. Information Theory, Inference, and Learning Algorithms, Ch. 2.5, p. 33
