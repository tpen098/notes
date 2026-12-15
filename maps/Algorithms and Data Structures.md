---
tags: [map]
---

# Algorithms and Data Structures

Problem solving and algorithms, data abstraction, asymptotic analysis and recursion, dynamic-set operations, elementary data structures, and trees. The order follows Quiwa's Data Structures (Sessions 1, 4 and 6) together with Introduction to Algorithms (CLRS, 4th ed., Ch. 1-3, Part III and Ch. 10).

## Problem Solving and Algorithms

- [Problem Domain](../concepts/Problem%20Domain.md): the raw input data and the expected processed output of a problem
- [Machine Domain](../concepts/Machine%20Domain.md): storage of bits grouped into bytes and words, plus processors performing basic operations
- [Algorithm](../concepts/Algorithm.md): sequence of unambiguous instructions producing the required output for any legitimate input
- [Correct Algorithm](../concepts/Correct%20Algorithm.md): halts on every input instance with the correct output
- [Euclid's Algorithm](../concepts/Euclid%27s%20Algorithm.md): computes the greatest common divisor by repeated division with remainder
- [Halting Problem](../concepts/Halting%20Problem.md): deciding whether a program halts on an input; no algorithm solves it

## Data, Memory and Abstraction

- [Data Type](../concepts/Data%20Type.md): kind of data a variable may take, with operations provided automatically
- [Abstraction](../concepts/Abstraction.md): view of an entity keeping only its most significant attributes
- [Abstract Data Type](../concepts/Abstract%20Data%20Type.md): set of data elements with operations defined on them, independent of implementation
- [Data Structure](../concepts/Data%20Structure.md): implementation of an abstract data type in a programming language
- [Application Programming Interface](../concepts/Application%20Programming%20Interface.md): interfaces a system exports so application programs can use its features
- [Memory](../concepts/Memory.md): physical memory modelled as an array of bytes accessed by address
- [Program Variable](../concepts/Program%20Variable.md): abstraction of memory cells with name, address, value, type, lifetime, scope
- [Pointer](../concepts/Pointer.md): data type representing a memory address
- [Node](../concepts/Node.md): addressable unit of memory made of named fields
- [Record](../concepts/Record.md): data identified by a key together with associated satellite data

## Recursion and Asymptotic Analysis

- [Recursion](../concepts/Recursion.md): an algorithm that calls itself on closely related subproblems
- [Asymptotic Upper Bound](../concepts/Asymptotic%20Upper%20Bound.md): $O$-notation: functions eventually bounded above by a constant times $g(n)$
- [Asymptotic Lower Bound](../concepts/Asymptotic%20Lower%20Bound.md): $\Omega$-notation: functions eventually bounded below by a constant times $g(n)$
- [Asymptotically Tight Bound](../concepts/Asymptotically%20Tight%20Bound.md): $\Theta$-notation: functions eventually sandwiched between constant multiples of $g(n)$
- [Memoization](../concepts/Memoization.md): recursion that saves each subproblem result and reuses it when needed again

## Dynamic Sets and Their Operations

- [Dynamic Set](../concepts/Dynamic%20Set.md): set of elements that can grow, shrink or change over time
- [Modifying Operation](../concepts/Modifying%20Operation.md): operation that changes a data structure
- [Query Operation](../concepts/Query%20Operation.md): operation returning information from a data structure without modifying it
- [Search Operation](../concepts/Search%20Operation.md): query returning a pointer to an element with a given key
- [Insert Operation](../concepts/Insert%20Operation.md): modifying operation adding an element to a dynamic set
- [Delete Operation](../concepts/Delete%20Operation.md): modifying operation removing a given element from a dynamic set
- [Minimum Operation](../concepts/Minimum%20Operation.md): query returning a pointer to the smallest element of an ordered set
- [Maximum Operation](../concepts/Maximum%20Operation.md): query returning a pointer to the largest element of an ordered set
- [Successor Operation](../concepts/Successor%20Operation.md): query returning the next larger element in a totally ordered set
- [Predecessor Operation](../concepts/Predecessor%20Operation.md): query returning the next smaller element in a totally ordered set

## Elementary Data Structures

- [Contiguous Data Structure](../concepts/Contiguous%20Data%20Structure.md): data structure stored in single slabs of memory
- [Linked Data Structure](../concepts/Linked%20Data%20Structure.md): data structure of distinct memory chunks (nodes) connected by pointers
- [Array](../concepts/Array.md): fixed-size, homogeneous contiguous structure indexed by sequential whole numbers
- [Linked List](../concepts/Linked%20List.md): linked data structure running from a head node to a tail node
- [Stack](../concepts/Stack.md): last-in, first-out container supporting push and pop
- [Push Operation](../concepts/Push%20Operation.md): insert an element at the end (top) of a structure; also enqueue
- [Pop Operation](../concepts/Pop%20Operation.md): remove and return the element at the end (top) of a structure
- [Dequeue Operation](../concepts/Dequeue%20Operation.md): remove and return the element at the start of a structure

## Trees

- [Tree](../concepts/Tree.md): nonlinear abstract data type: a hierarchy of nodes descending from one root
- [Tree Terminologies](../concepts/Tree%20Terminologies.md): vocabulary for trees: root, edge, parent, child, leaf, depth and more
- [Tree Classifications](../concepts/Tree%20Classifications.md): kinds of binary trees: full, perfect, complete, degenerate and balanced
- [Tree Running Operation](../concepts/Tree%20Running%20Operation.md): applying one operation to every node of a tree, usually recursively
- [Tree Depth-First Traversal](../concepts/Tree%20Depth-First%20Traversal.md): fully explore one subtree before the next: pre-, in- or post-order
- [Tree Pre-Order Traversal](../concepts/Tree%20Pre-Order%20Traversal.md): visit the root, then the left subtree, then the right subtree
- [Tree Breadth-First Traversal](../concepts/Tree%20Breadth-First%20Traversal.md): visit nodes level by level, usually with a queue
