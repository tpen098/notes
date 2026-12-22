---
aliases: [Time Switching]
tags: [computer-organization]
status: refined
date created: 2026-08-15T22:18:56
date modified: 2026-08-21T15:38:39
---

# Time Sharing

## Definition

[Time Sharing](Time%20Sharing.md) is a [CPU](Central%20Processing%20Unit.md) [Virtualization](Virtualization.md) technique wherein the [Operating System](Operating%20System.md) cycles between [Processes](Process.md) very quickly to provide the illusion of parallel execution. Each [Process](Process.md) is given the illusion that the entire [CPU](Central%20Processing%20Unit.md) is reserved for them. [^1]

| Process 1 | x   |     |     |     | x   |     |     |     |
| --------- | --- | --- | --- | --- | --- | --- | --- | --- |
| Process 2 |     | x   |     |     |     | x   |     |     |
| Process 3 |     |     | x   |     |     |     | x   |     |
| Process 4 |     |     |     | x   |     |     |     | x   |

## References

[^1]: Operating Systems - Three Easy Pieces, Ch. 4, pp. 1-2
