---
aliases:
  - Asymptotic Lower Bounds
  - Best-Case
  - Best-Case Complexity
tags:
  - computational-thinking
date created: Thursday, March 14th 2024, 1:41:14 pm
date modified: Sunday, August 16th 2026, 3:55:08 pm
---

# Asymptotic Lower Bound

## Definition

The [[Asymptotic Lower Bound]] $\Omega$-notation is the [[Function]] $\Omega(\cdot)$ that takes a [[Function]] $g(n)$ to produce the [[Set]] of [[Function|Functions]] $\Omega(g(n))$ containing [[Function|Functions]] $f(n)$ such that $c g(n) \leq f(n)$ for sufficiently large $n$ [^1]

$$
\Omega(g(n)) = \{ f(n) : \exists c > 0, n_{0} > 0 \text{ such that } 0 \leq c g(n) \leq f(n), \forall n \geq n_{0} \}
$$

## Intuition

Consider a [[Function]] that describes a running time for an [[Algorithm]] $r(n)$. The lower bound of the running time $r(n)$ as $n$ increases is $c n^2$ because there exists a constant $c$ such that $r(n) \geq c n^2$. To formally describe this, the following expression is used

$$
r(n) \in \Omega(n^2)
$$

However, the notation often uses [[Set Equality]] [^1]

$$
r(n) = \Omega(n^2)
$$

> [!info]
> By definition, the [[Asymptotic Lower Bound]] also covers for excessively smaller $g(n)$. For example, if a running time $r(n) \in \Omega(n^{3})$ then it is also $r(n) \in \Omega(n^{2}), \Omega(n^{1}), \dots$

> [!warning] Not the Same as Best Case
> $\Omega$ bounds a [[Function]] from below; it does not mean "best case". Any case can be bounded from below, e.g. the worst-case running time of insertion sort is $\Omega(n^{2})$ while its best-case running time is $O(n)$. [^3]

For a formal example, consider a running time $r(n) = 4 n^{2} + 100 n + 400$ with $g(n) = n^{2}$

$$
\begin{align}
r(n) & \geq c n^{2} \\
4 n^{2} + 100 n + 400 &\geq c n^2 \\
4 + \frac{100}{n} + \frac{400}{n^{2}} &\geq c
\end{align}
$$

Since $4 + \frac{100}{n} + \frac{400}{n^{2}} \geq 4$ for every $n \geq 1$, the constants $c = 4$ and $n_{0} = 1$ satisfy the definition, so $r(n) \in \Omega(g(n))$ [^1]

## Properties

### Transitivity Property

The [[Function|Argument]] of an [[Asymptotic Lower Bound]] that is an [[Function|Argument]] of another [[Asymptotic Lower Bound]] can be simplified to just an [[Asymptotic Lower Bound]] with the innermost [[Function|Argument]] as shown [^2]

$$
f(n) = \Omega(g(n)), g(n) = \Omega(h(n)) \implies f(n) = \Omega(h(n))
$$

### Reflexivity Property

A given [[Function]] $f(n)$ is equal to its [[Asymptotic Lower Bound]] $\Omega(f(n))$ [^2]

$$
f(n) = \Omega(f(n))
$$

### Transpose Symmetry Property

A [[Function]] $f(n)$ is in the [[Asymptotic Lower Bound]] $\Omega(g(n))$ if and only if $g(n)$ is in the [[Asymptotic Upper Bound]] $O(f(n))$. Note that $\Omega$ itself is **not** symmetric. [^2]

$$
f(n) = \Omega(g(n)) \iff g(n) = O(f(n))
$$

## References

[^1]: Introduction to Algorithms, Ch. 3.1-3.2, pp. 51, 55-56

[^2]: Introduction to Algorithms, Ch. 3.2, pp. 61-62

[^3]: Introduction to Algorithms, Ch. 3.1-3.2, pp. 52, 56-57
