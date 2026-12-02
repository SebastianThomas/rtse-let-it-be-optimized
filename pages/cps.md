---
layout: reading
section: Continuations
kicker: "§3"
chapterJump: true
---

# Functional CPS Style

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]"><strong>Direct style</strong> · pending work on the call stack</li>
  <li v-click.fade="[1, 2]"><strong>Pure let-insertion</strong> · replace mutable <code>stBlock</code></li>
  <li v-click.fade="2"><strong>1-CPS</strong> · pass the continuation <code>k</code></li>
</ul>

<!--
CPS = continuation-passing style. k takes a result and runs the rest of the computation.
-->
