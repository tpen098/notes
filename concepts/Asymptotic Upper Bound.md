---
aliases:
  - Asymptotic Upper Bounds
  - Worst-Case
  - Worst-Case Complexity
tags:
  - computational-thinking
status: refined
date created: Thursday, March 14th 2024, 1:20:43 pm
date modified: Sunday, August 16th 2026, 3:55:16 pm
---

# Asymptotic Upper Bound

## Definition

The [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) $O$-notation is the [Function](Function.md) $O(\cdot)$ that takes a [Function](Function.md) $g(n)$ to produce the [Set](Set.md) of [Functions](Function.md) $O(g(n))$ containing [Functions](Function.md) $f(n)$ such that $f(n) \leq c g(n)$ for sufficiently large $n$. [^1]

$$
O(g(n)) = \{ f(n) : \exists c > 0, n_{0} > 0 \text{ such that } 0 \leq f(n) \leq c g(n), \forall n \geq n_{0} \}
$$

## Intuition

Consider a [Function](Function.md) that describes a running time for an [Algorithm](Algorithm.md) $r(n)$. The upper bound of the running time $r(n)$ as $n$ increases is $c n^2$ because there exists a constant $c$ such that $r(n) \leq c n^2$. To formally describe this, the following expression is used

$$
r(n) \in O(n^2)
$$

However, the notation often uses [Set Equality](Set%20Equality.md) [^1]

$$
r(n) = O(n^2)
$$

> [!info]
> By definition, the [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) also covers for excessively larger $g(n)$. For example, if a running time $r(n) \in O(n^{2})$ then it is also $r(n) \in O(n^{3}), O(n^{4}), \dots$

> [!warning] Not the Same as Worst Case
> $O$ bounds a [Function](Function.md) from above; it does not mean "worst case". Any case can be bounded from above, e.g. the best-case running time of insertion sort is $O(n)$ while its worst-case running time is $\Omega(n^{2})$. [^3]

For a formal example, consider a running time $r(n) = 4 n^{2} + 100 n + 400$ with $g(n) = n^{2}$

$$
\begin{align}
r(n) & \leq c n^{2} \\
4 n^{2} + 100 n + 400 &\leq c n^2 \\
4 + \frac{100}{n} + \frac{400}{n^{2}} &\leq c
\end{align}
$$

The left side decreases towards $4$ but is always greater than $4$, so $c = 4$ does not work; any $c > 4$ works for large enough $n$. For example, $c = 504$ with $n_{0} = 1$, or $c = 5$ with $n_{0} = 104$. Given that such constants exist, $r(n) \in O(g(n))$ [^1]

## Assumptions

The definition of the [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) requires that every [Function](Function.md) $f(n)$ and $g(n)$ is asymptotically non-negative, $f(n), g(n)$ must be non-negative whenever $n$ is sufficiently large [^1]

## Properties

### Transitivity Property

The [Argument](Function.md) of an [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) that is an [Argument](Function.md) of another [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) can be simplified to just an [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) with the innermost [Argument](Function.md) as shown [^2]

$$
f(n) = O(g(n)), g(n) = O(h(n)) \implies f(n) = O(h(n))
$$

### Reflexivity Property

A given [Function](Function.md) $f(n)$ is equal to its [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) $O(f(n))$ [^2]

$$
f(n) = O(f(n))
$$

### Transpose Symmetry Property

A [Function](Function.md) $f(n)$ is in the [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) $O(g(n))$ if and only if $g(n)$ is in the [Asymptotic Lower Bound](Asymptotic%20Lower%20Bound.md) $\Omega(f(n))$. Note that $O$ itself is **not** symmetric. [^2]

$$
f(n) = O(g(n)) \iff g(n) = \Omega(f(n))
$$

## References

[^1]: Introduction to Algorithms, Ch. 3.1-3.2, pp. 50, 54-55

[^2]: Introduction to Algorithms, Ch. 3.2, pp. 61-62

[^3]: Introduction to Algorithms, Ch. 3.1-3.2, pp. 52, 56-57
