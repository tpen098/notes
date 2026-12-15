---
aliases: [Coroutines]
tags: [language]
status: refined
date created: Saturday, October 3rd 2026, 2:59:27 pm
date modified: Saturday, October 3rd 2026, 3:06:45 pm
---

# Coroutine

## Definition

A [Coroutine](Coroutine.md) is a special kind of [Subprogram](Subprogram.md) wherein the caller and the [Subprogram](Subprogram.md) are more equitable rather than a manager-worker dynamic. They have multiple entry points controlled by the [Coroutines](Coroutine.md) themselves, requiring them to be history sensitive and use [Local](Local.md) [Static Variables](Static%20Variable.md) [^1]

> [!Trivia] Invocation
> The invocation of a [Coroutine](Coroutine.md) is called **Resume** rather than call due to it often starting at points other than its beginning

## References
[^1]: Concepts of Programming Languages, Ch. 9.13, p. 432
