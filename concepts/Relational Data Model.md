---
aliases: [Relational Data Models, Relational Model, Relational Models, Relational Data, Relation, Relations]
tags: [database]
date created: Friday, August 21st 2026, 5:18:36 pm
date modified: Friday, August 21st 2026, 5:56:14 pm
---

# Relational Data Model

## Definition

A [Relational Data Model](Relational%20Data%20Model.md) is a [Record-Based Model](Record-Based%20Model.md) that uses a collection of tables called [Relations](Relational%20Data%20Model.md) to represent both data and relationships among these data. Each [Relation](Relational%20Data%20Model.md) consists of multiple columns, each with a unique name. [^1]

## Example

 The following is an example of a [Relation](Relational%20Data%20Model.md) for Instructors.

| ID   | name     | department_name | salary |
| ---- | -------- | --------------- | ------ |
| 2222 | Einstein | Physics         | 95000  |
| 1211 | Wu       | Finance         | 90000  |
| 3231 | El Said  | History         | 60000  |

Here is another example of a [Relation](Relational%20Data%20Model.md) for Departments

| department_name  | building | budget  |
| ---------------- | -------- | ------- |
| Computer Science | Taylor   | 100000  |
| Biology          | Watson   | 90000   |
| Finance          | Packard  | 1200000 |

Notice that the two [Relations](Relational%20Data%20Model.md) have a common column `department_name` that relates the two [Relations](Relational%20Data%20Model.md) or table.

## References

[^1]: Database System Concepts, p. 8
