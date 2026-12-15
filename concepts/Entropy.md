---
aliases: [Shannon Entropy, Uncertainty, Entropies, Uncertainties, Shannon Information Content, Shannon Information Contents, Measure of Uncertainty]
tags: [statistics-probability, information-theory]
status: refined
date created: Monday, September 19th 2022, 7:00:54 pm
date modified: Thursday, August 20th 2026, 10:15:58 pm
---

# Entropy

## Definition

The [Shannon Information Content](Entropy.md) or [Measure of Uncertainty](Entropy.md) from an outcome $x$ of a [Random Variable](Random%20Variable.md) $X$ is defined as the following

$$
h(x) = -\log(P(x))
$$

The [Entropy](Entropy.md) of a discrete [Random Variable](Random%20Variable.md) $X$ is defined as the [Expected Value](Expected%20Value.md) of the information content over all outcomes $x \in X$ as shown in the following

$$
H(X) = -\sum_{x \in X} P(x) \log{P(x)}
$$

## Self Mutual Information

The [Mutual Information](Mutual%20Information.md) of a [Random Variable](Random%20Variable.md) $X$ with itself is its [Entropy](Entropy.md)

$$I(X, X) = H(X)$$

## Bounds in Variable Change

Given a mapping of a discrete [Random Variable](Random%20Variable.md) $X$ to another [Random Variable](Random%20Variable.md) $Y = g(X)$, the [Entropy](Entropy.md) of $X$ is bound to be greater or equal to the [Entropy](Entropy.md) of $Y$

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

## References

1. [_Introduction to Information Theory Part 1_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=T6FUNttz2Ss)
2. Information Theory, Inference, and Learning Algorithms, Ch. 2.4, p. 32
