---
aliases: [Nodes]
tags: [computational-thinking]
date created: Sunday, August 23rd 2026, 12:55:26 pm
date modified: Sunday, August 23rd 2026, 1:22:43 pm
---

# Node

A [Node](Node.md) is an accessible [Memory Address](Memory%20Address.md) pointing to named segments called _fields_. [^1]

```mermaid
graph LR
	subgraph Node
		direction LR
		x1["Field 1"] --> x2["Field 2"] --> x3["..."] 
	end
	x("Address") --> x1
```

Given a [Pointer](Pointer.md) $\alpha$ pointing to information $x$, with a link to a [Null Pointer](Pointer.md) $\Lambda$, the following [Node](Node.md) can be written with the following notation:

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

[^1]: Data Structures, p. 9
