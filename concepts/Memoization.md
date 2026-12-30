---
aliases: []
tags: [computational-thinking]
status: refined
date created: 2026-08-16T13:16:28
date modified: 2026-08-23T12:03:01
---

# Memoization


## Definition

[Memoization](Memoization.md) is a technique in which a [Recursive](Recursion.md) procedure is written in a natural manner, but modified to save the result of each subproblem, usually in an [Array](Array.md) or hash table. The procedure first checks whether it has previously solved the subproblem: if so, it returns the saved value; if not, it computes the value in the usual manner and also saves it. The memoized procedure "remembers" what results it has computed previously [^1]

The term comes from "memo", since the technique consists of recording a value to be looked up later; it is not a misspelling of "memorization" [^1]

### Procedure

1. Maintain a table with one entry per subproblem, each initially holding a special value meaning "not yet filled in" [^2]
2. When a subproblem is first encountered as the recursion unfolds, compute its solution and store it in the table [^2]
3. On each subsequent encounter, look up the stored value and return it [^3]

> [!NOTE] Top-Down Dynamic Programming
> [Memoization](Memoization.md) gives the top-down approach to dynamic programming. It exploits overlapping subproblems: each distinct subproblem is solved only once, whereas the natural [Recursive](Recursion.md) [Algorithm](Algorithm.md) re-solves them repeatedly and can take exponential time. A bottom-up approach has the same asymptotic running time but usually better constant factors, since it has no overhead for recursion [^1] [^4]

[^1]: Introduction to Algorithms, 4th ed., Ch. 14.1, p. 368
[^2]: Introduction to Algorithms, 4th ed., Ch. 14.3, p. 390
[^3]: Introduction to Algorithms, 4th ed., Ch. 14.3, p. 391
[^4]: Introduction to Algorithms, 4th ed., Ch. 14.3, p. 392
