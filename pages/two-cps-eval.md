---
layout: reading
class: evaluator-walk collapsed-walk
section: Continuations
kicker: "§3.1 → §3.2"
clicks: 5
credits:
  - label: "Wei et al. (2026) · §§3.1–3.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=10
  - label: "Instar artifact · TwoCPS.scala"
    url: https://github.com/instar-lang/instar-lang/blob/8b105035216df225ce76471bdacf02ecf3a45155/src/main/scala/TwoCPS.scala#L25
---

# From 1-CPS to 2-CPS

<div class="listing-language">Scala</div>

````md magic-move
```scala {4-10}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  ...
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  ...
```
```scala {4-11}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  ...
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case (VCode(x2), γ2) =>
        reflect(EApp1(x1, x2), k, γ2)
      }, γ1) }, γ)
  ...
```
```scala {4-12}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  ...
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  ...
```
```scala {4-12}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  ...
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
        reify(e3, ρ, { case VCode(x3) =>
          reflect(ECond1(x1, x2, x3), k, γ1)
        }) }) }, γ)
  ...
```
```scala {4-7}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  ...
  case ELift(e) => eval(e, ρ, v => lift(v, k))
  ...
```
```scala {4-7}
def reflect(e: Expr, k: Cont, γ: MCont): Ans = ...
def reify(e: Expr, ρ: Env, γ: MCont): Ans = ...
def lift(k: Cont)(v: Value, γ: MCont): Ans = ...
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  ...
  case ELift(e) => eval(e, ρ, lift(k), γ)
  ...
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
The three eval cases shown are those printed in §3.2. lift is curried from the lift slide on, as in the pinned artifact (TwoCPS.scala line 25); the last frame shows its first use as the operand continuation.

Captions formerly shown below the code, one per click:
1. 1-CPS · evaluate function and argument in sequence
2. 2-CPS · thread each updated γ through application
3. 1-CPS · obtain the two branch expressions
4. 2-CPS · reify both branches before reflecting the conditional
5. 1-CPS · pass the operand to lift
6. 2-CPS · curry lift so it serves as the operand continuation

REVISIT: the captions were moved here on 25.11.2026 together with the function and type list. Decide whether any of them should return to the slide.
-->
