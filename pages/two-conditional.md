---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · conditional

````md magic-move
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      val x2 = reify(e2, ρ)
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
      val x3 = reify(e3, ρ)
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
        reify(e3, ρ, { case VCode(x3) =>
      reflect(ECond1(x1, x2, x3), k)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
        reify(e3, ρ, { case VCode(x3) =>
          reflect(ECond1(x1, x2, x3), k, γ1)
    })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ECond(e1, e2, e3, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      reify(e2, ρ, { case VCode(x2) =>
        reify(e3, ρ, { case VCode(x3) =>
          reflect(ECond1(x1, x2, x3), k, γ1)
        }) }) }, γ)
  // other cases omitted ...
```
````

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
