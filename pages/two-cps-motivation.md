---
layout: reading
section: Backup
optional: true
credits:
  - label: "Wei et al. (2026) · §3.2"
    url: https://continuation.passing.style/static/papers/pearl26.pdf#page=11
---

# Motivation for 2-CPS transformation

- **1-CPS** · same staged semantics as the stateful evaluator
- **Pending work** · `reflect` builds the `let` after `k` returns. `eval` and `lift` continue after `reify` returns.
- **2-CPS** · the meta-continuation carries pending work. Evaluator control flow uses tail calls.
- **Payoff** · staged call-by-value even in a non-strict host such as Haskell
