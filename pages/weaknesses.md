---
layout: reading
section: Discussion
---

# Weaknesses

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">Assumes a lot of background</li>
  <li v-click.fade="[1, 2]">No comparative benchmarks or cross-language validation</li>
  <li v-click.fade="2"><span class="parser-claim" :class="{ corrected: $clicks >= 3 }">No surface parser</span></li>
</ul>

<div v-click="3" class="parser-update">Added in a later Instar revision</div>

<!--
Say per point.
1. Assumes a lot of background · staging, ANF / let-insertion, closures and continuations (two levels of CPS), plus the MetaML and LMS systems the comparisons rely on. For a functional pearl, that is a high entry cost: a newcomer must learn these together before the derivation lands.
2. No comparative benchmarks or cross-language validation. The artifact implements both the direct-style WadlerFest evaluator with a mutable stBlock and the continuation-based versions in Scala 3. Its tests check generated code and show individual optimizations on examples. The paper does not report comparative generation time, generated-code size or run time, or test a port to another host language. §3.2 argues that explicit tail calls enforce the intended order even in a non-strict host such as Haskell. §§5–11 demonstrate how selected rewrites fit into 2-CPS. To measure an advantage attributable to CPS, compare against a stateful evaluator with the same rewrites.
3. No surface parser · the pinned artifact needs verbose Scala constructors even for a short script. The final click strikes the claim: the later Instar revision adds a surface parser and runnable .instar examples.

Sources for the evaluation point: https://continuation.passing.style/static/papers/pearl26.pdf#page=11 and https://github.com/instar-lang/instar-lang/tree/8b105035216df225ce76471bdacf02ecf3a45155

If asked about correctness: there is no formal proof that the WadlerFest, 1-CPS and 2-CPS evaluators are equivalent. §3.2 states that 1-CPS implements the stateful semantics, and the paper gives the transformation without a formal equivalence proof or a counterexample. The evaluators are small, each step is a standard transformation, and the artifact runs all three.

The pinned core at 8b105035 uses the Scala AST directly. The later parser is at https://github.com/instar-lang/instar-lang/blob/4bacd84ab8909ac2ab568b2bbaa3b821b8e51d79/src/main/scala/Parser.scala and the same revision includes tests/power.instar.
-->
