---
aliases:
  - Associative Arrays
  - Key
  - Keys
  - Value
  - Values
tags:
  - data-type
  - language
status: refined
date created: Wednesday, September 30th 2026, 11:11:22 pm
date modified: Wednesday, September 30th 2026, 11:13:34 pm
---

# Associative Array

## Definition

An [Associative Array](Associative%20Array.md) is an unordered collection of data elements that are indexed by an equal number of values called keys. Unlike the indices of non-associative [Arrays](Array.md), the keys must be stored in the structure. [^1]

```mermaid

stateDiagram-v2
direction LR

state AssociativeArray {	

	key0 --> block00
	key1 --> block01
	key2 --> block02
}

state "Element 0" as block00 {
	state "Value 0" as value00
}

state "Element 1" as block01 {
	state "Value 1" as value01
}

state "Element 2" as block02 {
	state "Value 2" as value02
}
```

## References
[^1]: Concepts of Programming Languages, Ch. 6.6, p. 285
