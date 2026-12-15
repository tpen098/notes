---
aliases: [Processes, Machine State, Machine States]
tags: [computer-organization]
status: refined
date created: Saturday, August 15th 2026, 10:13:19 pm
date modified: Sunday, August 23rd 2026, 12:06:51 pm
---

# Process

## Definition

A [Process](Process.md) is a running [Program](Program.md) in an [Operating System](Operating%20System.md). Part of its definition is the parts of the machine that are important for its execution or the [Machine State](Process.md). It is comprised of the [Address Space](Address%20Space.md), [Registers](Register.md) such as the [Program Counter](Program%20Counter.md), [Stack Pointer](Stack%20Pointer.md), [Frame Pointer](Frame%20Pointer.md), and list of files the [Process](Process.md) currently has open. [^1]

## Interface

An [Operating System](Operating%20System.md) must support the following in its [Process](Process.md) [API](Application%20Programming%20Interface.md) [^1]

1. **Create:** An [Operating System](Operating%20System.md) must enable new [Processes](Process.md) to be created
2. **Destroy:** An [Operating System](Operating%20System.md) must enable existing [Processes](Process.md) to be destroyed forcefully (e.g. to halt a runaway [Process](Process.md) that does not exit by itself).
3. **Wait:** An [Operating System](Operating%20System.md) usually provides an interface to wait for a [Process](Process.md) to stop running.
4. **Miscellaneous Control:** Other controls, e.g. suspending a [Process](Process.md) and later resuming it.
5. **Status:** An [Operating System](Operating%20System.md) usually provides an interface to get status information on a [Process](Process.md), such as how long it has run or what state it is in.

## References

[^1]: Operating Systems - Three Easy Pieces, Ch. 4.1-4.2, pp. 1-3
