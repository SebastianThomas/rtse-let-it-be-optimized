---
layout: code
section: Example · Integer arithmetic
kicker: Example / Code transformation
---

# The same steps in code

<div class="shared-expression code-expression">

$(2 + 3) \times 4$

</div>

````md magic-move
```ts
function value() {
  return (2 + 3) * 4
}
```
```ts
function value() {
  return 5 * 4
}
```
```ts
function value() {
  return 20
}
```
````

<div class="code-annotation">{{ ['Start with the integer expression.', 'Replace the sum with its value.', 'Replace the product with its value.'][Math.min($clicks, 2)] }}</div>
