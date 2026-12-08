---
layout: reading
class: evaluator-walk wadlerfest-walk
section: Stateful evaluation
kicker: "§2.2 · WadlerFest.scala"
credits:
  - label: "Wei et al. (2026) · Fig. 4"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=8
  - label: "Instar artifact · WadlerFest.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/WadlerFest.scala#L83-L90
---

# WadlerFest evaluator

<div class="listing-language">Scala</div>

<div class="wadlerfest-staged">

```scala {4-5}
def reflect(e: Expr): Value = ...
def reify(f: => Value): Expr = ...
def lift(v: Value): Value = ...
def eval(e: Expr, ρ: Env): Value = e match
  ...
```

<div class="listing-pair wadlerfest-pairs">
<div v-click="'+0'">

```scala
  case EBinOp(op, e1, e2, Sta) =>
    val v1 = eval(e1, ρ)
    val v2 = eval(e2, ρ)
    evalPrim(op, v1, v2)
```

</div>
<div v-click="'+0'">

```scala
  case EBinOp(op, e1, e2, Dyn) =>
    val VCode(x1) = eval(e1, ρ)
    val VCode(x2) = eval(e2, ρ)
    reflect(EBinOp(op, x1, x2, Sta))
```

</div>
<div v-click="1">

```scala
  case EApp(e1, e2, Sta) =>
    val VClo(x, body, ρf) = eval(e1, ρ)
    eval(body, ρf + (x -> eval(e2, ρ)))
```

</div>
<div v-click="1">

```scala
  case EApp(e1, e2, Dyn) =>
    val VCode(x1) = eval(e1, ρ)
    val VCode(x2) = eval(e2, ρ)
    reflect(EApp(x1, x2, Sta))
```

</div>
<div v-click="2">

```scala
  case ECond(e1, e2, e3, Sta) =>
    val VBool(b) = eval(e1, ρ)
    if b then eval(e2, ρ) else eval(e3, ρ)
```

</div>
<div v-click="2">

```scala
  case ECond(e1, e2, e3, Dyn) =>
    val VCode(x1) = eval(e1, ρ)
    val x2 = reify { eval(e2, ρ) }
    val x3 = reify { eval(e3, ρ) }
    reflect(ECond(x1, x2, x3, Sta))
```

</div>
</div>
</div>

<!--
- BinOp · Sta computes with evalPrim. Dyn emits a binding for a binary operation that will run later. Connect this to the prologue’s addition.
- App · Sta executes the closure. Dyn emits a call.
- Cond · Sta evaluates the chosen branch. Dyn reifies both branches and emits the conditional.

The binary-operator cases come from src/main/scala/WadlerFest.scala lines 83–90 at revision 8b105035216df225ce76471bdacf02ecf3a45155. Fig. 4 supplies the application and conditional cases. The presentation groups them in teaching order and writes out the stage-one constructors.
-->
