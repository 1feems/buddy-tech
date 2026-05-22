---
title: "Session 4 — Collections, Enums & Error Handling"
description: "How Rust stores lists of data, handles different states, and deals with things that can go wrong."
---

# Session 4 — Collections, Enums & Error Handling

**Recording:** https://drive.google.com/file/d/1lEWFvHlaUxhzTcLFQje7kCbM6dkQ6KeN/view?usp=sharing

---

## What this session covers

Learn how Rust stores groups of data, models different states, and handles missing values or errors safely. This lesson introduces collections like vectors and HashMaps, then connects them with enums, pattern matching, `Option`, and `Result` for more reliable program design.

## Topics

- `String` vs `&str` — when to own a string and when to borrow one
- `Vec<T>` — a list that can grow and shrink
- `HashMap` — a lookup table: give it a key, get back a value
- Enums — a type that can be one of several named states
- `Option` — a value that might or might not be there
- `Result` — a value that either worked or failed, with a reason

## Goal

Use a `HashMap` to track wallet balances, use an enum to label transaction types, and use `Option` and `Result` to handle missing data and errors without crashing.

---

## Pages

- [Lesson notes →](./lesson)
- [Exercises →](./exercise)
