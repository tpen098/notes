---
aliases: [Discriminator Attributes]
tags: [database]
status: refined
date created: 2026-09-03T20:55:17
date modified: 2026-09-03T20:56:49
---

# Discriminator Attribute

## Definition

[Discriminator Attributes](Discriminator%20Attribute.md) are the extra [Attributes](Attribute.md) of a [Weak Entity Set](Weak%20Entity%20Set.md) that, together with the [Primary Key](Primary%20Key.md) of its [Identifying Set](Identifying%20Entity%20Set.md), uniquely identify a weak [Entity](Entity.md). E.g. for *section* (identified by *course*), the discriminator is {sec_id, year, semester} and the [Primary Key](Primary%20Key.md) is {course_id, sec_id, year, semester}. In E-R diagrams the discriminator is underlined with a dashed line. [^1]

## References

[^1]: Database System Concepts, Ch. 6.5.3, pp. 259-260
