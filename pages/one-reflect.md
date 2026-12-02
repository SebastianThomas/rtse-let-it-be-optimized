---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · reflect

```scala
def reflect(e: Expr, k: Value => Value): Value =
  val z = fresh()
  val VCode(t) = k(VCode(EVar(z)))
  VCode(ELet(z, e, t))
```
