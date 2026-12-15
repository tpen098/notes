---
aliases: [Local Linear Approximations]
tags: [optimization]
status: refined
date created: 2022-10-24T19:01:26
date modified: 2026-08-21T10:16:30
---

# Local Linear Approximation

## Definition

The [Local Linear Approximation](Local%20Linear%20Approximation.md) of a [Function](Function.md) $f$ is an approximation of the function around the point $x_0$, given by the first-order [Taylor Polynomial](Taylor%20Polynomial.md)

$$
f(x) \approx f(x_{0}) + ((\nabla_{x}f)(x_{0}))(x-x_{0})
$$

> [!note] Accuracy of the Approximation
> The approximation is exact at $x_0$ and typically becomes worse the further away $x$ is from $x_0$.

## References

1. Mathematics for Machine Learning, pp. 165-166
