---
aliases: [Interpretation, Interpretations, Pure Interpretations, Interpreter, Interpreters]
tags: [language]
status: refined
date created: 2026-09-30T21:16:41
date modified: 2026-09-30T21:19:00
---

# Pure Interpretation

## Definition

[Pure Interpretation](Pure%20Interpretation.md) interprets a [Programming Language](Language.md) using another [Program](Program.md) called [Interpreter](Pure%20Interpretation.md), with no [Compilation](Compilation.md). [^1]

```mermaid

flowchart TD

	A(["Source Program"])
	B(("Interpreter"))
	C[["Input Data"]]
	
	A --> B --> Results
	C --> B

```

## References

[^1]: Concepts of Programming Languages, Ch. 1, p. 50
