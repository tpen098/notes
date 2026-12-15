---
aliases: []
tags: [calculus]
status: refined
date created: 2022-10-20T18:36:30
date modified: 2026-08-20T18:34:59
---

# Chain Rule

## Definition

The [Partial Derivative](Partial%20Derivative.md) of the composition of two differentiable [Functions](Function.md) is defined as the following.

$$
\frac{ \partial g(f(x)) }{ \partial x }
= \frac{ \partial g(f(x)) }{ \partial f(x) }
  \frac{ \partial f(x) }{ \partial x }
$$

> [!NOTE] Function with Singular Output
> For a univariate [Function](Function.md), the [Derivative](Derivative.md) simplifies to the following
>
> $$
> \frac{ d g(f(x)) }{ dx }
> = \frac{ d g(f(x)) }{ d f(x) }
>   \frac{ d f(x) }{ dx }
> = g'(f(x)) f'(x)
> $$

## References

1. Mathematics for Machine Learning, ch. 5, pp. 143-145
