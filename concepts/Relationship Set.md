---
aliases: [Relationship Sets]
tags: [database]
date created: Monday, August 31st 2026, 9:48:32 pm
date modified: Thursday, September 3rd 2026, 8:45:56 pm
---

# Relationship Set

## Definition

A [Relationship Set](Relationship%20Set.md) is a [Set](Set.md) of [Relationships](Relationship.md) for the same type [^1]

## Representation

Formally, the [[Relationship Set]] $R$ is a relation on $n \ge 2$ (possibly nondistinct) [[Entity Set|Entity Sets]] $E_{1}, E_{2}, \dots, E_{n}$ such that it is a subset of the following [[Cartesian Product]] [^1]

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

- The [[Primary Key]] of the [[Relationship Set]] is the [[Set Union]] of the [[Primary Key|Primary Keys]] of the participating [[Entity Set|Entity Sets]]. This union is always a [[Superkey]] of the [[Relationship Set]], and is chosen as the [[Primary Key]] for [[Many-to-many Mapping Cardinality|Many-to-many]] [[Relationship|Relationships]]. [^2]
- [[One-to-many Mapping Cardinality|One-to-many]] and [[Many-to-one Mapping Cardinality|Many-to-one]] [[Relationship|Relationships]] use the [[Primary Key]] of the [[Entity Set]] on the "Many" side. [^2]
- [[One-to-one Mapping Cardinality|One-to-one]] [[Relationship|Relationships]] can use any of the [[Primary Key|Primary Keys]] of the involved [[Entity|Entities]] as [[Primary Key]]. [^2]

## References

[^1]: Database System Concepts, Ch. 6.2.2, pp. 246-247
[^2]: Database System Concepts, Ch. 6.5.2, pp. 257-258
