---
layout: reading
class: evaluator-walk collapsed-walk
section: Continuations
kicker: "§3.1 → §3.2"
clicks: 1
credits:
  - label: "Wei et al. (2026) · §§3.1–3.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=10
  - label: "Instar artifact · TwoCPS.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPS.scala#L25
---

# From 1-CPS to 2-CPS

<div class="listing-language">Scala</div>

````md magic-move
```scala {3-9}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(v: Value, k: Value => Value): Value = v match
  case VNum(i) => reflect(ENum(i), k)
  case VBool(b) => reflect(EBool(b), k)
  case VClo(x, body, ρ) =>
    val y = fresh()
    val e = reify(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, e), k)
```
```scala {3-10}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = v match
  case VNum(i) => reflect(ENum(i), k, γ)
  case VBool(b) => reflect(EBool(b), k, γ)
  case VClo(x, body, ρ) =>
    val y = fresh()
    reify(body, ρ + (x -> VCode(EVar(y))), { case VCode(e) =>
      reflect(ELam(y, e), k, γ)
    })
```
````

<aside class="types-box shared-types" aria-label="Continuation types">

```scala
type Ans   = Value
type MCont = Value => Ans
type Cont = (Value, MCont) => Ans
k: Cont
γ: MCont
```

</aside>

<!--
One click changes the whole function: both atomic cases and the closure case move to 2-CPS together. The 2-CPS lift is curried, lift(k)(v, γ), as in the pinned artifact (TwoCPS.scala line 25), so eval can later pass lift(k) as a continuation.

Captions formerly shown below the code, one per click:
1. 1-CPS · direct-style reification of a closure
2. 2-CPS · receive the reified body and reflect the lambda in one callback

REVISIT: the captions were moved here on 25.11.2026 together with the function and type list. Decide whether any of them should return to the slide.
-->
