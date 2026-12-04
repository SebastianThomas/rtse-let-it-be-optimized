---
layout: reading
section: Stateful evaluation
kicker: "§2.2"
credits:
  - label: "Wei et al. (2026) · Fig. 3"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=7
---

# Evaluator and State

<div class="listing-language">Scala</div>

```scala
type Env = Map[String, Value]
var stBlock: List[(String, Expr)] = List()
```

**ρ** · variable → value

**stBlock** · ordered bindings for the current residual scope

<!--
This slide sets up the WadlerFest evaluator shown next. The mutable stBlock is specific to the stateful evaluator in this derivation. The environment ρ persists in the continuation-based evaluators.
-->
