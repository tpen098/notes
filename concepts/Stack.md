---
aliases: [Stacks]
tags: [computational-thinking]
date created: Thursday, August 13th 2026, 8:46:04 pm
date modified: Sunday, August 23rd 2026, 12:07:21 pm
---

# Stack

## Dynamic Definition

A [[Stack]] is a container [[Abstract Data Type]] that follows the [[Stack|Last-In First-Out]] retrieval order for its [[Record|Records]] by supporting the [[Push Operation]] to insert [[Record|Records]] at the end or top of the [[Stack]], and the [[Pop Operation]] to remove [[Record|Records]] at the end or top of the [[Stack]] [^1]. When its size is not known in advance, it can be implemented dynamically as a [[Linked List|Singly Linked List]]. [^2]

## Demonstration

Consider an initial [Stack](Stack.md) with a single node as shown. By definition, this node is the top of the [Stack](Stack.md) since its next component has a [Null Pointer](Pointer.md). For further visualizations, the data component is omitted for brevity.

```mermaid
stateDiagram-v2
direction LR

state Top {
	data0
	next0
}

state Stack {
	Top
}

[*] --> Top
next0 --> [*]
```

### Push Operation

Performing a [Push Operation](Push%20Operation.md) transfers the memory address in the top node's [Pointer](Pointer.md) to the new node's memory address, thereby making it the new top of the [Stack](Stack.md).

```mermaid
stateDiagram-v2
direction LR

state Node0 {
	next0
}

state Top {
	next1
}

state Stack {
	Node0
	Top
}

[*] --> Node0
next0 --> Top
next1 --> [*]
```

Accessing the top node in this case would have a linear running time in the worst case, i.e. an [[Asymptotic Upper Bound]] of $O(n)$, since looking for the node with an [[concepts/Pointer|Empty Pointer]] for its next case requires checking every node. However, a [[concepts/Pointer]] can be kept on the current top node. With this, changing the current top node's [[concepts/Pointer]] to the new node will have a constant running time $O(1)$ in the worst case.

> [!info]
> Make sure to update the [Pointer](Pointer.md) to the top node for [Push](Push%20Operation.md) and [Pop Operations](Pop%20Operation.md)

```mermaid
stateDiagram-v2
direction LR

state Node0 {
	next0
}

state Top {
	next1
}

state Stack {
	Node0
	top --> Top
}

[*] --> Node0
next0 --> Top
next1 --> [*]
```

### Pop Operation

Performing a [Pop Operation](Pop%20Operation.md) changes the memory address of the [Pointer](Pointer.md) of the node preceding the top node to a [Null Pointer](Pointer.md). By definition, this makes the preceding node into the current top node. A variation of the [Pop Operation](Pop%20Operation.md) also returns the memory address of the removed node.

> [!warning]
> Make sure to keep a reference to the popped node to properly deallocate it

```mermaid
stateDiagram-v2
direction LR

state Top {
	next0
}

state Popped {
	next1
}

[*] --> Top
next0 --> [*]
```

Similar to the [[#Push Operation]], having constant time access $O(1)$ for a specific node removes the need for iteration that takes linear running time $O(n)$. In this case, a [[concepts/Pointer]] to the [[Predecessor Operation|Predecessor]] of the current top node can facilitate a single pop. However, after that pop the new top's predecessor is again unknown and must be found by iterating from the first node, so this extra [[concepts/Pointer]] alone does not make repeated pops $O(1)$.

```mermaid
stateDiagram-v2
direction LR

state Node0 {
	next0
}

state Top {
	next1
}

state Stack {
	top_prev --> Node0
	top --> Top
}

[*] --> Node0
next0 --> Top
next1 --> [*]
```

Alternatively, a [[Linked List|Doubly Linked List]] can be used to implement the [[Stack]] for constant $O(1)$ worst-case running time access to any node's predecessor without using an iterative [[Predecessor Operation]].

```mermaid
stateDiagram-v2
direction LR

state Node0 {
	next0
	prev0
}

state Top {
	next1
	prev1
}

state Stack {
	Node0
	top --> Top
}

[*] --> Node0
next0 --> Top
next1 --> [*]

prev1 --> Node0
```

> [!tip] Top at the Head
> The usual singly linked implementation avoids the problem entirely by making the [[Linked List|Head]] the top of the [[Stack]]: a [[Push Operation|Push]] inserts a new [[Linked List|Head]] whose [[Linked List|Next Pointer]] is the old top, and a [[Pop Operation|Pop]] replaces the [[Linked List|Head]] by its successor. Both take constant time $O(1)$ in the worst case without any predecessor [[concepts/Pointer]]. [^2] [^3]

## Static Definition

If a [[Stack]] has an upper limit on its [[Record|Records]] known in advance, then an [[Array]] can also be used to implement a [[Stack]] by keeping the [[concepts/Pointer|Index]] of the top [[Record]]. [^4] [^5]

```mermaid

stateDiagram-v2
direction LR

state Stack {	

	0 --> block00
	1 --> block01
	2 --> block02
}

state "Element 0" as block00 {
	state "Value 0" as value00
}

state "Element 1" as block01 {
	state "Value 01" as value01
}

state "Element 2" as block02 {
	null
}

top --> 1
```

## References

[^1]: The Algorithm Design Manual, Ch. 3.2, p. 75
[^2]: Data Structures, Session 4.2, p. 83
[^3]: The Algorithm Design Manual, Ch. 3.1.2, p. 73
[^4]: The Algorithm Design Manual, Ch. 3.2, p. 76
[^5]: Introduction to Algorithms, Ch. 10.1.3, pp. 254-255
