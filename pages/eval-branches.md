---
layout: reading
section: Stateful evaluation
kicker: "§2.2 · Fig. 4 · 2 / 2"
---

# eval · lifting, running and branching

```scala
case ELift(e) => lift(eval(e, ρ))
case ERun(e) => eval(reify { eval(e, ρ) }, Map())
case ELet(x, rhs, e) => eval(e, ρ + (x -> eval(rhs, ρ)))
case ECond(e1, e2, e3, Sta) =>
  val VBool(b) = eval(e1, ρ)
  if b then eval(e2, ρ) else eval(e3, ρ)
case ECond(e1, e2, e3, Dyn) =>
  val VCode(x1) = eval(e1, ρ)
  val x2 = reify { eval(e2, ρ) }
  val x3 = reify { eval(e3, ρ) }
  reflect(ECond1(x1, x2, x3))
```

`evalTop(e: Expr): Value` · assemble outer bindings around the result
