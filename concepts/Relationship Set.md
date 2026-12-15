---
aliases: [Relationship Sets]
tags: [database]
status: refined
date created: Monday, August 31st 2026, 9:48:32 pm
date modified: Thursday, September 3rd 2026, 8:45:56 pm
---

# Relationship Set

## Definition

A [Relationship Set](Relationship%20Set.md) is a [Set](Set.md) of [Relationships](Relationship.md) for the same type [^1]

## Representation

Formally, the [Relationship Set](Relationship%20Set.md) $R$ is a relation on $n \ge 2$ (possibly nondistinct) [Entity Sets](Entity%20Set.md) $E_{1}, E_{2}, \dots, E_{n}$ such that it is a subset of the following [Cartesian Product](Cartesian%20Product.md) [^1]

$$
	\{ 
	(e_{1}, e_{2}, \dots, e_{n}) 
	| e_{1} \in E_{1}, e_{2} \in E_{2}, \dots, e_{n} \in E_{n}
	\}
$$

In this case, $(e_{1}, e_{2}, \dots, e_{n})$ is a [Relationship Instance](Relationship%20Instance.md) [^1]

> [!INFO] Example
> Consider an [Entity Set](Entity%20Set.md) for students $E_{s}$ and instructors $E_{I}$. With the [Relationship Set](Relationship%20Set.md) Advisor $A$, a tuple of a student and instructor $(e_{s}, e_{i})$ is within the [Relationship Set](Relationship%20Set.md) $(e_{s}, e_{i}) \in A$

## Primary Key

- The [Primary Key](Primary%20Key.md) of the [Relationship Set](Relationship%20Set.md) is the [Set Union](Set%20Union.md) of the [Primary Keys](Primary%20Key.md) of the participating [Entity Sets](Entity%20Set.md). This union is always a [Superkey](Superkey.md) of the [Relationship Set](Relationship%20Set.md), and is chosen as the [Primary Key](Primary%20Key.md) for [Many-to-many](Many-to-many%20Mapping%20Cardinality.md) [Relationships](Relationship.md). [^2]
- [One-to-many](One-to-many%20Mapping%20Cardinality.md) and [Many-to-one](Many-to-one%20Mapping%20Cardinality.md) [Relationships](Relationship.md) use the [Primary Key](Primary%20Key.md) of the [Entity Set](Entity%20Set.md) on the "Many" side. [^2]
- [One-to-one](One-to-one%20Mapping%20Cardinality.md) [Relationships](Relationship.md) can use any of the [Primary Keys](Primary%20Key.md) of the involved [Entities](Entity.md) as [Primary Key](Primary%20Key.md). [^2]

## References

[^1]: Database System Concepts, Ch. 6.2.2, pp. 246-247
[^2]: Database System Concepts, Ch. 6.5.2, pp. 257-258
