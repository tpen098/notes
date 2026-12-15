---
aliases: [Application Programming Interfaces, API]
tags: [computational-thinking]
status: refined
date created: Friday, August 21st 2026, 9:36:00 am
date modified: Sunday, August 23rd 2026, 12:01:13 pm
---

# Application Programming Interface


## Definition

An [Application Programming Interface](Application%20Programming%20Interface.md) (API) is a collection of interfaces, such as functions, methods or calls, that a system exports so that application [Programs](Program.md) can make use of its features [^1] [^2]

To use an interface, a caller needs to see only its name and protocol, not the details of how it performs its task; an API is therefore an [Abstraction](Abstraction.md) over the system that implements it [^3]

### Examples

- An [Operating System](Operating%20System.md) provides APIs that let users tell it what to do, such as running a [Program](Program.md), allocating [Memory](Memory.md) or accessing a file. A typical OS exports a few hundred system calls available to applications, so it is also said to provide a standard library to applications [^1]
- A process API includes interfaces to create, destroy, wait for, control, and get the status of a [Process](Process.md) [^4]
- JDBC and ODBC are APIs through which programs written in Java, C and other languages connect to a [Database](Database.md) server and perform queries and updates [^2]

## References

[^1]: Operating Systems - Three Easy Pieces, Ch. 2, p. 2
[^2]: Database System Concepts, Ch. 5.1, p. 184
[^3]: Concepts of Programming Languages, Ch. 11.1, p. 473
[^4]: Operating Systems - Three Easy Pieces, Ch. 4.2, p. 3
