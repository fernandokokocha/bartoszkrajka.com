---
title: papi
kind: Products
order: 1
tags: [Rails]
summary: API spec done right. Design, review and version your API in one place.
links:
  - label: papi.mikrus.dev
    url: https://papi.mikrus.dev/
  - label: Blog
    url: https://papi.mikrus.dev/blog
---

papi does the job OpenAPI does: it describes an HTTP API. It adds what OpenAPI never had: a review workflow, a diff that understands schemas, comments that survive the next version, and a mock server that answers real requests.

A schema is one line, in a grammar you can read out loud:

```
{id:number,customer:Customer,tags?:[string]}
```

A spec change is a pull request. It opens as a candidate against the current version, gets read, argued over and approved, and only then merges into a version of its own.
