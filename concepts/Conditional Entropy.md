---
aliases: [Conditional Entropies]
tags: [statistics-probability, information-theory]
status: refined
date created: Monday, September 19th 2022, 7:22:00 pm
date modified: Sunday, August 16th 2026, 10:59:28 pm
---

# Conditional Entropy

## Definition

Given that a [Random Variable](Random%20Variable.md) $X$ takes a specific value $X=x$, then the [Entropy](Entropy.md) of a [Random Variable](Random%20Variable.md) $Y$ that's assumed to be dependent on $X$ is defined as the following

$$
H(Y|X = x)
	= - \sum_{y \in Y} P(Y = y| X = x) \log{P(Y = y| X = x)}
$$

The [Average](Mean.md) for all possible values $x \in X$, the [Conditional Entropy](Conditional%20Entropy.md) of $Y$ given $X$ is defined as the following

$$
H(Y|X)
	= \sum_{x \in X} P(x) H(Y|X = x)
	= - \sum_{x \in X} \sum_{y \in Y} P(x, y) \log{P(y|x)}
$$

## General Bounds

The [Conditional Entropy](Conditional%20Entropy.md) is maximized when the [Random Variables](Random%20Variable.md) $X, Y$ have [Statistical Independence](Statistical%20Independence.md) which leads to a value $H(X)$.

$$
0 \leq H(X|Y) \leq H(X)
$$

## References

1. [_Introduction to Information Theory Part 1_ by Charleston Dale Ambatali](https://www.youtube.com/watch?v=T6FUNttz2Ss)
2. Information Theory, Inference, and Learning Algorithms, Ch. 8.1, p. 138
