---
layout: reading
class: evaluator-walk
section: Continuations
kicker: "§3.1–3.2"
transition: view-transition
clicks: 2
credits:
  - label: "Wei et al. (2026) · §§3.1–3.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=10
---

# Functional CPS Style · Tail Position

<div class="listing-language">Scala · 1-CPS</div>

```scala {all|3-4}
def reflect(e: Expr, k: Value => Value): Value =
  val x = fresh()
  val VCode(t) = k(VCode(EVar(x)))
  VCode(ELet(x, e, t))
```

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]"><strong>1-CPS</strong> · pass the continuation <code>k</code></li>
  <li v-if="$clicks >= 2" class="step-fade"><strong>2-CPS</strong> · two levels of continuation</li>
</ul>

<div v-if="$clicks >= 2" class="step-fade continuation-types">
<div class="shared-types">

```scala
type Ans   = Value
type MCont = Value => Ans
type Cont = (Value, MCont) => Ans
k: Cont
γ: MCont
```

</div>
</div>

<!--
- 1-CPS · reflect builds the ELet after k returns. The highlighted call is outside tail position. See also reify in eval and lift (§3.2).
- 2-CPS · pass the pending let construction in γ. The call to k is now in tail position.
- k · continue evaluation with a value and γ. γ · finish the scope with its result.
-->
