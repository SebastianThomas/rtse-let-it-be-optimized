---
layout: reading
section: Optimization
kicker: "§7"
optional: true
class: rule-listing
clicks: 3
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L87-L100
---

# Constant folding

<div v-if="$clicks === 0 || $clicks >= 3" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def reflectSimp(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case EBinOp(op, StaticConst(v1), StaticConst(v2), _) if Opt("rewriting") && !Opt("ps") =>
    evalPrim(op, v1, v2) match
      case VNum(i) => reflect(ENum(i), σ, k, γ)
      case VBool(b) => reflect(EBool(b), σ, k, γ)
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-language">Scala</div>

```scala
object StaticConst:
  def unapply(e: Expr)(using c: Cache): Option[Value] =
    e match
      case ENum(i) => Some(VNum(i))
      case EBool(b) => Some(VBool(b))
      case EVar(x) if c.inv.contains(x) => StaticConst.unapply(c.inv(x))
      case _ => None
```

</div>

<div v-if="$clicks === 2" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/V01Script.before.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/V01Script.after.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 3" class="step-fade rule-reading">

Deferred prologue · `10 +@2 20` → 30 during generation.

Added primitive evaluation · recover constants directly or through the inverse cache.

</div>

<!--
Pinned TwoCPSOpt.scala at 8b105035, lines 95–100, 87–93. This variant asks to emit the prologue sum. The generator on slide 12 explicitly evaluates that sum with `+@1`. The optional rewrite recovers the same constant in the deferred variant.
-->
