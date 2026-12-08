---
layout: reading
class: evaluator-walk wadlerfest-walk
section: Stateful evaluation
kicker: "§2.2"
clicks: 3
credits:
  - label: "Wei et al. (2026) · Figs. 3–4"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=7
---

# WadlerFest evaluator

<div class="listing-language">Scala</div>

<div v-if="$clicks === 0" class="step-fade">

```scala
def reflect(e: Expr): Value =
  val z = fresh()
  stBlock = stBlock :+ (z, e)
  VCode(EVar(z))
```

<div class="walk-caption">Name one right-hand side in the current block</div>

</div>

<div v-if="$clicks === 1" class="step-fade">

```scala {2-9}
def reflect(e: Expr): Value = ...
def reify(f: => Value): Expr =
  val prev = stBlock
  stBlock = List()
  val VCode(last) = f
  val e = stBlock.foldRight(last):
    case ((x, s), acc) => ELet(x, s, acc)
  stBlock = prev
  e
```

<div class="walk-caption">Collect the bindings of a nested scope</div>

</div>

<div v-if="$clicks === 2" class="step-fade">

```scala {3-10}
def reflect(e: Expr): Value = ...
def reify(f: => Value): Expr = ...
def lift(v: Value): Value = v match
  case VNum(i) => reflect(ENum(i))
  case VBool(b) => reflect(EBool(b))
  case VClo(x, body, ρ) =>
    val y = fresh()
    val t = reify:
      eval(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, t))
```

</div>

<div v-if="$clicks === 3" class="step-fade">

```scala {4-12}
def reflect(e: Expr): Value = ...
def reify(f: => Value): Expr = ...
def lift(v: Value): Value = ...
def eval(e: Expr, ρ: Env): Value = e match
  case ENum(i) => VNum(i)
  case EBool(b) => VBool(b)
  case EVar(x) => ρ(x)
  case ELam(x, e) => VClo(x, e, ρ)
  case ELift(e) => lift(eval(e, ρ))
  case ERun(e) => eval(reify { eval(e, ρ) }, Map())
  case ELet(x, rhs, e) => eval(e, ρ + (x -> eval(rhs, ρ)))
  ...
```

</div>

<!--
Advance through reflect, reify, lift and the unannotated eval cases. In lift's closure case, describe the forward reference to eval as evaluating the function body. The next slide starts with a binary operation to show how Sta and Dyn differ.
-->
