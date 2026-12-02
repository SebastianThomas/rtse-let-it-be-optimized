---
layout: reading
section: The performance
clicks: 2
---

# λ₂<span v-if="$clicks > 0" class="step-fade"> / Scala Constructor</span> Syntax

<div class="generator-comparison">
<div>

<div class="listing-language">λ₂</div>

<<< @/snippets/theatre/duration.instar lambda2 {all|1-2|3-5}

</div>
<div>
<aside v-show="$clicks === 0" class="step-fade stage-key" aria-label="Stage notation">

```lambda2
10 +@1 20
```

<span>Static</span>

```lambda2
10 +@2 20
```

<span>Dynamic (Runtime)</span>

</aside>
<div v-show="$clicks > 0" class="step-fade">

<div class="listing-language">Scala</div>

<<< @/snippets/theatre/program.scala scala {2-3,16|4-6}{at:2}

</div>
</div>
</div>

<!--
Each ELam initially evaluates to a closure during generation. ELift turns that closure into code for a runtime function. When the outer closure is lifted, the evaluator generates its body with applause bound to a code variable. The inner ELift similarly generates the function that will receive encore, so both inputs remain runtime parameters. This is the Scala counterpart of the two fun@2 binders.

The first view uses the later Instar parser’s surface notation. fun@2 generates a function; if@2 generates a conditional. Both views stage the prologue addition so the optimization section can revisit it. The surface program uses local names for repeated timings. The comparison shows both full programs. Relate the two fun@2 binders to the two ELift/ELam pairs, then use the prologue to show how an addition translates. Both additions in the prologue use EBinOp2 so constant folding is visible in the residual code. The inner addition could run now with EBinOp1 and stage-one operands, then ELift its result. The outer addition depends on runtime applause.
-->
