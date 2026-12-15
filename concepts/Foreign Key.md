---
aliases: [Foreign Keys, Referencing Relation, Referencing Relations, Referenced Relation, Referenced Relations]
tags: [database]
status: refined
date created: Wednesday, September 2nd 2026, 2:39:02 pm
date modified: Wednesday, September 2nd 2026, 2:46:49 pm
---

# Foreign Key

## Definition

A [Set](Set.md) of [Attributes](Attribute.md) $A$ of [Relation](Relational%20Data%20Model.md) $r_{1}$ is a [Foreign Key](Foreign%20Key.md) referencing [Relation](Relational%20Data%20Model.md) $r_{2}$ if, in every database instance, the value of $A$ for each [Tuple](Tuple.md) in $r_{1}$ is also the value of the [Primary Key](Primary%20Key.md) $B$ for some [Tuple](Tuple.md) in $r_{2}$. In this case, $r_{1}$ is called the [Referencing Relation](Foreign%20Key.md) and $r_{2}$ is the [Referenced Relation](Foreign%20Key.md). [^1]

## References
[^1]: Database System Concepts, Ch. 2.3, p. 45
