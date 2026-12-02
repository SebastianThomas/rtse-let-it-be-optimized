---
layout: reading
class: evaluator-walk
section: Continuations
kicker: "§3.1 → §3.2"
clicks: 12
contracts:
  - {"name": "reflect", "signature": "(Expr, Value ⇒ Value) → Value", "revised": "(Expr, Cont, MCont) → Ans", "reviseAt": 1}
  - {"name": "reify", "signature": "(Expr, Env) → Expr", "revised": "(Expr, Env, MCont) → Ans", "reviseAt": 3}
  - {"name": "lift", "signature": "(Value, Value ⇒ Value) → Value", "revised": "(Value, Cont, MCont) → Ans", "reviseAt": 5, "curriedAt": 12, "curried": "Cont → (Value, MCont) → Ans"}
  - {"name": "eval", "signature": "(Expr, Env, Value ⇒ Value) → Value", "revised": "(Expr, Env, Cont, MCont) → Ans", "reviseAt": 8}
frames:
  - {"focus": "reflect", "caption": "build the let after k returns", "version": "1-CPS"}
  - {"focus": "reflect", "caption": "pass let construction to k as its meta-continuation", "version": "2-CPS"}
  - {"focus": "reify", "caption": "extract the returned code", "version": "1-CPS"}
  - {"focus": "reify", "caption": "forward the result to the supplied γ", "version": "2-CPS"}
  - {"focus": "lift", "caption": "direct-style reification of a closure", "version": "1-CPS"}
  - {"focus": "lift", "caption": "thread γ through both atomic cases", "version": "Atomic cases"}
  - {"focus": "lift", "caption": "receive the reified body and reflect the lambda in one callback", "version": "2-CPS"}
  - {"focus": "eval", "caption": "evaluate function and argument in sequence", "version": "1-CPS"}
  - {"focus": "eval", "caption": "thread each updated γ through application", "version": "2-CPS"}
  - {"focus": "eval", "caption": "obtain the two branch expressions", "version": "1-CPS"}
  - {"focus": "eval", "caption": "reify both branches before reflecting the conditional", "version": "2-CPS"}
  - {"focus": "eval", "caption": "pass the operand to lift", "version": "1-CPS"}
  - {"focus": "eval", "caption": "curry lift so it serves as the operand continuation", "version": "2-CPS"}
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
```scala
def reify(e: Expr, ρ: Env): Expr =
  val VCode(t) = eval(e, ρ, x => x)
  t
```
```scala
def reify(e: Expr, ρ: Env, γ: MCont): Ans =
  eval(e, ρ, (x, γ1) => γ1(x), γ)
```
```scala
def lift(v: Value, k: Value => Value): Value = v match
  case VNum(i) => reflect(ENum(i), k)
  case VBool(b) => reflect(EBool(b), k)
  case VClo(x, body, ρ) =>
    val y = fresh()
    val e = reify(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, e), k)
```
```scala
def lift(v: Value, k: Cont, γ: MCont): Ans = v match
  case VNum(i) => reflect(ENum(i), k, γ)
  case VBool(b) => reflect(EBool(b), k, γ)
  case VClo(x, body, ρ) =>
    val y = fresh()
    val e = reify(body, ρ + (x -> VCode(EVar(y))))
    reflect(ELam(y, e), k)
```
```scala
def lift(v: Value, k: Cont, γ: MCont): Ans = v match
  case VNum(i) => reflect(ENum(i), k, γ)
  case VBool(b) => reflect(EBool(b), k, γ)
  case VClo(x, body, ρ) =>
    val y = fresh()
    reify(body, ρ + (x -> VCode(EVar(y))), { case VCode(e) =>
      reflect(ELam(y, e), k, γ)
    })
```
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case (VCode(x2), γ2) =>
        reflect(EApp1(x1, x2), k, γ2)
      }, γ1) }, γ)
```
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
        reify(e3, ρ, { case VCode(x3) =>
          reflect(ECond1(x1, x2, x3), k, γ1)
        }) }) }, γ)
```
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ELift(e) => eval(e, ρ, v => lift(v, k))
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ELift(e) => eval(e, ρ, lift(k), γ)
```
````

<EvaluatorContracts :contracts="$frontmatter.contracts" :frames="$frontmatter.frames" />

<!--
Click by semantic change. The atomic lift frame is a partial transformation. The last frame groups the curried lift entry with its first use. The three eval cases shown are those printed in §3.2.
-->
