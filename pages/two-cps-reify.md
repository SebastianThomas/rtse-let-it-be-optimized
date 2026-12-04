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
```scala {2-4}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env): Expr =
  val VCode(t) = eval(e, ρ, x => x)
  t
```
```scala {2-3}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans =
  eval(e, ρ, (x, γ1) => γ1(x), γ)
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
Converted functions stay at the top as their first line followed by = ...

Captions formerly shown below the code, one per click:
1. 1-CPS · extract the returned code
2. 2-CPS · forward the result to the supplied γ

REVISIT: the captions were moved here on 25.11.2026 together with the function and type list. Decide whether any of them should return to the slide.
-->
