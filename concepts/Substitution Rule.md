---
aliases: []
tags: [mathematics, calculus]
status: refined
date created: Friday, August 21st 2026, 3:40:46 pm
date modified: Sunday, August 23rd 2026, 12:03:50 pm
---

# Substitution Rule


## Definition

The [Substitution Rule](Substitution%20Rule.md), also called change of variables, is a technique for finding antiderivatives when the integrand is the result of a [Chain Rule](Chain%20Rule.md) [Derivative](Derivative.md): part of the integrand is replaced by a new variable $u$ and part by $du$ [^1] [^2]

Let $u = g(x)$, where $g'$ is continuous over an interval, let $f$ be continuous over the corresponding [Range](Range.md) of $g$, and let $F$ be an antiderivative of $f$. Then [^2]

$$
\int f[g(x)]\,g'(x)\,dx = \int f(u)\,du = F(u) + C = F(g(x)) + C
$$

### Definite Integrals

For a [Definite Integral](Definite%20Integral.md), the limits of integration are changed along with the variable [^3]

$$
\int_a^b f[g(x)]\,g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du
$$

### Procedure

1. Select an expression $g(x)$ in the integrand to set equal to $u$, such that $g'(x)$ is also part of the integrand
2. Substitute $u = g(x)$ and $du = g'(x)\,dx$ into the [Integral](Integral.md)
3. Evaluate the [Integral](Integral.md) with respect to $u$; if it cannot be evaluated, choose a different $u$
4. Write the result in terms of $x$ [^4]

## References

[^1]: Calculus Volume 1, Ch. 5.5, p. 506
[^2]: Calculus Volume 1, Ch. 5.5, p. 507
[^3]: Calculus Volume 1, Ch. 5.5, p. 511
[^4]: Calculus Volume 1, Ch. 5.5, p. 508
