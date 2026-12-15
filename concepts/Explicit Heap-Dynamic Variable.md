---
aliases: [Explicit Heap-Dynamic Variables]
tags: [language]
date created: Thursday, October 1st 2026, 6:12:16 pm
date modified: Thursday, October 1st 2026, 6:19:12 pm
---

# Explicit Heap-Dynamic Variable

## Definition

An [[Explicit Heap-Dynamic Variable]] is a nameless or abstract [[Memory]] cell that is [[Allocation|Allocated]] and [[Deallocation|Deallocated]] by explicit, run-time instructions written by the programmer. They are [[Allocation|Allocated]] from and [[Deallocation|Deallocated]] to the heap, and can only be referenced through [[Pointer]] or [[Reference Data Type|Reference]] variables [^1]


> [!Example] Example
> An example of an [[Explicit Heap-Dynamic Variable]] is the nameless heap cell created in C by `malloc` (or in C++ by `new int`) and accessed through the pointer that receives its address; the pointer itself is an ordinary variable.


## References
[^1]: Concepts of Programming Languages, Ch. 5, pp. 233-234
