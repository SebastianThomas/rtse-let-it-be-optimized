---
layout: reading
section: Stateful evaluation
kicker: "§2.2 · Fig. 3"
---

# reflect

```scala
def reflect(e: Expr): Value =
  val z = fresh()
  stBlock = stBlock :+ (z, e)
  VCode(EVar(z))
```

Append one right-hand side; return code for its fresh name
