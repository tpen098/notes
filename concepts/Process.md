---
aliases: [Processes, Machine State, Machine States]
tags: [computer-organization]
date created: Saturday, August 15th 2026, 10:13:19 pm
date modified: Sunday, August 23rd 2026, 12:06:51 pm
---

# Process

## Definition

A [Process](Process.md) is a running [Program](Program.md) in an [Operating System](Operating%20System.md). Part of its definition is the parts of the machine that are important for its execution or the [Machine State](Process.md). It is comprised of the [Address Space](Address%20Space.md), registers such as the [Program Counter](Program%20Counter.md), [Stack Pointer](Stack%20Pointer.md), [Frame Pointer](Frame%20Pointer.md), and list of files the [Process](Process.md) currently has open. [^1]

## Interface

A [Process](Process.md) must support the following in its [API](unrefined/Application%20Programming%20Interface.md) [^1]

1. **Create:** An [Operating System](Operating%20System.md) must enable new [Processes](Process.md) to be created
2. **Destroy:** An [Operating System](Operating%20System.md) must enable existing [Processes](Process.md) to be destroyed, either voluntarily or inadvertently.
3. **Wait:** An [Operating System](Operating%20System.md) must enable existing [Processes](Process.md) to stop running and wait for a trigger to occur before proceeding
4. **Status:** An [Operating System](Operating%20System.md) must provide an interface to get information on a [Process](Process.md). This can be the state or lifetime metrics of a [Process](Process.md).

## References

[^1]: Operating Systems - Three Easy Pieces, pp. 36-37.
