---
layout: reading
section: Two-stage programming
kicker: "§1"
optional: true
credits:
  - label: "Wei et al. (2026) · §1"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=3
---

# Previous Work

<div class="focus-steps">
<table>
  <thead>
    <tr>
      <th scope="col">Approach</th>
      <th scope="col">Programmer writes</th>
      <th scope="col">Example</th>
      <th scope="col">Let-insertion</th>
    </tr>
  </thead>
  <tbody>
    <tr v-click.fade="['+0', 1]">
      <td>Language primitives</td><td>Quotations and splices</td><td>MetaML</td><td>Explicit when needed</td>
    </tr>
    <tr v-click.fade="[1, 2]">
      <td>Embedded library</td><td>Operations on staged values</td><td>LMS</td><td>Automatic</td>
    </tr>
  </tbody>
</table>

<div v-click.fade="2">
  <h2>Open problem</h2>
  <ul>
    <li>Automatic let-insertion · preserve scope and evaluation order</li>
    <li>Online optimization · rewrite code during generation</li>
    <li>Executable semantics for both together</li>
  </ul>
</div>
</div>

<!--
These two systems are representative examples. The next slide separates programmer-facing notation, implementation approach and optimization policy. The gap identified in §1 is a precise semantic account of LMS-style staging with automatic let-insertion and intrinsic optimizations. The paper develops executable evaluators to explain how the two mechanisms work together. The comparison describes these examples, not a requirement of every language or library.
-->
