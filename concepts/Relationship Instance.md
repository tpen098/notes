---
aliases: [Relationship Instances]
tags: [database]
date created: Monday, August 31st 2026, 9:50:44 pm
date modified: Wednesday, September 2nd 2026, 1:42:33 pm
---

# Relationship Instance

## Definition

A [Relationship Instance](Relationship%20Instance.md) in an [Entity-Relationship Model](Entity-Relationship%20Data%20Model.md) [Schema](Schema.md) represents an association between named [Entities](Entity.md) in a system being modeled [^1]

## Representation

Visually, a [Relationship Instance](Relationship%20Instance.md) can be represented using a diamond, linking [Entity Sets](Entity%20Set.md). [^1] See the following image for an example:

![Relationship Instance](Relationship%20Instance.png)

Alternatively, the [Relationship Instance](Relationship%20Instance.md) can be represented using the following wherein the expected count is already illustrated.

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

[^1]: Database System Concepts, pp. 245 - 247
