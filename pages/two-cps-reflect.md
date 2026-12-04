---
layout: reading
class: evaluator-walk collapsed-walk
section: Continuations
kicker: "§3.1 → §3.2"
clicks: 1
credits:
  - label: "Wei et al. (2026) · §§3.1–3.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=10
---

# From 1-CPS to 2-CPS

<div class="listing-language">Scala</div>

````md magic-move
```scala
def reflect(e: Expr, k: Value => Value): Value =
  val x = fresh()
  val VCode(t) = k(VCode(EVar(x)))
  VCode(ELet(x, e, t))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val x = fresh()
  k(VCode(EVar(x)), { case VCode(t) =>
    γ(VCode(ELet(x, e, t)))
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
First of four transformation slides, one per function. Click by semantic change.

Captions formerly shown below the code, one per click:
1. 1-CPS · build the let after k returns
2. 2-CPS · pass let construction to k as its meta-continuation

REVISIT: the captions were moved here on 25.11.2026 together with the function and type list. Decide whether any of them should return to the slide.
-->
