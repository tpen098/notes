---
aliases: [Pass-by-Result Parameter Passing, Pass-by-Result Parameter Passing Method]
tags: [language]
status: refined
date created: 2026-10-03T14:40:47
date modified: 2026-10-03T14:50:28
---

# Pass-by-Result

## Definition

[Pass-by-Result](Pass-by-Result.md) is an implementation model for parameter passing in [Subprogram Parameters](Subprogram%20Parameter.md) where no value is transmitted to the [Subprogram](Subprogram.md). The corresponding [Formal Parameter](Subprogram%20Parameter.md) acts as a [Local](Local.md) [Variable](Program%20Variable.md) to the [Subprogram](Subprogram.md). Just before the [Subprogram](Subprogram.md) returns the control to the caller, the final value of the [Formal Parameter](Subprogram%20Parameter.md) is transmitted to the caller's [Actual Parameter](Subprogram%20Parameter.md). [^1]

## References

[^1]: Concepts of Programming Languages, Ch. 9.5.2.2, p. 403
