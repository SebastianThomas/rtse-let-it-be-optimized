---
layout: reading
section: Stateful evaluation
kicker: "§2.2 · Fig. 3"
---

# lift

```scala
def lift(v: Value): Value = v match
  case VNum(i) => reflect(ENum(i))
  case VBool(b) => reflect(EBool(b))
  case VClo(x, body, ρ) =>
    val y = fresh()
    val t = reify:
      eval(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, t))
```

Closure → fresh parameter + reified body
