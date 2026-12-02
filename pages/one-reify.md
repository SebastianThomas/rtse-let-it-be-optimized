---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · reify

```scala
def reify(e: Expr, ρ: Env): Expr =
  val VCode(t) = eval(e, ρ, v => v)
  t
```
