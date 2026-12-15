---
tags: [map]
---

# Computer Organization

The machine a program runs on: processor and memory basics, the operating system and virtualization, processes, and the call stack. The order follows Operating Systems: Three Easy Pieces (Ch. 2 and 4), with the call stack from Sebesta's Concepts of Programming Languages (Ch. 10); several hardware notes are still empty drafts.

## Machine Basics

- [Machine Domain](../concepts/Machine%20Domain.md): storage of bits grouped into bytes and words, plus processors performing basic operations
- [Central Processing Unit](../concepts/Central%20Processing%20Unit.md): empty stub, no definition yet (draft)
- [Register](../concepts/Register.md): empty stub, no definition yet (draft)
- [Program Counter](../concepts/Program%20Counter.md): special register storing which program instruction is currently executing
- [Memory Address](../concepts/Memory%20Address.md): empty stub, no definition yet (draft)
- [Program](../concepts/Program.md): empty stub, no definition yet (draft)

## Operating Systems and Virtualization

- [Operating System](../concepts/Operating%20System.md): software letting programs run conveniently, share memory and use devices
- [Bare-metal System](../concepts/Bare-metal%20System.md): physical system that runs without an operating system (draft)
- [Virtualization](../concepts/Virtualization.md): turning a physical resource into a more general, easy-to-use virtual form

## Processes

- [Process](../concepts/Process.md): a running program, with its address space, registers and open files
- [Address Space](../concepts/Address%20Space.md): the memory a process can address and use
- [Time Sharing](../concepts/Time%20Sharing.md): OS cycles quickly between processes to give the illusion of parallelism

## The Call Stack

- [Call Stack](../concepts/Call%20Stack.md): memory of stack frames tracking active function calls and control flow
- [Stack Frame](../concepts/Stack%20Frame.md): temporary memory block allocated on the call stack for each function call
- [Stack Pointer](../concepts/Stack%20Pointer.md): register holding the memory address of the top of the call stack
- [Frame Pointer](../concepts/Frame%20Pointer.md): register holding a fixed memory address for the current stack frame
