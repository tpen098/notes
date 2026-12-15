---
aliases: [Foreign Keys, Referencing Relation, Referencing Relations, Referenced Relation, Referenced Relations]
tags: [database]
date created: Wednesday, September 2nd 2026, 2:39:02 pm
date modified: Wednesday, September 2nd 2026, 2:46:49 pm
---

# Foreign Key

## Definition

A [[Set]] of [[Attribute|Attributes]] $A$ of [[Relational Data Model|Relation]] $r_{1}$ is a [[Foreign Key]] referencing [[Relational Data Model|Relation]] $r_{2}$ if, in every database instance, the value of $A$ for each [[Tuple]] in $r_{1}$ is also the value of the [[Primary Key]] $B$ for some [[Tuple]] in $r_{2}$. In this case, $r_{1}$ is called the [[Foreign Key|Referencing Relation]] and $r_{2}$ is the [[Foreign Key|Referenced Relation]]. [^1]

## References
[^1]: Database System Concepts, Ch. 2.3, p. 45
