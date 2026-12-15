---
aliases: [Database Applications]
tags: [database]
status: refined
date created: Friday, August 21st 2026, 9:05:52 pm
date modified: Friday, August 21st 2026, 9:16:17 pm
---

# Database Application

## Definition

A [Database Application](Database%20Application.md) is an application that uses [Databases](Database.md) as their back-end. [^1]

## Architecture

A [Database Application](Database%20Application.md) can be partitioned into two or three parts. [^1]

### Two-Tier Architecture

Used by earlier generation [Database Applications](Database%20Application.md) where the applications reside at the client machine and invokes [Database-Management System](Database-Management%20System.md) functionalities at the server machine through [Query Language](Query%20Language.md) statements. [^1]

```mermaid

flowchart LR
	subgraph client
		user --- application
	end
	
	application -- network --- database	
	
	subgraph server
		database
	end
```

### Three-Tier Architecture

Use by modern [Database Applications](Database%20Application.md) where the client machine acts as a front end and doesn't contain any direct [Queries](Query.md). Examples of this include web browsers and mobile applications. The front end communicates with an application server. This server then communicates with a [Database-Management System](Database-Management%20System.md) to access data. The application server contains the business logic for better security and performance. [^1]

```mermaid

flowchart TD
	subgraph client
		user --- app1[application client]
	end
	
	
	subgraph server
		app2[application server] --- database
	end
	
	app1 -- network --- app2	
```

## References
[^1]: Database System Concepts, Ch. 1.7, p. 23
