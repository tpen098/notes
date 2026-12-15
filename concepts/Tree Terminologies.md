---
aliases: []
tags:
  - computational-thinking
status: refined
date created: Sunday, August 16th 2026, 1:16:34 pm
date modified: Tuesday, August 18th 2026, 9:49:51 pm
---

# Tree Terminologies

## Components [^1]

### Root

First [Node](Node.md) where all nodes originate from

### Edge

The connecting link between two nodes, also called a branch. Note that a nonempty tree with $n$ nodes has $n-1$ edges, since every node except the root has exactly one edge leading to it [^1]

### Parent Node

 A node that has one or more children Node

### Child Node

An immediate descendant of a parent node, i.e. the node at the other end of an edge leaving the parent [^2]

### Internal or Non-terminal Node

Node that has at least one child

### Leaf or Terminal Node

Node that doesn't have children

### Sibling Nodes

Nodes that belong to the same parent node

## Properties

### Degree

Node: Number of children; Tree: Highest degree of a Node in it

### Level or Depth

Each step from top to bottom (root is level 0, its children is 1, and so on)

### Height

Height of a node: the number of edges on the longest downward path from the node to a leaf (a leaf has height zero). Height of a tree: the height of its root, which equals the largest level of any node [^1] [^2]

## Miscellaneous

### Forest

Set of unconnected or disjoint trees

## References

[^1]: Data Structures (Quiwa), Session 6.1, pp. 144-146
[^2]: Introduction to Algorithms, Appendix B.5.2, pp. 1172-1173
