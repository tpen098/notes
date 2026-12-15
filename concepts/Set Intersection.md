---
aliases:
  - Intersection
  - Intersections
  - Set Intersections
tags:
  - mathematics/sets
status: refined
date created: Tuesday, March 12th 2024, 4:51:10 am
date modified: Tuesday, March 12th 2024, 6:14:17 pm
---

## Definition

The [Set Intersection](Set%20Intersection.md) between two [Sets](Set.md) $A, B$ is defined as the [Set](Set.md) wherein the [Elements](Set%20Membership.md) are [included](Set%20Membership.md) in both [Sets](Set.md) [^1]

$$
A \cap B = \{ x: x \in A, x \in B\}
$$

## Operation Laws

### Empty Set Law

Given a [Set](Set.md) $\mathcal{S}$ and an [Empty Set](Null%20Set.md) $\emptyset$, the [Set Intersection](Set%20Intersection.md) of the two [Sets](Set.md) is the [Empty Set](Null%20Set.md) [^1]

$$
\mathcal{S} \cap \emptyset = \emptyset
$$

### Idempotency Law

Given a [Set](Set.md) $\mathcal{S}$, the [Set Intersection](Set%20Intersection.md) of the [Set](Set.md) with itself is also itself $\mathcal{S}$ [^1]

$$
\mathcal{S} \cap \mathcal{S} = \mathcal{S}
$$

### Commutative Law

Given two [Sets](Set.md) $A, B$, their order in a [Set Intersection](Set%20Intersection.md) does not matter [^1]

$$
A \cap B = B \cap A
$$

### Associative Law

Given three [Sets](Set.md) $A, B, C$, the order of their [Set Intersection](Set%20Intersection.md) does not matter [^1]

$$
A \cap (B \cap C) = (A \cap B) \cap C
$$

### Distributive Law

Given three [Sets](Set.md) $A, B, C$, the [Set Intersection](Set%20Intersection.md) operation can be distributed to a [Set Union](Set%20Union.md) [^1]

$$
A \cap (B \cup C) = (A \cap B) \cup (A \cap C)
$$

### Absorption Law

Given two [Sets](Set.md) $A, B$, the [Set Intersection](Set%20Intersection.md) of $A$ with the [Set Union](Set%20Union.md) $A \cup B$ results to $A$ [^1]

$$
A \cap (A \cup B) = A
$$

### De Morgan's Law

Given three [Sets](Set.md) $A, B, C$, the [Set Difference](Set%20Difference.md) of $A$ with the [Set Intersection](Set%20Intersection.md) $B \cap C$ can be distributed to $B, C$ individually by inverting the [Set Intersection](Set%20Intersection.md) to [Set Union](Set%20Union.md) [^1]

$$
A - (B \cap C) = (A - B) \cup (A - C)
$$

Using the [Set Complement](Set%20Complement.md) definition, the [De Morgan's Law](#De%20Morgan%27s%20Law) can be redefined as the distribution of the [Set Complement](Set%20Complement.md) to the individual [Sets](Set.md) of a [Set Intersection](Set%20Intersection.md) by converting it into a [Set Union](Set%20Union.md) [^1]

$$
\overline{B \cap C} = \bar{B} \cup \bar{C}
$$

## References

[^1]: Introduction to Algorithms, pp. 1154-1156
