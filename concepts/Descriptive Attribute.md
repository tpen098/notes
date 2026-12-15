---
aliases: [Descriptive Attributes]
tags: [database]
status: refined
date created: Monday, August 31st 2026, 10:28:31 pm
date modified: Wednesday, September 2nd 2026, 1:42:09 pm
---

# Descriptive Attribute

## Definition

A [Descriptive Attribute](Descriptive%20Attribute.md) is an [Attribute](Attribute.md) of a [Relationship Set](Relationship%20Set.md), e.g. *grade* on the *takes* relationship between *student* and *section*. [^1]

## Representation

Visually, a [Descriptive Attribute](Descriptive%20Attribute.md) is represented by an undivided rectangle, linked with a dashed line to the diamond of its [Relationship Set](Relationship%20Set.md). [^2]

![Descriptive Attribute](../attachments/Descriptive%20Attribute.png)

Crow's-foot notation (Mermaid's `erDiagram`) has no diamonds, so a relationship with descriptive attributes is drawn as an associative [Entity](Entity.md) holding them, as shown below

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

[^1]: Database System Concepts, Ch. 6.2.2, p. 248
[^2]: Database System Concepts, Ch. 6.2.2, p. 248
