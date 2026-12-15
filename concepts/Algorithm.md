---
aliases: [Algorithms]
tags: [computational-thinking]
status: refined
date created: Tuesday, March 12th 2024, 3:53:56 am
date modified: Sunday, August 23rd 2026, 12:48:00 pm
---

# Algorithm

> [!quote] Donald Knuth, Computer Scientist
> It has often been said that a person does not really understand something until after teaching it to someone else. Actually, a person does not really understand something until after teaching it to a computer, i.e., expressing it as an algorithm. An attempt to formalize things as algorithms leads to a much deeper understanding than if we simply try to comprehend things in the traditional way.

## Definition

An [Algorithm](Algorithm.md) is a sequence of unambiguous instructions for solving a problem (as specified in the [Problem Domain](Problem%20Domain.md)), i.e., for obtaining a required [Output](Codomain.md) for any legitimate [Input](Domain.md) in a finite amount of time [^1]

```mermaid
flowchart TD
    problem -- algorithm --> computer
    input --> computer --> output
```

## Properties

An [Algorithm](Algorithm.md) has five important properties to consider [^2]

- **Input:** An [Algorithm](Algorithm.md) takes [Inputs](Domain.md)
- **Output:** An [Algorithm](Algorithm.md) produces [Outputs](Codomain.md)
- **Finiteness:** An [Algorithm](Algorithm.md) must terminate after a finite number of steps.
- **Definiteness:** An [Algorithm](Algorithm.md)'s steps are precisely defined
- **Effectiveness:** All operations performed must be sufficiently basic that they can be done exactly and in finite time by a person, at least in principle.

## References

[^1]: Introduction to the Design and Analysis of Algorithms, Ch. 1.1, p. 3

[^2]: Data Structures, Session 1.3, p. 5
