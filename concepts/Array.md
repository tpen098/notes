---
aliases:
  - Arrays
  - Array Type
  - Array Types
tags:
  - computational-thinking
status: refined
date created: Thursday, March 14th 2024, 12:58:08 pm
date modified: Wednesday, September 30th 2026, 11:10:46 pm
---

# Array

## Definition

The [Array](Array.md) is a fixed-size, homogeneous (single [Data Type](Data%20Type.md)) [Contiguous Data Structure](Contiguous%20Data%20Structure.md) of [Elements](Set%20Membership.md) with the same type, defined as a [Finite Sequence](Finite%20Sequence.md) of [Records](Record.md) wherein the [Keys](Record.md) are sequential [Indices](Pointer.md), represented using the [Set of Whole Numbers](Whole%20Number.md) $\mathbb{W}$ [^1] [^3]

```mermaid

stateDiagram-v2
direction LR

state Array {	

	0 --> block00
	1 --> block01
	2 --> block02
}

state "Element 0" as block00 {
	state "Value 0" as value00
}

state "Element 1" as block01 {
	state "Value 01" as value01
}

state "Element 2" as block02 {
	state "Value 02" as value02
}
```

If the first [Element](Set%20Membership.md) of an [Array](Array.md) starts at memory address $a$, and each [Element](Set%20Membership.md) takes $b$ bytes, then, with indexing starting at $0$, the $i$-th [Element](Set%20Membership.md) occupies bytes $a + bi$ to $a + bi + b - 1$ [^2]

## Record Access

Given the corresponding [Index](Pointer.md) of a [Record](Record.md), direct access can be done in constant running time in the worst case, i.e. with an [Asymptotic Upper Bound](Asymptotic%20Upper%20Bound.md) of $O(1)$ [^1]

## Associative Definition

Rather than sequential integer [Indices](Pointer.md), values of other [Data Types](Data%20Type.md), called [Keys](Record.md), can be used to access an [Element](Set%20Membership.md). Such an [Associative Array](Associative%20Array.md) is an unordered collection of [Elements](Set%20Membership.md) indexed by an equal number of [Keys](Record.md), which must be stored with the values. Examples of this include hash maps or dictionaries [^4]

## References

[^1]: The Algorithm Design Manual, Ch. 3.1.1, p. 70
[^2]: Introduction to Algorithms, Ch. 10.1.1, p. 252
[^3]: Concepts of Programming Languages, Ch. 6.5, p. 274
[^4]: Concepts of Programming Languages, Ch. 6.6, p. 285
