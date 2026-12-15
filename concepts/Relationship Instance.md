---
aliases: [Relationship Instances]
tags: [database]
status: refined
date created: Monday, August 31st 2026, 9:50:44 pm
date modified: Wednesday, September 2nd 2026, 1:42:33 pm
---

# Relationship Instance

## Definition

A [Relationship Instance](Relationship%20Instance.md) in an [Entity-Relationship Model](Entity-Relationship%20Data%20Model.md) [Schema](Schema.md) represents an association between named [Entities](Entity.md) in a system being modeled [^1]

## Representation

Visually, the [Relationship Set](Relationship%20Set.md) that [Relationship Instances](Relationship%20Instance.md) belong to is represented in an E-R diagram by a diamond, linked to the participating [Entity Sets](Entity%20Set.md). [^1] See the following image (Figure 6.3, relationship set *advisor*) for an example:

![Relationship Instance](../attachments/Relationship%20Instance.png)

Alternatively, in crow's-foot notation (Mermaid's `erDiagram`), the [Relationship Set](Relationship%20Set.md) is drawn as a labelled line whose ends show the [Mapping Cardinality](Mapping%20Cardinality.md). The diagram below additionally assumes each student has exactly one advisor and an instructor advises zero or more students; Figure 6.3 itself states no cardinality.

```mermaid
erDiagram
    INSTRUCTOR ||--o{ STUDENT : adviser
    
    INSTRUCTOR {
        string name
        float salary
    }
    
    STUDENT {
        string name
        int tot_cred
    }

```

## References

[^1]: Database System Concepts, Ch. 6.2.2, pp. 246-247
