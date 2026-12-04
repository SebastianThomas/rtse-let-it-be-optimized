---
layout: reading
section: Optimization
optional: true
chapterJump: true
kicker: "§5.1"
credits:
  - label: "Wei et al. (2026) · §5.1"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=15
---

# Rules in `reflect`

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">One rule per optimization</li>
  <li v-click.fade="[1, 2]">First match wins</li>
  <li v-click.fade="2">Default · insert a <code>let</code></li>
</ul>

<!--
The paper factors reflect into partial functions. Try them in order. If none matches, reflectDefault introduces a fresh let as before.
-->
