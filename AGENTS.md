# Project Architecture

- Public review lists use a read-only projection; owner-only table reads protect account identifiers while keeping homepage reviews visible.