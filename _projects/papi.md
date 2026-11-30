---
title: papi
kind: Products
order: 1
tags: [Rails]
summary: "Swagger, but better: semantic diff, review, comments, time travel and a mock server. <br><br>It brings value, and so do I."
links:
  - label: papidev.com
    url: https://papidev.com/
---

papi does the job Swagger does: it describes an HTTP API. Then it adds what Swagger never had.

**A schema fits on one line.** OpenAPI needs a dozen lines of nested JSON for an object. papi needs this:

```
{id:number,customer:Customer,tags?:[string]}
```

When a spec is that cheap to write, it can come first, before the code, and be agreed on.

**A change is a pull request.** It opens as a candidate against the current version, gets read, argued over and approved, and only then becomes a version of its own. The people who call the API get a say before anything is built.

**The diff reads schemas, not text.** Versions are compared side by side. A reordered object is no change at all, and a change that breaks a client is marked as one.

**Comments stay put.** They anchor to an endpoint, a response or a single line of a schema, and they survive the next version.

**Time travel.** Every published version stays as it was, so you can open the API as it stood at any point and see how it got here.

**The spec runs.** Every version, and every open candidate, is a mock server that answers real HTTP requests with examples built from the declared responses. The frontend can call the API on the day it is proposed.

OpenAPI goes in and comes out, so papi sits comfortably next to the tools that already read Swagger.
