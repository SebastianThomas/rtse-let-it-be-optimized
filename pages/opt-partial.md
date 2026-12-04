---
layout: reading
section: Optimization
kicker: "§10"
optional: true
class: rule-listing
clicks: 4
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L165-L187
---

# Partially static arithmetic

<div v-if="$clicks === 0 || $clicks >= 4" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def reflectPS(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case OptimizableRingExpr(optExpr) if Opt("ps") => renormalize(optExpr, σ, k, γ)
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-language">Scala</div>

```scala
object OptimizableRingExpr:
  def unapply(e: Expr)(using c: Cache): Option[Expr] =
    e match
      case EBinOp("+", _, _, _) | EBinOp("*", _, _, _) =>
        val normalized =
          cd(using freeRingCode, AddMulRingExpr, AddMulRingCoproduct)(evalRingPS(e))
        if e.equivalent(normalized) then None else Some(normalized)
      case _ => None
```

</div>

<div v-if="$clicks === 2" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def evalRingPS(expr: Expr)(using c: Cache): RingNF =
  expr match
    case EBinOp("+", e1, e2, _) => evalRingPS(e1) ⊕ evalRingPS(e2)
    case EBinOp("*", e1, e2, _) => evalRingPS(e1) ⊗ evalRingPS(e2)
    case EVar(x) if c.inv.contains(x) && c.inv(x).isPure => evalRingPS(c.inv(x))
    case ENum(i) => sta(i)
    case e => dyn(e)
```

</div>

<div v-if="$clicks === 3" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/V05CollectedTimings.before.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/V05CollectedTimings.after.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 4" class="step-fade rule-reading">

Collect fixed timings while retaining a term for applause.

Added ring normalization and equivalence check · renormalize only a changed expression.

</div>

<!--
Pinned TwoCPSOpt.scala at 8b105035, lines 186–187, 176–184, 165–171. 
-->
