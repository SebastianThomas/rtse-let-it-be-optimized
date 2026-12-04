---
layout: reading
section: λ₂
kicker: "§2.2"
credits:
  - label: "Wei et al. (2026) · Fig. 3"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=7
---

# λ₂ Values

<div class="listing-language">Scala</div>

```scala
enum Value:
  case VNum(i: Int)
  case VBool(b: Boolean)
  case VClo(x: String, body: Expr, ρ: Env)
  case VCode(e: Expr)
```
