---
aliases: [Conditionally Independent]
tags: [statistics-probability]
status: refined
date created: Sunday, November 6th 2022, 6:32:45 pm
date modified: Sunday, August 16th 2026, 11:00:04 pm
---

# Conditional Independence

## Definition

Two [Random Variables](Random%20Variable.md) $X, Y$ are [Conditionally Independent](Conditional%20Independence.md) given $Z$, written as $X \perp\!\!\!\perp Y | Z$, if and only if the following holds

$$
p(x, y|z) = p(x|z)p(y|z) \forall z \in \mathcal{Z}
$$

Where $\mathcal{Z}$ is the set of states of [Random Variable](Random%20Variable.md) $Z$.

## Conditional Probability

The [Conditional PDF](Conditional%20Probability%20Density%20Function.md), [Conditional CDF](Conditional%20Cumulative%20Distribution%20Function.md), or [Conditional PMF](Conditional%20Probability%20Mass%20Function.md) of [Random Variables](Random%20Variable.md) $X, Y$, given [Conditional Independence](Conditional%20Independence.md) with [Random Variable](Random%20Variable.md) $Z$, can be redefined as the following

$$
p(x|y, z) = p(x|z)
\atop
p(y|x, z) = p(y|z)
$$

## Statistical Independence

The standard [Statistical Independence](Statistical%20Independence.md) is a special case of [Conditional Independence](Conditional%20Independence.md) wherein nothing is conditioned on (equivalently, $Z$ is a constant with a single state). In general, neither form of independence implies the other.

## References

1. Mathematics for Machine Learning, p. 195
