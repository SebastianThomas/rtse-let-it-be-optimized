---
layout: reading
class: prologue-trace
section: Stateful evaluation
kicker: Example
credits:
  - label: "Wei et al. (2026) · Fig. 3"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=7
  - label: "Instar artifact · WadlerFest.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/WadlerFest.scala#L83-L90
---

# Evaluator Trace

<dl class="stage-pairs focus-steps">
<dt v-click.fade="['+0', 1]"><strong>Source</strong><small>λ₂ · deferred sum</small></dt>
<dd v-click.fade="['+0', 1]">

```lambda2
10 +@2 20
```

</dd>
<dt v-click.fade="[1, 2]"><strong>reflect</strong><small>Scala · Expr → Value</small></dt>
<dd v-click.fade="[1, 2]">

```scala
val rhs = EBinOp("+", EVar("a"), EVar("b"), Sta)
stBlock = stBlock :+ ("sum", rhs)
VCode(EVar("sum"))
```

</dd>
<dt v-click.fade="[2, 3]"><strong>reify</strong><small>Scala · (⇒ Value) → Expr</small></dt>
<dd v-click.fade="[2, 3]">

```scala
ELet("a", ENum(10),
  ELet("b", ENum(20),
    ELet("sum", rhs, EVar("sum"))))
```

</dd>
<dt v-click.fade="3"><strong>Pretty-print</strong><small>λ₂ text</small></dt>
<dd v-click.fade="3">

```lambda2
let a = 10 in let b = 20 in let sum = (a + b) in sum
```

</dd>
</dl>

<!--
Seminar example based on the stateful evaluator in §2.2. The binary-operator case comes from the runnable artifact.

The two Scala types play different roles. Expr is the AST of a λ₂ expression. VCode(e) is an evaluator Value holding such an AST. Reflect takes an Expr, records a fresh binding for it in stBlock, and returns VCode of the fresh variable.

Reify takes a delayed computation, runs it with a fresh local block, extracts the result Expr from VCode, and wraps the accumulated bindings around it as ELet nodes. It then restores the outer block. The Scala constructor tree is the result of reify. The final row is a separate pretty-printing step, shown on one line.

This traces a variant of slide 12’s inner prologue sum with `+@2` in place of `+@1`, using illustrative fresh names. Lifting the literals first records a = 10 and b = 20. Reflect then records the addition a + b as a residual Sta node (rhs above). The pretty-printer writes the Sta addition as plain +. The complete calculator also adds applause.
-->
