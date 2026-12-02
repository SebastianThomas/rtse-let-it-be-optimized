---
layout: reading
section: Two-stage programming
kicker: "§2.1 · Fig. 2"
---

# Staged expressions

<div class="listing-language">Scala</div>

```scala {all|1-2,9,13-14}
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

<!--
All constructors retained. Stage annotations on application, conditional and binary operation. ELet in generated code represents a binding; dynamic operations can introduce those bindings automatically.
-->
