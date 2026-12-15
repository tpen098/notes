---
aliases: [Storage Managers, Storage Manager Module, Storage Manager Modules]
tags: [database]
status: refined
date created: Friday, August 21st 2026, 8:55:51 pm
date modified: Friday, August 21st 2026, 9:58:17 pm
---

# Storage Manager

## Definition

The [Storage Manager](Storage%20Manager.md) is the component of the [Database Engine](Database%20Engine.md) that provides the interface between the low-level data stored in the [Database](Database.md) and the application programs, and the [Queries](Query.md) submitted to the [Database-Management System](Database-Management%20System.md). It is responsible for the interaction with the file manager by translating [Data-Manipulation Language](Data-Manipulation%20Language.md) statements into low-level file system commands. [^1]

## Components

### Authorization and Integrity Manager

This tests for the satisfaction of integrity constraints and checks the authority of users to access data. [^1]

### File Manager

This manages the allocation of space on disk storage and the data structures used to represent information stored on disk. [^1]

### Buffer Manager

This is responsible for fetching data from disk storage into main memory, and deciding what data to cache in main memory. It enables the database to handle data sizes that are much larger than the size of main memory. [^1]

### Transaction Manager

![Transaction Management > Definition](Transaction%20Management.md#Definition)

## Data Structures

### Data Files

Stores the [Database](Database.md) itself. [^1]

### Data Dictionary

This stores metadata about the structure of the [Database](Database.md), in particular the [Database Schema](Schema.md). [^1]

### Indices

Indices provide fast access to data items; an index provides [pointers](Pointer.md) to the data items that hold a particular value. [^1]

## References
[^1]: Database System Concepts, Ch. 1.6.1, p. 19
