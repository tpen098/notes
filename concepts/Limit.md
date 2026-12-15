---
aliases: [Limits]
tags: [mathematics, calculus]
date created: Friday, March 15th 2024, 1:20:35 pm
date modified: Friday, August 21st 2026, 10:06:06 am
---

# Limit

## Definition

The [[Limit]] of a [[Function]] $f(x)$ as the [[Function|Argument]] $x$ approaches $a$ is $L$ if the [[Function|Values]] $f(x)$ can be made arbitrarily close to $L$ by taking $x$ sufficiently close to, but not equal to, $a$ [^1]

$$
\lim_{ x \to a } f(x) = L
$$

## Double Definition

The [Limit](Limit.md) of a [Function](Function.md) $f(x)$ is $L$ as $x$ approaches $a$ if and only if the same is true for the [Left-Hand Limit](Left-Hand%20Limit.md) and the [Right-Hand Limit](Right-Hand%20Limit.md) [^1]

$$
\lim_{ x \to a } f(x) = L \iff 
\lim_{ x \to a^{-} } f(x) = L
\text{ and }
\lim_{ x \to a^{+} } f(x) = L
$$

## Limit Laws

The following laws assume that the [[Limit|Limits]] $\lim_{ x \to a } f(x)$ and $\lim_{ x \to a } g(x)$ exist [^2]

### Limit of a Sum

The [Limit](Limit.md) of a sum of [Functions](Function.md) is the sum of the [Limits](Limit.md) of the [Functions](Function.md) [^2]

$$
\lim_{ x \to a } f(x) + g(x) 
= \lim_{ x \to a } f(x)
+ \lim_{ x \to a } g(x)
$$

### Limit of a Difference

The [Limit](Limit.md) of a difference of [Functions](Function.md) is the difference of the [Limits](Limit.md) of the [Functions](Function.md) [^2]

$$
\lim_{ x \to a } f(x) - g(x) 
= \lim_{ x \to a } f(x)
- \lim_{ x \to a } g(x)
$$

### Limit of a Constant Multiple

The [Limit](Limit.md) of a [Function](Function.md) multiplied by a constant $c$ is the constant multiplied by the [Limit](Limit.md) of the [Function](Function.md) [^2]

$$
\lim_{ x \to a } c f(x) = c \lim_{ x \to a } f(x)
$$

### Limit of a Product

The [Limit](Limit.md) of a product of [Functions](Function.md) is the product of the [Limits](Limit.md) of the [Functions](Function.md) [^2]

$$
\lim_{ x \to a } f(x) g(x) 
= \lim_{ x \to a } f(x) \lim_{ x \to a } g(x)
$$

### Limit of a Quotient

The [[Limit]] of a quotient of [[Function|Functions]] is the quotient of the [[Limit|Limits]] of the [[Function|Functions]], provided the [[Limit]] of the denominator is not zero [^2]

$$
\lim_{ x \to a } \dfrac{f(x)}{g(x)} 
= \dfrac{\lim_{ x \to a } f(x)}{\lim_{ x \to a } g(x) }
$$

### Limit of a Power

The [[Limit]] of a [[Exponent|Power]] of a [[Function]] is the [[Exponent|Power]] of the [[Limit]] of the [[Function]] [^2]

$$
\lim_{ x \to a } (f(x))^{n} 
= \left( \lim_{ x \to a } f(x) \right)^{n},
n \in \mathbb{Z}^+
$$

### Limit of a Root

The [[Limit]] of a [[Root]] of a [[Function]] is the [[Root]] of the [[Limit]] of the [[Function]] (if $n$ is even, the [[Limit]] of $f$ must be positive) [^2]

$$
\lim_{ x \to a } \sqrt[n]{f(x)} 
= \sqrt[n]{ \lim_{ x \to a } f(x) }, 
n \in \mathbb{Z}^+
$$

## References

[^1]: Precalculus - Mathematics for Calculus, pp. 898, 903
[^2]: Precalculus - Mathematics for Calculus, pp. 906-907
