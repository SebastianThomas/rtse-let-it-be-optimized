---
layout: reading
section: Optimization
kicker: "§5.2"
credits:
  - label: "Wei et al. (2026) · §5.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=16
---

# Code Cache

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">Bindings in scope</li>
  <li v-click.fade="[1, 2]"><code>60 + applause</code> → <code>chorus</code></li>
  <li v-click.fade="2"><code>chorus</code> → <code>60 + applause</code></li>
</ul>

<!--
The cache is a map in both directions. CSE uses the forward lookup to reuse the name of a pure expression already emitted in scope. Constant folding uses the reverse lookup to recover known values. Here chorus stands for a generated name for the duration calculation.
-->
