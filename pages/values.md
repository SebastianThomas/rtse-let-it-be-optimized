---
layout: reading
section: λ₂
kicker: "§2.2"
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
