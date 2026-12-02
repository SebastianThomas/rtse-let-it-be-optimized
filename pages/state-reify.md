---
layout: reading
section: Stateful evaluation
kicker: "§2.2 · Fig. 3"
---

# reify

```scala
def reify(f: => Value): Expr =
  val prev = stBlock
  stBlock = List()
  val VCode(last) = f
  val e = stBlock.foldRight(last):
    case ((x, s), acc) => ELet(x, s, acc)
  stBlock = prev
  e
```

One nested scope → one expression, with its bindings in order
