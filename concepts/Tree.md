---
aliases: []
tags: [computational-thinking]
status: refined
date created: Sunday, August 16th 2026, 1:16:34 pm
date modified: Sunday, August 23rd 2026, 12:03:58 pm
---

# Tree

## Definition

A [Tree](Tree.md) is a nonlinear [Abstract Data Type](Abstract%20Data%20Type.md) that represents a hierarchy of [Nodes](Node.md) descending from a single root [^1] [^2]

Formally, an ordered tree is a finite [Set](Set.md) $T$ of one or more nodes such that one specially designated node is the root, and the remaining nodes are partitioned into $m \geq 0$ disjoint sets $T_1, T_2, \dots, T_m$, each of which is itself an ordered tree, called a subtree of the root [^3]

### Free and Rooted Trees

In graph terms, a free tree is a connected, acyclic, undirected graph, and an acyclic but possibly disconnected graph is a forest [^4]. A rooted tree is a free tree in which one vertex, the root, is distinguished from the others [^5]

> [!NOTE] Order of Subtrees
> If the order of the subtrees of each node does not matter, the tree is an oriented tree rather than an ordered tree [^3]

## Formal Notes

[Tree Terminologies](Tree%20Terminologies.md)
[Tree Classifications](Tree%20Classifications.md)

## Traversal Algorithms

[Tree Depth-First Traversal](Tree%20Depth-First%20Traversal.md)
[Tree Breadth-First Traversal](Tree%20Breadth-First%20Traversal.md)

## Common Algorithms

[Tree Running Operation](Tree%20Running%20Operation.md)

## References

[^1]: Data Structures, Session 1.4, p. 8
[^2]: Data Structures, Session 6, p. 143
[^3]: Data Structures, Session 8.1, p. 212
[^4]: Introduction to Algorithms, App. B.5.1, p. 1169
[^5]: Introduction to Algorithms, App. B.5.2, p. 1171
