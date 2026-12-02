---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · eval / lifting

```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ELift(e) => eval(e, ρ, v => lift(v, k))
  // other cases omitted ...
```
