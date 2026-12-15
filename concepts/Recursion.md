---
aliases:
  - Recursions
  - Recursive
tags:
  - computational-thinking
status: refined
date created: Sunday, August 16th 2026, 1:16:28 pm
date modified: Sunday, August 23rd 2026, 12:00:49 pm
---

# Recursion


## Definition

An [Algorithm](Algorithm.md) is [Recursive](Recursion.md) if, to solve a given problem, it calls itself one or more times to handle closely related subproblems [^1]

### Base Case and Recursive Case

- **Base case:** if the problem is small enough, it is solved directly without recursing [^1]
- **Recursive case:** otherwise, the problem is reduced to smaller instances of the same problem that are solved by recursive calls [^1]

The recursion "bottoms out" when it reaches the base case [^2]

### Divide-and-Conquer

Recursive algorithms typically follow the divide-and-conquer method, whose recursive case performs three steps [^1]

1. **Divide** the problem into one or more subproblems that are smaller instances of the same problem
2. **Conquer** the subproblems by solving them recursively
3. **Combine** the subproblem solutions to form a solution to the original problem

> [!Example] Merge Sort
> Merge sort divides a subarray $A[p : r]$ into two halves, sorts each half recursively, and merges the two sorted halves. The recursion bottoms out when the subarray has a single element, which is always sorted [^2]

### Recurrences

When an [Algorithm](Algorithm.md) contains a recursive call, its running time can often be described by a recurrence, which expresses the running time on a problem of size $n$ in terms of the running time on smaller inputs [^3]. A recurrence likewise has recursive cases, which invoke the function on smaller inputs, and base cases, which do not [^4]

## References

[^1]: Introduction to Algorithms, Ch. 2.3.1, p. 34
[^2]: Introduction to Algorithms, Ch. 2.3.1, p. 35
[^3]: Introduction to Algorithms, Ch. 2.3.2, p. 39
[^4]: Introduction to Algorithms, Ch. 4, p. 77
