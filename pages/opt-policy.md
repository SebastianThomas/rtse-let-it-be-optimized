---
layout: reading
section: Optimization
kicker: "§9"
optional: true
class: rule-listing
clicks: 2
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L132-L135
---

# Known conditions

<div v-if="$clicks === 0 || $clicks >= 2" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def reflectCondSimp(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case ECond(StaticConst(VBool(b)), e2, e3, _) if Opt("simp-cond") =>
    if b then renormalize(e2, σ, k, γ)
    else renormalize(e3, σ, k, γ)
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/V04Encore.before.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/V04Encore.after.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 2" class="step-fade rule-reading">

Encore policy known during generation · audience choice still dynamic.

Added branch-selection rule · reuse constant lookup and renormalize the selected branch.

</div>

<!--
Pinned TwoCPSOpt.scala at 8b105035, lines 132–135. 
-->
