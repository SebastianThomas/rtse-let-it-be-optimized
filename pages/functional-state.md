---
layout: reading
section: Stateful evaluation
chapterJump: true
kicker: "§2.2"
---

# Pending Bindings – Algorithm “State”

<dl class="stage-pairs focus-steps">
  <dt v-click.fade="['+0', 1]"><strong>Collect bindings</strong></dt>
  <dd v-click.fade="['+0', 1]">During generation, in evaluation order<br><code>x1 = 10 + 20</code><br><code>x2 = x1 + applause</code></dd>
  <dt v-click.fade="1"><strong>Finish the scope</strong></dt>
  <dd v-click.fade="1">Wrap the result in <code>let</code>s<br>Pop scope · restore outer <code>stBlock</code></dd>
</dl>

<!--
Return to the prologue ANF example. Collect its bindings in evaluation order. For a nested function or branch, save the outer block and start an empty block. Wrap the local result in those lets, then restore the saved block (`stBlock = prev`). Next: the Scala types for the environment and block.
-->
