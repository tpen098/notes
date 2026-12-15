---
aliases: []
tags: [computational-thinking]
status: refined
date created: Sunday, August 16th 2026, 1:16:27 pm
date modified: Sunday, August 23rd 2026, 12:05:22 pm
---

# Tree Running Operation

## Definition

The generalization of applying a singular operation to every [Node](Node.md) of a [Tree](Tree.md). The order of application mustn't matter. The method usually utilizes [Recursion](Recursion.md) for conciseness, since the recursive procedure follows directly from the recursive definition of the traversal, with the operation performed as the computation local to each visited node [^1]. However, an iterative approach that keeps an explicit [Stack](Stack.md) of the nodes still to be revisited will also work [^2]

> [!Example]+
> Examples of this include running sum of a tree's node values, running product, global equality check, inclusion check, etc.

## Recursive Algorithm

### Base Case

1. If the current root is null, return the default, null, or zero value (depends on operation)
2. Additional recursion skips (example: predefined values at specific operations)

### Recursive Step

Return the operation of all the children of the current node while applying this recursive function to each

> [!NOTE]+
> The root may be altered or not be involved in the whole operation.

### Worst Case Complexities

**Time :** $O(n)$ assuming constant time operation, since every node is visited a constant number of times [^3] [^4]

**Space :** $O(n)$ from the function stack, which holds the nodes along the current root-to-node path; a skewed tree on $n$ nodes has height $n - 1$ [^2] [^5]

## References

[^1]: Data Structures, Session 6.4.1, p. 154
[^2]: Data Structures, Session 6.4.2, p. 156
[^3]: Data Structures, Session 6.4.2, p. 157
[^4]: Introduction to Algorithms, Ch. 12.1, p. 314
[^5]: Data Structures, Session 6.1, p. 147
