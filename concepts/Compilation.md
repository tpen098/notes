---
aliases: [Compilation Implementation, Compiler, Compilers, Compiler Implementation, Compiler Implementations]
tags: [language]
status: refined
date created: Wednesday, September 30th 2026, 9:03:48 pm
date modified: Wednesday, September 30th 2026, 9:25:33 pm
---

# Compilation

## Definition

[Compilation](Compilation.md) is a method wherein [Programs](Program.md) can be translated into machine language that can be executed directly on the computer. [^1]

## Process

The main phases of [Compilation](Compilation.md) and program execution are shown below (Optimization is optional; the Symbol Table serves as a database for the whole process): [^2]

```mermaid

flowchart TD

	A(["Source Program"])
	B["Lexical Analyzer"]
	C["Syntax Analyzer"]
	D["Intermediate Code Generator and Semantic Analyzer"]
	E["Symbol Table"]
	F["Optimization"]
	G["Code Generator"]
	H["Computer"]
	I[["Results"]]
	J[["Input Data"]]
	
	A --> B -- Lexical Units --> C -- Parse Trees --> D -- Intermediate Code --> G -- Machine Language --> H --> I
	
	B --> E
	E --> D
	D --> F
	F -- Intermediate Code --> G
	J --> H
```

## References
[^1]: Concepts of Programming Languages, Ch. 1.7.1, p. 47
[^2]: Concepts of Programming Languages, Ch. 1.7.1, Figure 1.3, pp. 48-49
