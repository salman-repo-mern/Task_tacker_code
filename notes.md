# Task Tracker – Design Notes

## 1. Database Schema

# Why SQLite?

- Zero configuration
- Lightweight file-based DB
- Perfect for local analytics

The Table Schema is:

`id` - type as TEXT(PrimaryKey)
`title`-  type as TEXT 
`description` -  type as TEXT 
`priority` -  type as TEXT
`status` - type as TEXT
`due_date` - type as TEXT 
`created_at` - type as TEXT

