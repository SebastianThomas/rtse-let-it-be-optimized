---
layout: reading
section: Optimization
kicker: "§11"
optional: true
class: rule-listing
clicks: 4
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L190-L239
---

# Code motion

<div v-if="$clicks === 0 || $clicks >= 4" class="step-fade">

<div class="listing-language">Scala</div>

```scala
        if (Opt("lam-hoist"))
          hoist(t, σ2, { case (VCode(t1), σ3, γ1) =>
            reflect(ELam(y, t1), σ3, (v, σ3, γ1) => γ1(v, σ3), γ1)
          }, { case (VCode(t1), σ3) =>
            renormalize(t1, σ3, k, γ)
          })(using BiMap((EVar(y) -> y)))
        else
          reflect(ELam(y, t), σ2, k, γ)
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def hoistable(e: Expr)(using c: Cache): Boolean =
  e.isPure && e.freeVar.intersect(c.allVals).isEmpty
```

</div>

<div v-if="$clicks === 2" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def hoist(e: Expr, σ: Store, k: Cont, γ: MCont)(using c: Cache): (Value, Store) =
  e match
    case ELet(x, rhs, body) if hoistable(rhs) =>
      hoist(body, σ, k, { case (VCode(body1), σ1) =>
        γ(VCode(ELet(x, rhs, body1)), σ1)
      })(using c + (rhs -> x))
    case ELet(x, rhs, body) =>
      hoist(body, σ, { case (VCode(body1), σ1, γ1) =>
        k(VCode(ELet(x, rhs, body1)), σ1, γ1)
      }, γ)(using c + (rhs -> x))
    case _ => k(VCode(e), σ, γ)
```

</div>

<div v-if="$clicks === 3" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/V06HoistedHelper.before.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/V06HoistedHelper.after.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 4" class="step-fade rule-reading">

Lift an independent helper outside the audience-dependent calculator.

Added purity and dependency tests · k rebuilds local bindings, γ rebuilds movable bindings outside the lambda.

</div>

<!--
Pinned TwoCPSOpt.scala at 8b105035, lines 232–239, 190–191, 194–204. 
-->
