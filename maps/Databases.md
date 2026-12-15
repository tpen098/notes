---
tags: [map]
---

# Databases

Database systems, data models, schemas, database languages, the database engine and transactions, relational keys, and entity-relationship modelling. The order follows Database System Concepts (7th ed.), Ch. 1, 2 and 6.

## Databases and Data Models

- [Database](../concepts/Database.md): collection of data with information relevant to an enterprise or system
- [Database-Management System](../concepts/Database-Management%20System.md): interrelated data plus a set of programs to access it
- [Data Model](../concepts/Data%20Model.md): conceptual tools for describing data, relationships, semantics and consistency constraints
- [Record-Based Model](../concepts/Record-Based%20Model.md): data model built from fixed-format records of several types
- [Relational Data Model](../concepts/Relational%20Data%20Model.md): record-based model using tables called relations for data and relationships
- [Entity-Relationship Data Model](../concepts/Entity-Relationship%20Data%20Model.md): data model of entities and the relationships among them
- [Semi-Structured Data Model](../concepts/Semi-Structured%20Data%20Model.md): data model where items of one type may have different attributes
- [Object-Based Data Model](../concepts/Object-Based%20Data%20Model.md): relational model extended with richer types and object orientation
- [Physical Data Independence](../concepts/Physical%20Data%20Independence.md): applications are unaffected by changes to the physical storage level

## Schemas and Instances

- [Schema](../concepts/Schema.md): overall design of the database, like variable declarations in a program
- [Instance](../concepts/Instance.md): information stored in the database at a particular moment
- [Physical Schema](../concepts/Physical%20Schema.md): schema at the physical level, hidden beneath the logical schema
- [Logical Schema](../concepts/Logical%20Schema.md): schema describing the database at the logical level
- [Subschema](../concepts/Subschema.md): one of several schemas at the view level

## Database Languages

- [Data-Definition Language](../concepts/Data-Definition%20Language.md): language for specifying the database schema and properties of the data
- [Data Storage and Definition Language](../concepts/Data%20Storage%20and%20Definition%20Language.md): special DDL defining schema implementation details normally hidden from users
- [Data-Manipulation Language](../concepts/Data-Manipulation%20Language.md): language for expressing queries and modifications of data
- [Query](../concepts/Query.md): statement requesting the retrieval of information
- [Query Language](../concepts/Query%20Language.md): the part of a DML used for information retrieval
- [Procedural Data-Manipulation Language](../concepts/Procedural%20Data-Manipulation%20Language.md): DML where users specify what data is needed and how to get it
- [Nonprocedural Data-Manipulation Language](../concepts/Nonprocedural%20Data-Manipulation%20Language.md): DML where users specify what data is needed, not how

## Database Engine, Transactions and Users

- [Database Engine](../concepts/Database%20Engine.md): DBMS core split into storage manager, query processor and transaction management
- [Storage Manager](../concepts/Storage%20Manager.md): engine component interfacing stored low-level data with application programs and queries
- [Query Processor](../concepts/Query%20Processor.md): engine component that interprets, compiles and evaluates DDL and DML
- [Transaction](../concepts/Transaction.md): operations performing one logical function; a unit of atomicity and consistency
- [Atomicity](../concepts/Atomicity.md): all-or-none requirement: a transaction is applied completely or not at all
- [Consistency](../concepts/Consistency.md): a transaction preserves the database's consistency constraints
- [Durability](../concepts/Durability.md): committed transaction changes persist despite system failures
- [Transaction Management](../concepts/Transaction%20Management.md): engine module that handles transactions
- [Database Application](../concepts/Database%20Application.md): application that uses databases as its back end
- [Database User](../concepts/Database%20User.md): kinds of users: naive users, application programmers, sophisticated and specialized users
- [Database Administrator](../concepts/Database%20Administrator.md): person with central control over the data and programs accessing it

## Relational Keys

- [Superkey](../concepts/Superkey.md): set of attributes that uniquely identifies a tuple in a relation
- [Candidate Key](../concepts/Candidate%20Key.md): minimal superkey: no proper subset is still a superkey
- [Primary Key](../concepts/Primary%20Key.md): candidate key chosen by the designer as the main identifier of tuples
- [Foreign Key](../concepts/Foreign%20Key.md): attributes whose values must appear as primary-key values in the referenced relation

## Entity-Relationship Model

- [Database Redundancy](../concepts/Database%20Redundancy.md): repetition of information in a schema, risking inconsistent copies
- [Database Incompleteness](../concepts/Database%20Incompleteness.md): schema design that makes some aspects of the system hard to model
- [Entity](../concepts/Entity.md): distinctly identifiable item, represented by a set of attributes
- [Entity Set](../concepts/Entity%20Set.md): set of entities of the same type sharing the same attributes
- [Entity Extension](../concepts/Entity%20Extension.md): actual collection of entities that belong to an entity set
- [Attribute](../concepts/Attribute.md): descriptive property of each member of an entity set, with a domain
- [Relationship](../concepts/Relationship.md): association among entities
- [Relationship Set](../concepts/Relationship%20Set.md): set of relationships of the same type
- [Relationship Instance](../concepts/Relationship%20Instance.md): one association between named entities in an E-R schema
- [Descriptive Attribute](../concepts/Descriptive%20Attribute.md): attribute of a relationship set rather than an entity set
- [Relationship Set Degree](../concepts/Relationship%20Set%20Degree.md): number of entity sets participating in a relationship set
- [Binary Relationship Set](../concepts/Binary%20Relationship%20Set.md): relationship set involving exactly two entity sets
- [Ternary Relationship Set](../concepts/Ternary%20Relationship%20Set.md): relationship set involving exactly three entity sets
- [Simple Attribute](../concepts/Simple%20Attribute.md): attribute not divisible into subparts
- [Composite Attribute](../concepts/Composite%20Attribute.md): attribute divisible into subpart attributes, e.g. a name
- [Single-Valued Attribute](../concepts/Single-Valued%20Attribute.md): attribute with a single value for a given entity
- [Multivalued Attribute](../concepts/Multivalued%20Attribute.md): attribute that can hold several values for one entity
- [Derived Attribute](../concepts/Derived%20Attribute.md): attribute whose value can be computed from other attributes

## Mapping Cardinalities and Weak Entity Sets

- [Mapping Cardinality](../concepts/Mapping%20Cardinality.md): number of entities another entity can be associated with via a relationship
- [One-to-one Mapping Cardinality](../concepts/One-to-one%20Mapping%20Cardinality.md): each entity in $A$ and in $B$ relates to at most one other
- [One-to-many Mapping Cardinality](../concepts/One-to-many%20Mapping%20Cardinality.md): an $A$ entity relates to many $B$ entities; each $B$ to one $A$ at most
- [Many-to-one Mapping Cardinality](../concepts/Many-to-one%20Mapping%20Cardinality.md): each $A$ entity relates to at most one $B$; a $B$ to many $A$
- [Many-to-many Mapping Cardinality](../concepts/Many-to-many%20Mapping%20Cardinality.md): entities on both sides may relate to any number of entities
- [Total Participation](../concepts/Total%20Participation.md): total participation: every entity of the set takes part in the relationship
- [Partial Participation](../concepts/Partial%20Participation.md): partial participation: some entities may take part in no relationship
- [Weak Entity Set](../concepts/Weak%20Entity%20Set.md): entity set whose existence depends on an identifying entity set
- [Strong Entity Set](../concepts/Strong%20Entity%20Set.md): entity set that is not weak
- [Identifying Entity Set](../concepts/Identifying%20Entity%20Set.md): entity set that owns a weak entity set
- [Identifying Relationship](../concepts/Identifying%20Relationship.md): relationship linking a weak entity set to its identifying entity set
- [Discriminator Attribute](../concepts/Discriminator%20Attribute.md): weak entity attributes that, with the owner's key, identify a weak entity
