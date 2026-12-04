---
layout: reading
section: λ₂
chapterJump: true
kicker: "§2.1"
credits:
  - label: "Wei et al. (2026) · Fig. 2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=6
---

# λ₂ Expressions

<div class="listing-language">Scala</div>

<div class="expression-listing" :class="{ 'stage-pending': $clicks === 0, 'stage-arguments-pending': $clicks < 2 }">

```scala {4-7,12,14|1-2|1-2,9,13-14}
enum Stage:
  case Sta, Dyn

enum Expr:
  case ENum(i: Int)
  case EBool(b: Boolean)
  case EVar(name: String)
  case ELam(x: String, body: Expr)
  case EApp(e1 : Expr, e2 : Expr, st: Stage)
  case ELift(e: Expr)
  case ERun(e: Expr)
  case ELet(x: String, rhs: Expr, body: Expr)
  case ECond(e1 : Expr, e2 : Expr, e3 : Expr, st: Stage)
  case EBinOp(op: String, e1 : Expr, e2 : Expr, st: Stage)
```

</div>

<!--
Start with the expression shapes alone. Reveal the Stage enum first, then introduce the stage argument on application, conditional and binary operation. ELet in generated code represents a binding; dynamic operations can introduce those bindings automatically.

ELift · turn a current-stage value into code for a later stage.
-->
