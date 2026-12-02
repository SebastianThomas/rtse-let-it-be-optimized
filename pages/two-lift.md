---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · lift

````md magic-move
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
````

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
