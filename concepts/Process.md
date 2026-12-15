---
aliases: [Processes, Machine State, Machine States]
tags: [computer-organization]
date created: Saturday, August 15th 2026, 10:13:19 pm
date modified: Sunday, August 23rd 2026, 12:06:51 pm
---

# Process

## Definition

A [[Process]] is a running [[Program]] in an [[Operating System]]. Part of its definition is the parts of the machine that are important for its execution or the [[Process|Machine State]]. It is comprised of the [[Address Space]], [[Register|Registers]] such as the [[Program Counter]], [[Stack Pointer]], [[Frame Pointer]], and list of files the [[Process]] currently has open. [^1]

## Interface

An [[Operating System]] must support the following in its [[Process]] [[Application Programming Interface|API]] [^1]

1. **Create:** An [[Operating System]] must enable new [[Process|Processes]] to be created
2. **Destroy:** An [[Operating System]] must enable existing [[Process|Processes]] to be destroyed forcefully (e.g. to halt a runaway [[Process]] that does not exit by itself).
3. **Wait:** An [[Operating System]] usually provides an interface to wait for a [[Process]] to stop running.
4. **Miscellaneous Control:** Other controls, e.g. suspending a [[Process]] and later resuming it.
5. **Status:** An [[Operating System]] usually provides an interface to get status information on a [[Process]], such as how long it has run or what state it is in.

## References

[^1]: Operating Systems - Three Easy Pieces, Ch. 4.1-4.2, pp. 1-3
