---
aliases: [Discriminator Attributes]
tags: [database]
date created: Thursday, September 3rd 2026, 8:55:17 pm
date modified: Thursday, September 3rd 2026, 8:56:49 pm
---

# Discriminator Attribute

## Definition

[[Discriminator Attribute|Discriminator Attributes]] are the extra [[Attribute|Attributes]] of a [[Weak Entity Set]] that, together with the [[Primary Key]] of its [[Identifying Entity Set|Identifying Set]], uniquely identify a weak [[Entity]]. E.g. for *section* (identified by *course*), the discriminator is {sec_id, year, semester} and the [[Primary Key]] is {course_id, sec_id, year, semester}. In E-R diagrams the discriminator is underlined with a dashed line. [^1]

## References
[^1]: Database System Concepts, Ch. 6.5.3, pp. 259-260
