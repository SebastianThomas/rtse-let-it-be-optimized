---
layout: reading
section: Optimization
kicker: "§9"
optional: true
class: rule-listing
clicks: 4
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L111-L129
---

# Inlining

<div v-if="$clicks === 0 || $clicks >= 4" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def reflectInline(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case EApp(StaticLam(ELam(x, body)), arg, _) if Opt("fun-inline") =>
    renormalize(body.subst(x, arg), σ, k, γ)
```

</div>

<div v-if="$clicks === 1" class="step-fade">

<div class="listing-language">Scala</div>

```scala
object StaticLam:
  def unapply(e: Expr)(using c: Cache): Option[ELam] =
    e match
      case e@ELam(_, _) => Some(e)
      case EVar(f) if c.inv.contains(f) => StaticLam.unapply(c.inv(f))
      case _ => None
```

</div>

<div v-if="$clicks === 2" class="step-fade">

<div class="listing-language">Scala</div>

```scala
def renormalize(e: Expr, σ: Store, k: Cont, γ: MCont)(using c: Cache): (Value, Store) = e match
  case ELet(x, rhs, body) =>
    reflect(rhs, σ, { case (VCode(t), σ1, γ1) =>
      renormalize(body.subst(x, t), σ1, k, γ1)
    }, γ)
  case _ => k(VCode(e), σ, γ)
```

</div>

<div v-if="$clicks === 3" class="step-fade">

<div class="listing-pair">
<div>

<div class="listing-language">λ₂<span class="listing-context">before</span></div>

<<< @/snippets/theatre/chorus-V03ResidualHelper.01.txt lambda2

</div>
<div>

<div class="listing-language">λ₂<span class="listing-context">after</span></div>

<<< @/snippets/theatre/chorus-V03ResidualHelper.02.txt lambda2

</div>
</div>

</div>

<div v-if="$clicks >= 4" class="step-fade rule-reading">

Chorus helper · substitute the applause argument into its body.

Added β-inlining rule · replay residual lets through reflect to restore ANF and expose sharing.

</div>

<!--
Pinned TwoCPSOpt.scala at 8b105035, lines 127–129, 111–116, 119–124. V03ResidualHelper variants 01 → 02 isolate inlining with sharing; 02 → 03 isolates DCE. 
-->
