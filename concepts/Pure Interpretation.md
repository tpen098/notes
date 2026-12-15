---
aliases: [Interpretation, Interpretations, Pure Interpretations, Interpreter, Interpreters]
tags: [language]
status: refined
date created: Wednesday, September 30th 2026, 9:16:41 pm
date modified: Wednesday, September 30th 2026, 9:19:00 pm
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
