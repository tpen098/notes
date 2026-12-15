---
aliases: []
tags: [computational-thinking]
status: refined
date created: Sunday, August 16th 2026, 1:16:27 pm
date modified: Sunday, August 23rd 2026, 12:05:13 pm
---

# Tree Pre-Order Traversal

## Example

Consider the simple binary [Tree](Tree.md) below

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    B-->D((d))
    B-->E((e))
    C-->F((f))
```

The result of the Pre-Order Traversal will be as follows [^1]

```c++
output = a, b, d, e, c, f
```

## Iterative Algorithm

### Initial

Initialize a [Stack](Stack.md) and [Push](Push%20Operation.md) the root

### Iteration

While the stack is not empty:
 1. [Pop](Pop%20Operation.md) the stack and display, check, or store the popped node's value
 2. [Push](Push%20Operation.md) the children of the popped node from rightmost to leftmost (if any)

### Worst Case Complexities

**Time :** $O(nodes)$
**Space :** $O(nodes)$ from stack used

## Recursive Algorithm

A [Recursive](Recursion.md) version follows the definition directly.

### Base Case

1. If the current node is null, return or end the function

### Recursive Step

1. Display, check, or store the current node
2. Call the function recursively for the left node
3. Call the function recursively for the right node

### Worst Case Complexities

**Time :** $O(nodes)$
**Space :** $O(nodes)$ from the function stack

## References

[^1]: Data Structures (Quiwa), Session 6.2, p. 149
