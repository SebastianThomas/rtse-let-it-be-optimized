---
layout: reading
section: Example
---

# How long is tonight’s show?

<ul class="focus-steps">
  <li v-click.fade="['+0', 1]">Fixed running order → calculator for each audience</li>
  <li v-click.fade="[1, 2]">Let-insertion · name the intermediate timings in order</li>
  <li v-click.fade="[2, 3]">2-CPS · scope continuations track local bindings</li>
  <li v-click.fade="3">CSE · share chorus arithmetic<br>DCE · remove unused helpers</li>
</ul>

<!--
Return to the timing example from slide 12. The generated calculator still takes applause and encore. Let-insertion gives intermediate computations names, and the 2-CPS evaluator uses a scope continuation to manage the bindings. The chorus can still be performed twice even when CSE shares its timing calculation. DCE removes the helper once nothing calls it.
-->
