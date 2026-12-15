---
aliases: [Relational Data Models, Relational Model, Relational Models, Relational Data, Relation, Relations]
tags: [database]
status: refined
date created: Friday, August 21st 2026, 5:18:36 pm
date modified: Friday, August 21st 2026, 5:56:14 pm
---

# Relational Data Model

## Definition

A [Relational Data Model](Relational%20Data%20Model.md) is a [Record-Based Model](Record-Based%20Model.md) that uses a collection of tables called [Relations](Relational%20Data%20Model.md) to represent both data and relationships among these data. Each [Relation](Relational%20Data%20Model.md) consists of multiple columns, each with a unique name. [^1]

## Example

 The following is an example of a [Relation](Relational%20Data%20Model.md) for Instructors (adapted from Figure 1.1). [^2]

| ID   | name     | department_name | salary |
| ---- | -------- | --------------- | ------ |
| 22222 | Einstein | Physics         | 95000  |
| 12121 | Wu       | Finance         | 90000  |
| 32343 | El Said  | History         | 60000  |

Here is another example of a [Relation](Relational%20Data%20Model.md) for Departments

| department_name  | building | budget  |
| ---------------- | -------- | ------- |
| Computer Science | Taylor   | 100000  |
| Biology          | Watson   | 90000   |
| Finance          | Painter  | 120000  |

Notice that the two [Relations](Relational%20Data%20Model.md) have a common column `department_name` that relates the two [Relations](Relational%20Data%20Model.md) or table.

## References

[^1]: Database System Concepts, Ch. 1.3.1, p. 8
[^2]: Database System Concepts, Ch. 1.3.2, pp. 9-10
