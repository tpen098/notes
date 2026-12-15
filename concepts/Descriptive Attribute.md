---
aliases: [Descriptive Attributes]
tags: [database]
date created: Monday, August 31st 2026, 10:28:31 pm
date modified: Wednesday, September 2nd 2026, 1:42:09 pm
---

# Descriptive Attribute

## Definition

A [Descriptive Attribute](Descriptive%20Attribute.md) is an [Attribute](Attribute.md) of a [Relationship](Relationship.md). [^1]

## Representation

Visually, a [Descriptive Attribute](Descriptive%20Attribute.md) can be represented as its own square, but connected to the [Relationship Instance](Relationship%20Instance.md) via a dotted line. [^2]

![Descriptive Attribute](Descriptive%20Attribute.png)

Using a standard [Entity-Relationship Model](Entity-Relationship%20Data%20Model.md) diagram, it's represented as another [Entity](Entity.md) as shown below

```mermaid
erDiagram
    STUDENT ||--o{ TAKES : records
    SECTION ||--o{ TAKES : includes
    
    STUDENT {
        string student_id PK
        string name
        int tot_cred
    }
    
    SECTION {
        string section_id PK
        string course_id
        string semester
        int year
    }
    
    TAKES {
        string student_id FK
        string section_id FK
        string grade
    }

```

## References

[^1]: Database System Concepts, p. 246
[^2]: Database System Concepts, p. 248
