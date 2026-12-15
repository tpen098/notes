---
aliases: [Explicit Heap-Dynamic Variables]
tags: [language]
status: refined
date created: Thursday, October 1st 2026, 6:12:16 pm
date modified: Thursday, October 1st 2026, 6:19:12 pm
---

# Explicit Heap-Dynamic Variable

## Definition

An [Explicit Heap-Dynamic Variable](Explicit%20Heap-Dynamic%20Variable.md) is a nameless or abstract [Memory](Memory.md) cell that is [Allocated](Allocation.md) and [Deallocated](Deallocation.md) by explicit, run-time instructions written by the programmer. They are [Allocated](Allocation.md) from and [Deallocated](Deallocation.md) to the heap, and can only be referenced through [Pointer](Pointer.md) or [Reference](Reference%20Data%20Type.md) variables [^1]


> [!Example] Example
> An example of an [Explicit Heap-Dynamic Variable](Explicit%20Heap-Dynamic%20Variable.md) is the nameless heap cell created in C by `malloc` (or in C++ by `new int`) and accessed through the pointer that receives its address; the pointer itself is an ordinary variable.


## References
[^1]: Concepts of Programming Languages, Ch. 5, pp. 233-234
