---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · lift

```scala
def lift(v: Value, k: Value => Value): Value = v match
  case VNum(i) => reflect(ENum(i), k)
  case VBool(b) => reflect(EBool(b), k)
  case VClo(x, body, ρ) =>
    val y = fresh()
    val e = reify(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, e), k)
```
