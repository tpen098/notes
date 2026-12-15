---
aliases: [Asymptotically Tight Bounds, Average-Case, Average-Case Complexity]
tags: [computational-thinking]
status: refined
date created: Thursday, March 14th 2024, 2:21:12 pm
date modified: Tuesday, August 18th 2026, 9:06:23 pm
---

# Asymptotically Tight Bound

## Definition

The [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta$-notation is the [Function](Function.md) $\Theta(\cdot)$ that takes a [Function](Function.md) $g(n)$ to produce the [Set](Set.md) of [Functions](Function.md) $\Theta(g(n))$ containing [Functions](Function.md) $f(n)$ such that $c_{1} g(n) \leq f(n) \leq c_{2} g(n)$ for sufficiently large $n$ [^1]

$$
\Theta(g(n)) = \{ f(n) : \exists c_{1}, c_{2} > 0, n_{0} > 0 \text{ such that } 0 \leq c_{1} g(n) \leq f(n) \leq c_{2} g(n), \forall n \geq n_{0} \}
$$

## Intuition

The [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) combines the intuition of the [Asymptotic Lower Bound](Asymptotic%20Lower%20Bound.md) and the [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) by stating that the running time $r(n)$ is close to the [Function](Function.md) $g(n)$ to within constants $c_{1}, c_{2}$ [^1]

In fact, for any two [Functions](Function.md) $f(n), g(n)$, $f(n) = \Theta(g(n))$ if and only if $f(n) = O(g(n)), \Omega(g(n))$ (Theorem 3.1) [^1]

$$
f(n) = \Theta(g(n)) \iff f(n) = O(g(n)), f(n) = \Omega(g(n))
$$

> [!warning] Not the Same as Average Case
> $\Theta$ is a tight bound on a [Function](Function.md); it does not mean "average case". Each case can have its own tight bound, e.g. insertion sort runs in $\Theta(n)$ time in the best case and $\Theta(n^{2})$ in the worst case. [^3]

## Properties

### Transitivity Property

The [Argument](Function.md) of an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) that is an [Argument](Function.md) of another [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) can be simplified to just an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) with the innermost [Argument](Function.md) as shown [^2]

$$
f(n) = \Theta(g(n)), g(n) = \Theta(h(n)) \implies f(n) = \Theta(h(n))
$$

### Reflexivity Property

A given [Function](Function.md) $f(n)$ is equal to its [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta(f(n))$ [^2]

$$
f(n) = \Theta(f(n))
$$

### Symmetry Property

A [Function](Function.md) $f(n)$ is equal to an [Asymptotically Tight Bound](Asymptotically%20Tight%20Bound.md) $\Theta(g(n))$ if and only if $g(n) = \Theta(f(n))$. This follows from the definition, not from the [Reflexivity Property](#Reflexivity%20Property) and [Transitivity Property](#Transitivity%20Property): $c_{1} g(n) \leq f(n) \leq c_{2} g(n)$ gives $\frac{1}{c_{2}} f(n) \leq g(n) \leq \frac{1}{c_{1}} f(n)$ [^2]

$$
f(n) = \Theta(g(n)) \iff g(n) = \Theta(f(n))
$$

## References

[^1]: Introduction to Algorithms, Ch. 3.1-3.2, pp. 51, 56

[^2]: Introduction to Algorithms, Ch. 3.2, pp. 61-62

[^3]: Introduction to Algorithms, Ch. 3.2, pp. 56-57
