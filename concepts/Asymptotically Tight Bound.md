---
aliases: [Asymptotically Tight Bounds, Average-Case, Average-Case Complexity]
tags: [optimization]
date created: Thursday, March 14th 2024, 2:21:12 pm
date modified: Tuesday, August 18th 2026, 9:06:23 pm
---

# Asymptotically Tight Bound

## Definition

The [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta$-notation is the [Function](Function.md) $\Theta(\cdot)$ that takes a [Function](Function.md) $g(n)$ to produce the [Set](Set.md) of [Functions](Function.md) $\Theta(g(n))$ containing [Functions](Function.md) $f(n)$ such that $c_{1} g(n) \leq f(n) \leq c_{2} g(n)$ for sufficiently large $n$ [^1]

$$
\forall n \geq n_{0}, \Theta(g(n)) = \{ 0 \leq c_{1} g(n) \leq f(n) \leq c_{2} g(n)\}
$$

## Intuition

The [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) combines the intuition of the [Asymptotic Lower Bound](Asymptotic%20Lower%20Bound.md) and the [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) by stating that the running time $r(n)$ is close to the [Function](Function.md) $g(n)$ to within constants $c_{1}, c_{2}$ [^1]

In fact, for any two [Functions](Function.md) $f(n), g(n)$, $f(n) = \Theta(g(n))$ if and only if $f(n) = O(g(n)), \Omega(g(n))$

$$
f(n) = \Theta(g(n)) \iff f(n) = O(g(n)), f(n) = \Omega(g(n))
$$

## Properties

### Transitivity Property

The [Argument](Function.md) of an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) that is an [Argument](Function.md) of another [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) can be simplified to just an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) with the innermost [Argument](Function.md) as shown [^2]

$$
f(n) = \Theta(g(n)), g(n) = \Theta(h(n)) \implies f(n) = \Theta(h(n))
$$

### Reflexivity Property

A given [Function](Function.md) $f(n)$ is equal to its [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta(f(n))$ [^2]

$$
f(n) = \Theta(f(n))
$$

### Symmetry Property

Applying the [Reflexivity Property](#Reflexivity%20Property) and [Transitivity Property](#Transitivity%20Property) results to the assertion that a [Function](Function.md) $f(n)$ is equal to an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta((n))$ if and only if $g(n) = \Theta(f(n))$ [^2]

$$
f(n) = \Theta(g(n)) \iff g(n) = \Theta(f(n))
$$

## References

[^1]: Introduction to Algorithms, pp. 51, 55-56
[^2]: Introduction to Algorithms, pp. 61-62
