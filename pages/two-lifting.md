---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · lifting

````md magic-move
```scala
def eval(e: Expr, ρ: Env, k: Value => Value): Value = e match
  case ELift(e) => eval(e, ρ, v => lift(v, k))
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ELift(e) => eval(e, ρ, v => lift(v, k))
  // other cases omitted ...
```
```scala
def eval(e: Expr, ρ: Env, k: Cont, γ: MCont): Ans = e match
  case ELift(e) => eval(e, ρ, lift(k), γ)
  // other cases omitted ...
```
````

Curried entry · `lift(k)(v, γ)`

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
