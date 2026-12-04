---
layout: reading
class: evaluator-walk collapsed-walk
section: Continuations
kicker: "§3.1"
clicks: 5
credits:
  - label: "Wei et al. (2026) · §3.1"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=9
---

# The 1-CPS evaluator

<div class="listing-language">Scala</div>

<div v-if="$clicks === 0" class="step-fade">

```scala
def reflect(e: Expr, k: Value => Value): Value =
  val x = fresh()
  val VCode(t) = k(VCode(EVar(x)))
  VCode(ELet(x, e, t))
```

</div>

<div v-if="$clicks === 1" class="step-fade">

```scala {2-4}
def reflect(e: Expr, k: Value => Value): Value = ...
def reify(e: Expr, ρ: Env): Expr =
  val VCode(t) = eval(e, ρ, x => x)
  t
```

</div>

<div v-if="$clicks === 2" class="step-fade">

```scala {3-9}
def reflect(e: Expr, k: Value => Value): Value = ...
def reify(e: Expr, ρ: Env): Expr = ...
def lift(v: Value, k: Value => Value): Value = v match
  case VNum(i) => reflect(ENum(i), k)
  case VBool(b) => reflect(EBool(b), k)
  case VClo(x, body, ρ) =>
    val y = fresh()
    val e = reify(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, e), k)
```

</div>

<div v-if="$clicks === 3" class="step-fade">

```scala {4-10}
def reflect(e: Expr, k: Value => Value): Value = ...
def reify(e: Expr, ρ: Env): Expr = ...
def lift(v: Value, k: Value => Value): Value = ...
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  ...
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  ...
```

</div>

<div v-if="$clicks === 4" class="step-fade">

```scala {4-12}
def reflect(e: Expr, k: Value => Value): Value = ...
def reify(e: Expr, ρ: Env): Expr = ...
def lift(v: Value, k: Value => Value): Value = ...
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

</div>

<div v-if="$clicks >= 5" class="step-fade">

```scala {4-7}
def reflect(e: Expr, k: Value => Value): Value = ...
def reify(e: Expr, ρ: Env): Expr = ...
def lift(v: Value, k: Value => Value): Value = ...
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  ...
  case ELift(e) => eval(e, ρ, v => lift(v, k))
  ...
```

</div>

<!--
All four operations and all three eval cases printed in §3.1. The fresh variable in reflect is named x throughout to match §3.2. Completed functions stay at the top as their first line followed by = ...

Captions formerly shown below the code, one per click:
1. reflect · the caller still wraps the returned body in a let
2. reify · identity continuation delimits a scope
3. lift · quote an atom or reify a closure body
4. eval · dynamic application
5. eval · dynamic branches
6. eval · evaluate the operand, then lift the value

REVISIT: the captions were moved here on 25.11.2026 together with the function and type list. Decide whether any of them should return to the slide.
-->
