---
aliases: [Stacks]
tags: [computational-thinking]
date created: Thursday, August 13th 2026, 8:46:04 pm
date modified: Sunday, August 23rd 2026, 12:07:21 pm
---

# Stack

## Dynamic Definition

A [Stack](Stack.md) is a [Singly Linked List](Linked%20List.md) that follows the [Last-In First-Out](Stack.md) retrieval order for its [Records](Record.md) by supporting the [Push Operation](Push%20Operation.md) to insert [Records](Record.md) at the end or top of the [Stack](Stack.md), and the [Pop Operation](Pop%20Operation.md) to remove [Records](Record.md) at the end or top of the [Stack](Stack.md) [^1]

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

Accessing the top node in this case would have a [Worst-Case](Asymptotic%20Upper%20Bound.md) linear running time $O(n)$ since looking for the node with an [Empty Pointer](Pointer.md) for its next case requires checking every node. However, a [Pointer](Pointer.md) can be kept on the current top node. With this, changing the current top node's [Pointer](Pointer.md) to the new node will have a [Worst-Case](Asymptotic%20Upper%20Bound.md) constant running time $O(1)$.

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

Similar to the [Push Operation](#Push%20Operation), having constant time access $O(1)$ for a specific node removes the need for iteration that takes linear running time $O(n)$. In this case, a [Pointer](Pointer.md) to the [Predecessor](Predecessor%20Operation.md) of the current top node can facilitate this.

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

Alternatively, a [Doubly Linked List](Linked%20List.md) can be used to implement the [Stack](Stack.md) for constant [Worst-Case](Asymptotic%20Upper%20Bound.md) $O(1)$ running time access to any node's predecessor without using an iterative [Predecessor Operation](Predecessor%20Operation.md).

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

## Static Definition

If a [Stack](Stack.md) has an upper limit on its [Records](Record.md), then an [Array](Array.md) can also be used to implement a [Stack](Stack.md) by keeping the [Index](Pointer.md) of the top [Record](Record.md).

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

[^1]: The Algorithm Design Manual, p. 75
