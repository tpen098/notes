---
aliases: []
tags:
  - mathematics/logic
status: refined
date created: Sunday, August 16th 2026, 4:23:34 pm
date modified: Tuesday, August 18th 2026, 9:40:22 pm
---

# Proof by Contradiction


## Definition

In a [Proof by Contradiction](Proof%20by%20Contradiction.md), or indirect proof, one shows that if a proposition were false, then some false fact would be true. Since a false fact cannot be true, the proposition must be true [^1]

Proof by contradiction is always a viable approach, but indirect proofs can be convoluted, so direct proofs are generally preferable when they are available [^1]

### Method

To prove a proposition $P$ by contradiction [^1]

1. State that the proof is by contradiction
2. Suppose $P$ is false
3. Deduce something known to be false (a logical contradiction)
4. Conclude that this is a contradiction, so $P$ must be true

> [!Example] $\sqrt{2}$ is Irrational
> Suppose $\sqrt{2}$ is a [Rational Number](Rational%20Number.md), written as a fraction $n/d$ in lowest terms. Squaring gives $2d^2 = n^2$, so $n$ is a multiple of $2$, hence $n^2$ is a multiple of $4$, so $d^2$ and therefore $d$ is a multiple of $2$. Then $n$ and $d$ share the factor $2$, contradicting that $n/d$ is in lowest terms. Thus $\sqrt{2}$ is an [Irrational Number](Irrational%20Number.md) [^2]

## References

[^1]: Mathematics for Computer Science, Ch. 1.8, p. 16
[^2]: Mathematics for Computer Science, Ch. 1.8, p. 17
