---
aliases:
  - Common Logarithm
  - Common Logarithm Function
  - Common Logarithm Functions
  - Common Logarithms
  - Logarithm
  - Logarithms
  - Natural Logarithm
  - Natural Logarithm Function
  - Natural Logarithm Functions
  - Natural Logarithms
tags:
  - mathematics/functions
status: refined
date created: 2024-03-15T12:59:21
date modified: 2024-03-15T13:20:03
---

# Logarithm Function

## Definition

The [Logarithm Function](Logarithm%20Function.md) $\log_{a} x$ (with $a > 0, a \neq 1$) is the [Inverse](Inverse.md) [Function](Function.md) of the [Exponential Function](Exponential%20Function.md) that, given a positive [Variable](Variable.md) [Argument](Function.md) $x$, returns the [Exponent](Exponent.md) $y$ needed for a [Base](Exponent.md) $a$ to equal $x$ [^1]. It has [Domain](Domain.md) $(0, \infty)$ and [Range](Range.md) $(-\infty, \infty)$ [^5]

$$
f(x) = \log_{a} x = y \iff a^{y} = x
$$

## Common Definition

The usual definition of the [Logarithm Function](Logarithm%20Function.md) is the [Common Logarithm Function](Logarithm%20Function.md), which is a [Logarithm Function](Logarithm%20Function.md) with [Base](Exponent.md) $10$ [^2]

$$
f(x) = \log_{10}x = \log x
$$

## Natural Definition

Another common variant of the [Logarithm Function](Logarithm%20Function.md) is the [Natural Logarithm Function](Logarithm%20Function.md), which is a [Logarithm Function](Logarithm%20Function.md) with [Base](Exponent.md) being [Euler Number](Euler%27s%20Number.md) $e$ [^3] [^5]

$$
f(x) = \log_{e} x = \ln x
$$

## Law of Logarithms

### Product Arguments and Logarithm Addition

The [Logarithm](Logarithm%20Function.md) of a product of two positive [Real Numbers](Real%20Number.md) $x, y$ is the sum of [Logarithms](Logarithm%20Function.md) of the given [Real Numbers](Real%20Number.md) [^4] [^6]

$$
\log_{a}(xy) = \log_{a} x + \log_{a} y
$$

### Quotient Arguments and Logarithm Difference

The [Logarithm](Logarithm%20Function.md) of a quotient of two positive [Real Numbers](Real%20Number.md) $x, y$ is the difference of [Logarithms](Logarithm%20Function.md) of the given [Real Numbers](Real%20Number.md) [^4] [^6]

$$
\log_{a} \dfrac{x}{y} = \log_{a} x - \log_{a} y
$$

### Argument Powers and Scaling

The [Exponent](Exponent.md) of an [Argument](Function.md) $c$ can be removed from the [Argument](Function.md) to be a scaling factor of the [Logarithm](Logarithm%20Function.md) [^4] [^6]

$$
\log_{a}(x^{c}) = c \log_{a} x
$$

### Change of Base Formula

Given a [Logarithm](Logarithm%20Function.md) with [Base](Exponent.md) $a$, the [Base](Exponent.md) can be changed to $b$ by dividing it with a [Logarithm](Logarithm%20Function.md) with [Base](Exponent.md) $a$ and [Argument](Function.md) $b$ [^4] [^7]

$$
\log_{a} x
\to \dfrac{\log_{a} x}{\log_{a} b}
= \log_{b} x
$$

An extension of this rule is that if $x = a$, then the formula can be reinterpreted such that inverting the [Base](Exponent.md) and the [Argument](Function.md) can be done by getting the [Reciprocal](Reciprocal.md) first [^4]

$$
\log_{b} a = \dfrac{1}{\log_{a} b}
$$

[^1]: Precalculus: Mathematics for Calculus, 8th ed., p. 334

[^2]: Precalculus: Mathematics for Calculus, 8th ed., p. 348

[^3]: Precalculus: Mathematics for Calculus, 8th ed., p. 349

[^4]: Precalculus: Mathematics for Calculus, 8th ed., pp. 354, 357

[^5]: Calculus Volume 1, Ch. 1.5, p. 85

[^6]: Calculus Volume 1, Ch. 1.5, p. 86

[^7]: Calculus Volume 1, Ch. 1.5, pp. 87-88
