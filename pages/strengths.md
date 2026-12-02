---
layout: reading
section: Discussion
chapterJump: true
---

# Strengths

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">Let-insertion with two continuations</li>
  <li v-click.fade="[1, 2]">Executable artifact</li>
  <li v-click.fade="2">Optimization during generation</li>
</ul>

<!--
Say per point (moved from the slide on 25.11.2026):
1. Functional construction of residual lets with two continuations.
2. Executable artifact · inspect and run the derivation.
3. Optimization during generation · sharing, constant folding, dead-code elimination, inlining, partially static data and code motion (Summary, slide 40). 2-CPS gives access to the completed body: DCE uses information from the continuation to decide whether a binding survives, and code motion separates local from hoisted bindings.
-->
