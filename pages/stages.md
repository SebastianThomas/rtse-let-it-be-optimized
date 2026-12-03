---
layout: reading
section: Two-stage programming
chapterJump: true
kicker: "§1–2.1"
---

# Multi-Stage Programming

<dl class="stage-pairs focus-steps">
  <dt v-click.fade="['+0', 1]"><strong>Static inputs</strong></dt>
  <dd v-click.fade="['+0', 1]">Number lengths, running order<br>Chorus once or twice</dd>
  <dt v-click.fade="[1, 2]"><strong>Generator output</strong></dt>
  <dd v-click.fade="[1, 2]">Calculator for the chosen running order</dd>
  <dt v-click.fade="2"><strong>Dynamic input</strong></dt>
  <dd v-click.fade="2">Seconds of applause per number<br>Audience’s encore decision</dd>
</dl>

<!--
A common application is compiling an embedded domain-specific language. In the theatre example, fix the running order at rehearsal and generate the calculator. Then reuse it for each audience with that running order. Slide 12 shows the two decisions explicitly as if@1 and if@2.
-->
