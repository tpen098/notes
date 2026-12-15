---
aliases: [Complex, Complex Numbers, Imaginary, Imaginary Number, Imaginary Numbers, Imaginary Part, Imaginary Parts, Imaginary Unit, Imaginary Units, Real Part, Real Parts, Set of Complex Numbers]
tags: [mathematics/numbers]
status: refined
date created: Friday, March 15th 2024, 10:22:41 am
date modified: Tuesday, August 18th 2026, 9:31:23 pm
---

# Complex Number

## Definition

A [Complex Number](Complex%20Number.md) is an [Expression](Expression.md) containing the [Real Part](Complex%20Number.md) or [Real Number](Real%20Number.md) $a$ plus the [Imaginary Part](Complex%20Number.md) or another [Real Number](Real%20Number.md) $b$ multiplied by the [Imaginary Unit](Complex%20Number.md) $i = \sqrt{ -1 }$ as shown [^1]

$$
c = a + b i
$$

## Operations

### Addition and Subtraction

When adding or subtracting [Complex Numbers](Complex%20Number.md), the resulting [Complex Number](Complex%20Number.md) has the sum or difference of the [Real Parts](Complex%20Number.md) as its [Real Part](Complex%20Number.md) and has the sum or difference of the [Imaginary Parts](Complex%20Number.md) as its [Imaginary Part](Complex%20Number.md) [^1]

$$
\sum_{k=1}^{n} (a_{k} \pm b_{k} i) = \sum_{k=1}^{n} a_{k} \pm i \sum_{k=1}^{n} b_{k}
$$

### Multiplication

Multiplying two [Complex Numbers](Complex%20Number.md) is similar to multiplying [Binomials](Binomial.md) [^1]

$$
(a + bi) \cdot (c + d i) = ac + adi + bci + bd i^{2} 
$$

Given that $i = \sqrt{ -1 } \implies i^{2} = -1$, the [Expression](Expression.md) can be further simplified to the following [^1]

$$
ac + adi + bci - bd \atop
(ac - bd) + (ad + bc)i
$$

### Division

To simplify the quotient $\dfrac{{a + bi}}{c + di}$, the [Expression](Expression.md) can be multiplied with a fraction wherein the numerator and the denominator is the [Complex Conjugate](Complex%20Conjugate.md) of the quotient's denominator so that it is technically multiplied by $1$ [^1]

$$
\dfrac{{a + bi}}{c + di} \cdot 1 = \dfrac{{a + bi}}{c + di} \cdot \dfrac{{c - di}}{c - di}
$$

This results in an [Expression](Expression.md) wherein the numerator is a [Complex Number](Complex%20Number.md) and the denominator is purely [Real](Real%20Number.md) [^1]

$$
\frac{(ac + bd) + (bc - ad)i}{c^2 + d^2}
$$

## References

[^1]: Precalculus - Mathematics for Calculus, pp. 59-61
