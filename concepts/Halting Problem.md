---
aliases: []
tags: [computational-thinking]
status: refined
date created: Thursday, August 13th 2026, 7:55:22 pm
date modified: Sunday, August 23rd 2026, 11:51:52 am
---

# Halting Problem

## Definition

Given a program $Q$, and an input $x$, determine whether $Q$ will halt on $x$ or continue working indefinitely. No [Algorithm](Algorithm.md) solves this problem. [^1] [^2]

## Unsolvability

Using [Proof by Contradiction](Proof%20by%20Contradiction.md):

1. Assume a program $A$ that takes a program $P_{a}$ and input $x_{a}$.
	- Returns True if the code eventually halts
	- Returns False if the code never halts
2. With program $B$ that takes a program $P_{b}$. This will be designed to naturally contradict $A$ later on. Its definition is as follows:
	- Does not halt if $A(P_{b}, P_{b})$ returns True
	- Halts if $A(P_{b}, P_{b})$ returns False
3. Running $B(B)$ leads to a contradiction:
	- If $A$ predicts $B$ will halt such that $A(P_{b}, P_{b}) = A(B, B)$ is True, then $B$ actually does not halt by its definition
	- If $A$ predicts $B$ will not halt such that $A(P_{b}, P_{b}) = A(B, B)$ is False, then $B$ actually halts by its definition

## References

[^1]: Introduction to the Design and Analysis of Algorithms, 3rd ed. (Levitin), Ch. 11.3, p. 403
[^2]: Data Structures (Quiwa), Session 1, p. 1
