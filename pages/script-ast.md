---
layout: reading
section: The performance
clicks: 3
credits:
  - label: "λ₂ surface syntax · Instar parser"
    url: https://github.com/instar-lang/instar-lang/blob/4bacd84ab8909ac2ab568b2bbaa3b821b8e51d79/src/main/scala/Parser.scala
---

# λ₂<span v-if="$clicks > 0" class="step-fade"> / Scala Constructor</span> Syntax

<div class="generator-comparison">
<div>

<div class="listing-language">λ₂<span class="listing-context">adapted notation</span></div>

<<< @/snippets/theatre/duration.instar lambda2 {all|1-3,17|4-6|9-13,17}

</div>
<div>
<aside v-show="$clicks === 0" class="step-fade stage-key" aria-label="Stage notation">

```lambda2
10 +@1 20
```

<span>Static</span>

```lambda2
if@2 encore
```

<span>Dynamic (Runtime)</span>

</aside>
<div v-show="$clicks > 0" class="step-fade">

<div class="listing-language">Scala</div>

<<< @/snippets/theatre/program.scala scala {2-4,18|5-7|10-14,18}{at:2}

</div>
</div>
</div>

<!--
Each ELam initially evaluates to a closure. The two ELift nodes turn the closures for applause and encore into runtime functions. While generating the body, the evaluator binds both inputs to code variables. The outer ELam for repeatChorus stays at stage one, so EApp1 can pass it the chosen running order immediately.

The first view adapts the later Instar parser’s notation. The slide writes `lift(...)` as shorthand for `lift[2](...)`, which is the spelling in the runnable companion script. Contrast the fun@1 generator and the two fun@2 binders with Scala. Then show how the explicit `10 +@1 20` runs during generation. ELift makes the result available in the runtime sum with applause. The later trace and folding example use a deferred version of the inner sum.

On the last click, compare the two conditionals. if@1 runs while generating the body of the calculator. repeatChorus is fixed at rehearsal, so the generated code already has the chosen running order even with optimization flags off. if@2 puts the encore decision into the generated calculator. Reuse that calculator with applause and encore from different audiences.
-->
