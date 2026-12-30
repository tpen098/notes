---
aliases: []
tags: [language]
status: refined
---

# Exception Handling


## Definition

An exception is any unusual event, erroneous or not, that is detectable by either hardware or software and that may require special processing. [Exception Handling](Exception%20Handling.md) is the special processing that may be required when an exception is detected, and it is done by a code unit or segment called an exception handler [^1]

An exception is raised when its associated event occurs; in some C-based languages exceptions are said to be thrown rather than raised [^1]

### Advantages of Built-in Exception Handling

- Without it, the code required to detect error conditions can considerably clutter a [Program](Program.md) [^2]
- Exception propagation allows an exception raised in one program unit to be handled in some other unit in its dynamic or static ancestry, so a single handler can serve many units [^3]
- It encourages programmers to consider all of the events that could occur during execution and how they can be handled [^3]

> [!NOTE] Without Language Support
> A language without exception-handling facilities can still handle software-detected exceptions, for example by returning a status value that the caller tests immediately after the [Subprogram Call](Subprogram%20Call.md), as many C standard library functions do with their return values [^2]

[^1]: Concepts of Programming Languages, 11th ed., Ch. 14.1.1, p. 623
[^2]: Concepts of Programming Languages, 11th ed., Ch. 14.1.1, p. 624
[^3]: Concepts of Programming Languages, 11th ed., Ch. 14.1.1, p. 625
