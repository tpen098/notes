---
aliases: [Nodes]
tags: [computational-thinking]
status: refined
date created: Sunday, August 23rd 2026, 12:55:26 pm
date modified: Sunday, August 23rd 2026, 1:22:43 pm
---

# Node

A [Node](Node.md) is an addressable unit of [Memory](Memory.md), referred to through its [Memory Address](Memory%20Address.md), which consists of named segments called _fields_. [^1]

```mermaid
graph LR
	subgraph Node
		direction LR
		x1["Field 1"] --> x2["Field 2"] --> x3["..."] 
	end
	x("Address") --> x1
```

Given a [Node](Node.md) at address ([Pointer](Pointer.md)) $\alpha$ whose INFO field holds the information $x$ and whose LINK field holds a [Null Pointer](Pointer.md) $\Lambda$, the [Node](Node.md) and the assignments to its fields can be written with the following notation: [^1]

$$
	\alpha: 
	\begin{array}{|c|c|}
	  \hline
	      \text{INFO} & \text{LINK} \\
	  \hline
	      x & \Lambda \\
		\hline
	\end{array}
$$

$$
	INFO(\alpha) \gets x
$$
$$
		LINK(\alpha) \gets \Lambda
$$

## References

[^1]: Data Structures, Session 1.4.2, pp. 9-10
