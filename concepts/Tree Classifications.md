---
aliases: []
tags:
  - computational-thinking
status: refined
date created: Sunday, August 16th 2026, 1:16:34 pm
date modified: Tuesday, August 18th 2026, 9:51:30 pm
---

# Binary Tree Classifications

## Full Binary Tree

Every parent [Node](Node.md) of the binary [Tree](Tree.md) has either two or no children [^1]

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    B-->D((d))
    B-->E((e))
    E-->F((f))
    E-->G((g))
```

## Perfect Binary Tree

Every internal node has two children and every leaf node is at the same level. Consequently, perfect binary trees are full binary trees as well. [^2]

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    B-->D((d))
    B-->E((e))
    C-->F((f))
    C-->G((g))
```

## Complete Binary Tree

A complete binary tree must have all of its levels filled except possibly the last one, whose nodes must be as far left as possible. [^3]

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    B-->D((d))
    B-->E((e))
    C-->F((f))
```

## Degenerate or Pathological Binary Tree

Every internal node has only a single child, either left or right, so each level holds a single node. A special case of this is a skewed binary tree where all children are only from the left or only from the right. [^4]

## Balanced Binary Tree

A binary tree is (height-)balanced if, for **every** node, the heights of its left and right subtrees differ by at most 1. Checking only the subtrees of the root is not enough. [^5] [^6]

### Examples

#### Balanced

Level of left is 1 and level of right is 2. The difference is 1 and that's balanced.

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    C-->D((d))
    C-->E((e))
```

#### Unbalanced

Level of left is 3 and the level of right is 1. The difference is more than 1, thus unbalanced.

```mermaid
graph TB;
    A((a))-->B((b))
    A-->C((c));
    B-->D((d))
    B-->E((e))
    D-->F((f))
    D-->G((g))
```

## References

[^1]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix B.5.3, p. 1174 (full binary tree). Note: Quiwa's Data Structures, p. 148, uses "full" for what this note calls "perfect", and calls this note's "full" tree a "strictly binary tree" (p. 147)
[^2]: Introduction to Algorithms, 4th ed. (Cormen et al.), Appendix B.5.3, p. 1174. Note: CLRS calls this a "complete binary tree" (all leaves at the same depth, all internal nodes of degree 2)
[^3]: Data Structures (Quiwa), Session 6.1, p. 148. CLRS calls this shape a "nearly complete binary tree" (Ch. 6.1, p. 161)
[^4]: Data Structures (Quiwa), Session 6.1, p. 147 (right- and left-skewed binary trees)
[^5]: Data Structures (Quiwa), Session 14.2, p. 462 (Definition 14.2, HB(1)- or AVL tree)
[^6]: Introduction to the Design and Analysis of Algorithms, 3rd ed. (Levitin), Ch. 6.3, p. 219 (AVL tree)
