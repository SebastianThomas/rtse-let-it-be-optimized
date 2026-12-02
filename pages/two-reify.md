---
layout: reading
section: Continuations
kicker: "§3.1 → §3.2 · transformation"
---

# 1 → 2 CPS · reify

````md magic-move
```scala
def reify(e: Expr, ρ: Env): Expr =
  val VCode(t) = eval(e, ρ, v => v)
  t
```
```scala
def reify(e: Expr, ρ: Env, γ: MCont): Ans =
  val VCode(t) = eval(e, ρ, v => v)
  t
```
```scala
def reify(e: Expr, ρ: Env, γ: MCont): Ans = eval(e, ρ, (x, γ1) => γ1 (x), γ)
```
````

<div class="code-annotation">{{ $clicks === 0 ? "1-CPS" : $clicks < $clicksContext.total ? "Edit in progress" : "2-CPS" }}</div>

<!--
First frame: 1-CPS. Intermediate frames isolate edits and need not type-check. Final frame: 2-CPS. For eval, the paired case is displayed with the paper’s omission marker; the three slides together cover every case printed in §3.2.
-->
