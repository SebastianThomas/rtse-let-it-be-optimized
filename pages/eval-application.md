---
layout: reading
section: Stateful evaluation
kicker: "§2.2 · Fig. 4 · 1 / 2"
---

# eval · values and application

```scala
def eval(e: Expr, ρ: Env): Value = e match
  case ENum(i) => VNum(i)
  case EBool(b) => VBool(b)
  case EVar(x) => ρ(x)
  case ELam(x, e) => VClo(x, e, ρ)
  case EApp(e1, e2, Sta) =>
    val VClo(x, body, ρf) = eval(e1, ρ)
    eval(body, ρf + (x -> eval(e2, ρ)))
  case EApp(e1, e2, Dyn) =>
    val VCode(x1) = eval(e1, ρ)
    val VCode(x2) = eval(e2, ρ)
    reflect(EApp1(x1, x2))
```
