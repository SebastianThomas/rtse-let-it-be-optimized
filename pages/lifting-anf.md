---
layout: reading
section: Two-stage programming
kicker: "§2.1–2.2"
---

# A-normal form

**ANF** · name intermediate computations; use their names as operands

<div class="listing-language">λ₂<span class="listing-context">residual code</span></div>

```lambda2
let x1 = 10 + 20 in
let x2 = x1 + applause in
x2
```

<!--
Use just the prologue: 10 + 20 seconds plus applause. The generated code names each addition. The full calculator follows the λ₂ syntax and values.
-->
