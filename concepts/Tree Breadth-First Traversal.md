---
aliases: []
tags: [computational-thinking]
status: refined
date created: Sunday, August 16th 2026, 1:16:28 pm
date modified: Sunday, August 23rd 2026, 12:04:02 pm
---

# Tree Breadth-First Traversal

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

The result of the Breadth-First Traversal will be as follows [^1]

```c++
output = a, b, c, d, e, f
```

> [!NOTE]+
> Usually implemented iteratively with a queue rather than recursively, since the nodes are visited level by level instead of subtree by subtree

## Algorithm

### Initial

Initialize a queue and place the root.

### Iteration

While the queue is not empty:
 1. [Dequeue](Dequeue%20Operation.md) the front node and display, check, or store its value
 2. [Enqueue](Push%20Operation.md) the children of the dequeued node from leftmost to rightmost (if any)

### Worst Case Complexities

**Time :** $O(n)$
**Space :** $O(n)$

## References

[^1]: Data Structures (Quiwa), Session 6.2, p. 149 ("level order traversal")
