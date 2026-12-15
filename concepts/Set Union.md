---
aliases:
  - Set Unions
  - Union
  - Unions
tags:
  - mathematics/sets
status: refined
date created: Tuesday, March 12th 2024, 5:05:06 am
date modified: Tuesday, March 12th 2024, 6:23:29 pm
---

## Definition

The [Set Union](Set%20Union.md) between two [Sets](Set.md) $A, B$ is defined as the [Set](Set.md) wherein the [Elements](Set%20Membership.md) are [included](Set%20Membership.md) in either [Sets](Set.md) [^1]

$$
A \cup B = \{ x: x \in A \text{ or } x \in B\}
$$

## Operation Laws

### Empty Set Law

Given a [Set](Set.md) $\mathcal{S}$ and an [Empty Set](Null%20Set.md) $\emptyset$, the [Set Union](Set%20Union.md) of the two [Sets](Set.md) is the given [Set](Set.md) $\mathcal{S}$[^1]

$$
\mathcal{S} \cup \emptyset = \mathcal{S}
$$

### Idempotency Law

Given a [Set](Set.md) $\mathcal{S}$, the [Set Union](Set%20Union.md) of the [Set](Set.md) with itself is also itself $\mathcal{S}$ [^1]

$$
\mathcal{S} \cup \mathcal{S} = \mathcal{S}
$$

### Commutative Law

Given two [Sets](Set.md) $A, B$, their order in a [Set Union](Set%20Union.md) does not matter [^1]

$$
A \cup B = B \cup A
$$

### Associative Law

Given three [Sets](Set.md) $A, B, C$, the order of their [Set Union](Set%20Union.md) does not matter [^1]

$$
A \cup (B \cup C) = (A \cup B) \cup C
$$

### Distributive Law

Given three [Sets](Set.md) $A, B, C$, the [Set Union](Set%20Union.md) operation can be distributed to a [Set Intersection](Set%20Intersection.md) [^1]

$$
A \cup (B \cap C) = (A \cup B) \cap (A \cup C)
$$

### Absorption Law

Given two [Sets](Set.md) $A, B$, the [Set Union](Set%20Union.md) of $A$ with the [Set Intersection](Set%20Intersection.md) $A \cap B$ results to $A$ [^1]

$$
A \cup (A \cap B) = A
$$

### De Morgan's Law

Given three [Sets](Set.md) $A, B, C$, the [Set Difference](Set%20Difference.md) of $A$ with the [Set Union](Set%20Union.md) $B \cup C$ can be distributed to $B, C$ individually by inverting the [Set Union](Set%20Union.md) to [Set Intersection](Set%20Intersection.md) [^1]

$$
A - (B \cup C) = (A - B) \cap (A - C)
$$

Using the [Set Complement](Set%20Complement.md) definition, the [De Morgan's Law](#De%20Morgan%27s%20Law) can be redefined as the distribution of the [Set Complement](Set%20Complement.md) to the individual [Sets](Set.md) of a [Set Union](Set%20Union.md) by converting it into a [Set Intersection](Set%20Intersection.md) [^1]

$$
\overline{B \cup C} = \bar{B} \cap \bar{C}
$$

## References

[^1]: Introduction to Algorithms, pp. 1154-1156
