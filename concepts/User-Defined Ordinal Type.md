---
aliases:
  - User-Defined Ordinal Types
  - Ordinal Type
  - Ordinal Types
  - Enum
  - Enums
  - Enumeration Type
  - Enumeration Types
tags:
  - language
  - data-type
status: refined
date created: Wednesday, August 26th 2026, 7:13:30 pm
date modified: Wednesday, August 26th 2026, 7:19:15 pm
---

# User-Defined Ordinal Type

## Definition

An ordinal type is a [Data Type](Data%20Type.md) whose values have a discrete order, so they can easily be associated with a range of [Integers](Integer.md): every value has a next and a previous element (e.g. integer types, enumerations, subranges; but not floating-point types). [^2] A [User-Defined Ordinal Type](User-Defined%20Ordinal%20Type.md) is one defined by the programmer, chiefly the enumeration type, in which all possible values (named constants) are enumerated in the definition. Its key design issues are whether an enumeration constant may appear in more than one type definition, and the rules for [Type Coercion](Type%20Coercion.md) between enumeration values and integers. [^1]

## References
[^1]: Concepts of Programming Languages, Ch. 6.4, p. 271
[^2]: Programming Languages- Principles and Practice, Ch. 8.2, p. 334
