---
aliases:
  - Memories
  - L-value
  - L-values
tags:
  - computational-thinking
date created: Sunday, August 16th 2026, 3:49:12 pm
date modified: Sunday, August 23rd 2026, 12:06:35 pm
---

# Memory


## Definition

Physical [Memory](Memory.md) is modeled as an array of bytes: to read it, one specifies an address to access the data stored there; to write it, one also specifies the data to be written to that address [^1]

A running [Program](../Program.md) accesses [Memory](Memory.md) constantly: it keeps all of its [Data Structures](../Data%20Structure.md) there, and its instructions are in [Memory](Memory.md) too, so [Memory](Memory.md) is accessed on every instruction fetch [^1]

### Memory Cells

In programming languages it is convenient to think of [Memory](Memory.md) in terms of abstract cells rather than physical cells. The physical cells, or individually addressable units, are usually one byte, while an abstract memory cell has the size required by the [Program Variable](../Program%20Variable.md) associated with it [^2]

### L-value and R-value

The [Memory Address](../Memory%20Address.md) of a [Program Variable](../Program%20Variable.md) is called its l-value, because the address is what is required when the variable's name appears on the left side of an assignment [^3]. The variable's value, the contents of its memory cells, is its r-value; to access the r-value, the l-value must be determined first [^2]

> [!NOTE] Virtualized Memory
> The [Operating System](../Operating%20System.md) virtualizes [Memory](Memory.md): each [Process](../Process.md) accesses its own private [Address Space](../Address%20Space.md), which the OS maps onto the shared physical [Memory](Memory.md) of the machine [^4]

## References

[^1]: Operating Systems - Three Easy Pieces, Ch. 2.2, p. 5
[^2]: Concepts of Programming Languages, Ch. 5.3.4, p. 226
[^3]: Concepts of Programming Languages, Ch. 5.3.2, p. 225
[^4]: Operating Systems - Three Easy Pieces, Ch. 2.2, p. 6
