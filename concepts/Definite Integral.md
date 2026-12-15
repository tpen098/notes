---
aliases: []
tags:
  - calculus
status: refined
date created: Tuesday, August 18th 2026, 10:07:57 pm
date modified: Thursday, August 20th 2026, 6:39:48 pm
---

# Definite Integral

## Definition

If $f(x)$ is a [Function](Function.md) defined on an interval $[a, b]$, the [Definite Integral](Definite%20Integral.md) of $f$ from $a$ to $b$ is the [Limit](Limit.md) of its Riemann sums

$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} \sum_{i=1}^{n} f(x_i^*)\,\Delta x
$$

provided the [Limit](Limit.md) exists, in which case $f$ is said to be integrable on $[a, b]$ [^1]. The numbers $a$ and $b$ are the lower and upper limits of integration, $f(x)$ is the integrand, and $x$ is the variable of integration [^1]

Unlike the indefinite [Integral](Integral.md), which is a family of [Functions](Function.md), a [Definite Integral](Definite%20Integral.md) is a number [^1]

### Properties

- If $f$ is continuous on $[a, b]$, then $f$ is integrable on $[a, b]$ [^2]
- The [Definite Integral](Definite%20Integral.md) equals the net signed area: the area between the curve and the $x$-axis above the axis, less the area below it [^3]

### Evaluation

If $f$ is continuous over $[a, b]$ and $F$ is any antiderivative of $f$, the Fundamental Theorem of Calculus, Part 2, states [^4]

$$
\int_a^b f(x)\,dx = F(b) - F(a)
$$

## References

[^1]: Calculus Volume 1, Ch. 5.2, p. 456
[^2]: Calculus Volume 1, Ch. 5.2, p. 457
[^3]: Calculus Volume 1, Ch. 5.2, p. 460
[^4]: Calculus Volume 1, Ch. 5.3, p. 478
