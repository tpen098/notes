---
aliases: []
tags: [mathematics]
date created: Thursday, August 20th 2026, 7:02:45 pm
date modified: Sunday, August 23rd 2026, 12:01:31 pm
---

# Commutative


## Definition

A binary operation $\circ$ on a [Set](../Set.md) $S$ is [Commutative](Commutative.md) if the order of its operands does not change the result

$$
\forall a, b \in S: a \circ b = b \circ a
$$

For example, addition and multiplication of [Complex Numbers](../Complex%20Number.md) are commutative: $\alpha + \beta = \beta + \alpha$ and $\alpha\beta = \beta\alpha$ for all $\alpha, \beta \in \mathbb{C}$ [^1]. Commutativity of addition is one of the defining properties of a [Vector Space](../Vector%20Space.md) [^2], and in logic, $A \text{ AND } B$ is equivalent to $B \text{ AND } A$ [^3]

A [Set](../Set.md) with addition and multiplication operations that are both commutative, together with associativity, identities, additive inverses and distributivity, is known as a commutative ring; the [Integers](../Integer.md), [Rational Numbers](../Rational%20Number.md) and [Real Numbers](../Real%20Number.md) are examples [^4]

> [!NOTE] Non-commutative Operations
> Not every operation is commutative. Products of [Linear Mappings](../Linear%20Mapping.md) need not satisfy $ST = TS$ [^5], and [Matrix Multiplication](Matrix%20Multiplication.md) is not commutative: $AB$ is not necessarily equal to $BA$ even if both products are defined [^6]

## References

[^1]: Linear Algebra Done Right, Ch. 1A, p. 3
[^2]: Linear Algebra Done Right, Ch. 1B, p. 12
[^3]: Mathematics for Computer Science, Ch. 3.4, p. 59
[^4]: Mathematics for Computer Science, Ch. 9.7, p. 367
[^5]: Linear Algebra Done Right, Ch. 3A, p. 56
[^6]: Linear Algebra Done Right, Ch. 3C, p. 73
