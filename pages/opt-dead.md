---
layout: reading
section: Optimization
kicker: "§8"
class: rule-listing
clicks: 2
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L102-L109
---

# Dead-code elimination

<div v-if="$clicks === 0 || $clicks >= 2" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def reflectDce(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case e if Opt("dce") && e.isPure =>
    val x = fresh()
    k(VCode(EVar(x)), σ, { case (VCode(body), σ1) =>
      if (!body.freeVar(x)) γ(VCode(body), σ1)
      else γ(VCode(ELet(x, e, body)), σ1)
    })(using c + (e -> x))
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/chorus-V03ResidualHelper.02.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/chorus-V03ResidualHelper.03.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 2" class="step-fade rule-reading">

After inlining, the chorus helper has no remaining calls.

2-CPS supplies the finished body to γ. An added purity and free-variable test decides whether to emit the let.

</div>

<!--
For the Short-mode segue, the chorus call has already been replaced with its arithmetic, so the helper is unused. DCE can drop the pure binding once γ receives the completed body.

Pinned TwoCPSOpt.scala at 8b105035, lines 102–109. V03ResidualHelper variants 01 → 02 isolate inlining with sharing; 02 → 03 isolates DCE. 
-->
