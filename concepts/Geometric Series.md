---
aliases: []
tags:
  - mathematics/sequences-series
status: refined
date created: Thursday, September 15th 2022, 2:07:32 pm
date modified: Friday, August 21st 2026, 9:41:54 am
---

# Geometric Series

## Definition

The [Geometric Series](Geometric%20Series.md) is simply the sum of terms from a [Geometric Sequence](Geometric%20Sequence.md) with first term $a_1$ and [Common Ratio](Geometric%20Sequence.md) $r \neq 1$ [^1]

$$
	\sum_{k=1}^{n} a_1 r^{k-1} = a_1 \dfrac{1-r^n}{1-r}
$$

## Different Starting Point

If $k$ were to begin at a different value, then the formula alters to the following:

$$
	\sum_{k=m}^{n} a_1 r^{k} = a_1 \dfrac{r^m - r^{n+1}}{1-r}
$$

> [!NOTE]+
> Setting the prior formula with $m=0$ reverts the problem back to the initial form (with $n+1$ terms instead of $n$).

## Common Ratio is One

If the common ratio is set to $r=1$, the formula simplifies to:

$$
	\sum_{k=m}^{n} a_1 r^{k-1} = a_1 (n - m + 1)
$$

## Convergence

An [Infinite Geometric Series](Infinite%20Geometric%20Series.md) will converge to the following formula if the [Absolute Value](Absolute%20Value.md) of the [Common Ratio](Geometric%20Sequence.md) is less than 1 [^1]

$$
	\sum_{k=0}^{\infty} a_1 r^{k} = \dfrac{a_1}{1-r}, |r| < 1
$$

## References

[^1]: Introduction to Algorithms, App. A.1, p. 1142
