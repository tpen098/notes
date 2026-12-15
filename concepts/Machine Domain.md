---
aliases: [Machine Domains]
tags: [computer-organization, computational-thinking]
status: refined
date created: Sunday, August 23rd 2026, 12:27:08 pm
date modified: Sunday, August 23rd 2026, 12:29:49 pm
---

# Machine Domain

The [Machine Domain](Machine%20Domain.md) is the domain of the problem-solving process that describes a storage medium consisting of serially arranged bits that are organized into addressable units called bytes, which in turn are grouped into machine words, and [Processors](Central%20Processing%20Unit.md) that allow basic operations [^1]

```mermaid
flowchart TD
	subgraph SG1["Storage Medium"]
		x1["Bits"]
		x2["Bytes"]
		x3["Words"]
	end
	subgraph SG2["Processing Units"]
		y1["Addition"]
		y2["Subtraction"]
		y3["Multiplication"]
		y4["Division"]
		y5["Comparison"]
		y6["..."]
	end
	
	SG1 <--> SG2
```

## References
[^1]: Data Structures, Session 1.1, p. 2
