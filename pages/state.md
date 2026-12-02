---
layout: reading
section: Stateful evaluation
kicker: "§2.2"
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
