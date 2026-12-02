---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · application

````md magic-move
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case VCode(x1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case VCode(x2) =>
        reflect(EApp1(x1, x2), k) }) })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case (VCode(x2), γ2) =>
        reflect(EApp1(x1, x2), k) }) })
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case (VCode(x2), γ2) =>
        reflect(EApp1(x1, x2), k, γ2)
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case EApp(e1, e2, Dyn) =>
    eval(e1, ρ, { case (VCode(x1), γ1) =>
      eval(e2, ρ, { case (VCode(x2), γ2) =>
        reflect(EApp1(x1, x2), k, γ2)
      }, γ1) }, γ)
  // other cases omitted ...
```
````

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
