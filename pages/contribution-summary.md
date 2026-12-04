---
layout: reading
class: contribution-summary
section: Discussion
credits:
  - label: "Wei et al. (2026) · Paper"
    url: https://doi.org/10.1145/3828676
---

# Summary

<ul>
  <li><strong>Executable λ₂ semantics</strong> · automatic let-insertion preserves evaluation order</li>
  <li><strong>Functional derivation</strong> · WadlerFest → 1-CPS → 2-CPS, plus an abstract machine derived from 2-CPS</li>
  <li><strong>Optimization during generation</strong> · constant propagation and folding, sharing, dead-code elimination, inlining, partially static data and code motion</li>
  <li><strong>2-CPS advantage</strong> · scope continuations replace the mutable block and carry 1-CPS’s pending return work. Inspect completed bodies for dead bindings and separate local from hoisted bindings.</li>
  <li><strong>Soundness boundary</strong> · programs that inspect generated code can observe intrinsic rewrites</li>
</ul>

<div>
  <a class="seminar-page-link" href="https://sthomas.ch/university/#let-it-be-optimized">Slides: https://sthomas.ch/university/#let-it-be-optimized</a>
</div>

<!--
Compare the WadlerFest stBlock, 1-CPS reflect building the let after k returns, and 2-CPS reflect handing that pending construction to a meta-continuation. This makes a natural place to decide whether the binding is needed and to build code in distinct scopes. Sections 8 and 11 demonstrate the mechanism. The paper also derives a direct-style shift/reset variant and an abstract machine, and extends the language with references, recursion and call by name. The talk focuses on the evaluator derivation and selected optimizations.
-->
