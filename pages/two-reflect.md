---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · reflect

````md magic-move
```scala
def reflect(e: Expr, k: Value => Value): Value =
  val z = fresh()
  val VCode(t) = k(VCode(EVar(z)))
  VCode(ELet(z, e, t))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val z = fresh()
  val VCode(t) = k(VCode(EVar(z)))
  VCode(ELet(z, e, t))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val x = fresh()
  val VCode(t) = k(VCode(EVar(z)))
  VCode(ELet(z, e, t))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val x = fresh()
  k(VCode(EVar(x)), { case VCode(t) =>
  VCode(ELet(z, e, t))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val x = fresh()
  k(VCode(EVar(x)), { case VCode(t) =>
    γ(VCode(ELet(x, e, t)))
```
```scala
def reflect(e: Expr, k: Cont, γ: MCont): Ans =
  val x = fresh()
  k(VCode(EVar(x)), { case VCode(t) =>
    γ(VCode(ELet(x, e, t)))
  })
```
````

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
