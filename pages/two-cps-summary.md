---
layout: reading
section: Continuations
kicker: "§1–3"
---

# Recap · λ₂, MSP and 2-CPS

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">λ₂ · <code>Sta</code> / <code>Dyn</code></li>
  <li v-click.fade="[1, 2]">Multi-stage programming</li>
  <li v-click.fade="[2, 3]">Let-insertion</li>
  <li v-click.fade="[3, 4]">Stateful → 1-CPS → 2-CPS</li>
  <li v-click.fade="4">Next up · optimization during generation</li>
</ul>

<!--
Recap of the first half before the optimizations. Say per point (wording from existing slides):
1. λ₂ · Sta / Dyn mark the stage of an operation. Lift turns a current-stage value into code for a later stage (λ₂ Expressions, slide 8).
2. Multi-stage programming · static inputs → generator output → dynamic input (Multi-Stage Programming).
3. Let-insertion · reflection names a computation and reification closes its scope (Evaluator Trace, slide 17).
4. Stateful → 1-CPS → 2-CPS · scope continuations replace the mutable block and carry 1-CPS’s pending return work (Summary, slide 40). reflect passes the pending ELet to γ, so the call to k becomes a tail call.
5. Next up · Code Cache (28), CSE (29) and DCE (31) in Short mode. CSE reuses a cached binding. DCE inspects the generated body before committing to a binding.
-->
