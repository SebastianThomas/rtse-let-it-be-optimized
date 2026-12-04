---
layout: reading
section: Stateful evaluation
optional: true
kicker: "§2.2"
credits:
  - label: "Wei et al. (2026) · Figs. 3–4"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=8
---

# evalTop

<div class="listing-language">Scala</div>

```scala
def evalTop(e: Expr): Value =
  stBlock = List(); val v = eval(e, Map())
  if stBlock.isEmpty then v
  else
    val VCode(r) = v
    VCode(stBlock.foldRight(r) { case ((x, s), acc) => ELet(x, s, acc) })
```

| evalTop · whole program | reify · nested scope |
| --- | --- |
| Empty block and environment | Save outer block; start a local block |
| Value · may contain assembled code | Expr · assemble locally, restore outer block |

<!--
Rehearsal reminder for Sebastian. Decide later whether to deactivate this optional slide. Leave it available for now.

Figure 4 calls the entry point evalTop. In the pinned executable artifact it is the one-argument overload of eval. The returned expression is often a variable after reflection; a variable is not required.
-->
