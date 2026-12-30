---
aliases: []
tags: [computational-thinking]
status: refined
---

# Abstraction


## Definition

An [Abstraction](Abstraction.md) is a view or representation of an entity that includes only its most significant attributes, so that instances sharing common attributes can be grouped without those common attributes being considered [^1]

In programming, [Abstraction](Abstraction.md) is a weapon against the complexity of programming: it simplifies the programming process by letting programmers focus on essential attributes while ignoring subordinate ones [^1]

### Process Abstraction

Every [Subprogram](Subprogram.md) is a process abstraction: a call specifies a process without providing the details of how it performs its task, so the details of the computation are replaced in the [Program](Program.md) by a call statement [^2] [^3]

> [!Example]
> To use a sorting [Subprogram](Subprogram.md) such as `sortInt(list, listLen)`, the user needs to see only its name and protocol; the particular sorting [Algorithm](Algorithm.md) it implements is not an essential attribute [^3]

### Data Abstraction

A data abstraction is an [Abstract Data Type](Abstract%20Data%20Type.md): an enclosure that includes only the data representation of one specific [Data Type](Data%20Type.md) and the [Subprograms](Subprogram.md) that provide the operations for that type, with unnecessary details hidden from units that use it [^4]. Because its operations are themselves process abstractions, data abstraction necessarily followed process abstraction [^3]

[^1]: Concepts of Programming Languages, 11th ed., Ch. 11.1, p. 472
[^2]: Concepts of Programming Languages, 11th ed., Ch. 9.1, p. 390
[^3]: Concepts of Programming Languages, 11th ed., Ch. 11.1, p. 473
[^4]: Concepts of Programming Languages, 11th ed., Ch. 11.2, p. 473
