---
aliases: [Shannon Entropy, Uncertainty, Entropies, Uncertainties, Shannon Information Contents, Measure of Uncertainty]
tags: [statistics-probability, information-theory]
status: refined
date created: 2022-09-19T19:00:54
date modified: 2026-08-20T22:15:58
---

# Entropy

## Definition

The [Shannon Information Content](Entropy.md) or [Measure of Uncertainty](Entropy.md) from an outcome $x$ of a [Random Variable](Random%20Variable.md) $X$ is defined as the following [^1]

$$
h(x) = -\log(P(x))
$$

The [Entropy](Entropy.md) of a discrete [Random Variable](Random%20Variable.md) $X$ is defined as the [Expected Value](Expected%20Value.md) of the information content over all outcomes $x \in X$ as shown in the following [^2] [^1]

$$
H(X) = -\sum_{x \in X} P(x) \log{P(x)}
$$

## Self Mutual Information

The [Mutual Information](Mutual%20Information.md) of a [Random Variable](Random%20Variable.md) $X$ with itself is its [Entropy](Entropy.md)

$$I(X, X) = H(X)$$

## Bounds in Variable Change

Given a mapping of a discrete [Random Variable](Random%20Variable.md) $X$ to another [Random Variable](Random%20Variable.md) $Y = g(X)$, the [Entropy](Entropy.md) of $X$ is bound to be greater than or equal to the [Entropy](Entropy.md) of $Y$

$$Y = g(X): H(Y) \leq H(X)$$

## General Bounds

The [Uncertainty](Entropy.md) of a discrete [Random Variable](Random%20Variable.md) $X$ is bound between $0$ (certain) and the log of the cardinality of its set of possible outcomes $\bar{X}$

$$0 \leq H(X) \leq \log{(c(\bar{X}))}$$

### Minimum Uncertainty

$$P(x) = 1, x \in \bar{X}: H(X) = 0$$

### Maximum Uncertainty

$$
P(x) = \dfrac{1}{c(\bar{X})} \forall x \in \bar{X}: H(X) = \log{(c(\bar{X}))}
$$

[^1]: Information Theory, Inference, and Learning Algorithms, Ch. 2.4, p. 32

[^2]: [_Introduction to Information Theory Part 1_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=T6FUNttz2Ss)
