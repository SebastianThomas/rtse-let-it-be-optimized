---
layout: reading
class: staging-matrix
section: Two-stage programming
kicker: "§1"
optional: true
credits:
  - label: "Adapted from Wei et al. (2026), Table 1"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=4
---

# Staging approaches

<div class="approaches-legend" aria-label="Staging interface legend">
  <span><strong aria-hidden="true">○</strong> Quotation + splice</span>
  <span><strong aria-hidden="true">●</strong> Two-level terms</span>
  <span><strong aria-hidden="true">◐</strong> Types</span>
</div>

<table class="approaches-table focus-steps">
  <colgroup>
    <col class="approaches-kind">
    <col class="approaches-timing">
  </colgroup>
  <colgroup><col></colgroup>
  <colgroup><col class="approaches-library"></colgroup>
  <thead>
    <tr>
      <th scope="colgroup" colspan="2">Optimization or analysis</th>
      <th scope="col">Staging as primitives</th>
      <th scope="col">Staging as libraries</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="rowgroup" rowspan="2" v-click.fade="1">Intrinsic optimizations<small>System rewrites</small></th>
      <th scope="row" v-click.fade="[1, 2]">Offline</th>
      <td v-click.fade="[1, 2]">
        MetaML <span class="paper-ref">[87, 88]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        MetaOCaml <span class="paper-ref">[13, 51]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        MacoCaml <span class="paper-ref">[101]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        (Typed) Template Haskell <span class="paper-ref">[59, 78, 100]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        Mint <span class="paper-ref">[98]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        λ<sub>↑↓</sub> <span class="paper-ref">[4]</span> <span role="img" aria-label="Two-level terms">●</span>
      </td>
      <td v-click.fade="[1, 2]"><span aria-label="No example listed">–</span></td>
    </tr>
    <tr>
      <th scope="row" v-click.fade="2">Online</th>
      <td v-click.fade="2"><strong>This pearl</strong> <span role="img" aria-label="Two-level terms">●</span></td>
      <td v-click.fade="2">
        LMS <span class="paper-ref">[74, 75]</span> <span role="img" aria-label="Types">◐</span><br>
        BuildIt <span class="paper-ref">[10]</span> <span role="img" aria-label="Types">◐</span>
      </td>
    </tr>
  </tbody>
  <tbody class="approaches-intensional">
    <tr v-click.fade="['+0', 1]">
      <th scope="row" colspan="2">Intensional analysis<small>Programmer inspects or rewrites code</small></th>
      <td>
        Scala 3 and λ<sup>▲</sup> <span class="paper-ref">[81]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        Mœbius <span class="paper-ref">[42]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        λ<sup>○▷</sup><sub>pat</sub> <span class="paper-ref">[15]</span> <span role="img" aria-label="Quotation and splice">○</span><br>
        λ<sup>{}</sup> <span class="paper-ref">[66]</span> <span role="img" aria-label="Quotation and splice">○</span>
      </td>
      <td>Squid <span class="paper-ref">[65, 66]</span> <span role="img" aria-label="Quotation and splice">○</span></td>
    </tr>
  </tbody>
</table>

<div class="approaches-notes">
  <div><strong>Offline</strong> · after code generation, typically in the downstream compiler</div>
  <div><strong>Online</strong> · during code generation, in addition to downstream optimizations</div>
</div>

<!--
Adapted from Wei, Tan & Zhong, Table 1, p. 278:4, CC BY 4.0. Bracketed numbers are references from the paper. The circle describes the programmer-facing interface. The columns describe how staging is provided. Start with intensional analysis at the bottom. The programmer can inspect and transform generated code. Then move to the intrinsic optimizations above, where the system applies rewrites. Cover offline optimization first and online optimization second.
-->
