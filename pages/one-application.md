---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · eval / application

```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  // other cases omitted ...
```
