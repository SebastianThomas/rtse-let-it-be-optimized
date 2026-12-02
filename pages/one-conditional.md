---
layout: reading
section: Continuations
kicker: "§3.1 · printed listing"
---

# 1-CPS · eval / conditional

```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
