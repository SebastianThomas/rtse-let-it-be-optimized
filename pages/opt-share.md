---
layout: reading
section: Optimization
kicker: "§6"
class: rule-listing
credits:
  - label: "Instar artifact · TwoCPSOpt.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPSOpt.scala#L77-L84
---

# Common Subexpression Elimination (CSE)

<div class="listing-language">Scala</div>

```scala {2-3}
def reflectCse(σ: Store, k: Cont, γ: MCont)(using c: Cache): Expr ⇀ (Value, Store) =
  case CachedExpr(x) if Opt("cse") =>
    k(VCode(x), σ, γ)
```

<div v-click="1">

```scala {3-4}
object CachedExpr:
  def unapply(e: Expr)(using c: Cache): Option[EVar] =
    if (e.isPure && c.contains(e)) Some(EVar(c(e)))
    else None
```

</div>

<div v-click="2">

<div class="listing-language">λ₂<span class="listing-context">residual diff</span></div>

```diff
  x1 = 60 + applause
- x2 = 60 + applause
- x3 = x1 + x2
+ x2 = x1 + x1
```

</div>

<!--
CSE (common subexpression elimination) uses the forward lookup from slide 28. For a pure expression already in the cache, reuse its bound name.

Read `using c: Cache` as “use the cache already in scope.” `e.isPure` classifies the residual expression by its AST shape. Arithmetic qualifies. Calls and mutable reference operations are treated as potentially effectful. `c.contains(e)` checks whether the same expression tree is already a key in the forward map. On a hit, `c(e)` retrieves the bound name. If either test fails, `CachedExpr` returns `None` and the evaluator can try the next rule.

The diff shows only the changed bindings from the companion’s V02Composition output. `applause` is the display name for the parameter `x0`. CSE reuses `x1` for the second chorus, so the final addition now takes the next fresh name `x2`.

Pinned TwoCPSOpt.scala at 8b105035, lines 82–84, 77–80.
-->
