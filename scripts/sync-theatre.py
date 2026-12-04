"""Refresh the offline seminar excerpts from the student example checkout."""
import argparse
from pathlib import Path
from textwrap import dedent

deck = Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("checkout", type=Path, nargs="?", default=deck.parent / "instar-lang-example")
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
files = {name: (args.checkout / "references" / name).read_text()
         for name in ("duration.py", "duration.rs", "duration.instar")}
# The slide uses shorthand. The companion script keeps the parser's lift[2] syntax.
files["duration.instar"] = files["duration.instar"].replace("lift[2](", "lift(")
source = (args.checkout / "src/main/scala/theatre/V01Script.scala").read_text()
files["program.scala"] = source.split("  def program: Expr =\n", 1)[1].split("\n  val optimizationVariants", 1)[0]
files["program.scala"] = "def program: Expr =\n" + "\n".join("  " + line for line in dedent(files["program.scala"]).strip().splitlines()) + "\n"
for lesson in ("V01Script", "V02Composition", "V04Encore", "V05CollectedTimings", "V06HoistedHelper"):
    for phase in ("before", "after"):
        name = f"{lesson}.{phase}.txt"
        files[name] = (args.checkout / "outputs/slides" / name).read_text()
# The full V03 lesson has an intermediate variant that separates inlining from DCE.
# Show the contiguous chorus bindings at the start of each residual lambda body.
for variant, stop in (("01", 10), ("02", 9), ("03", 6)):
    name = f"V03ResidualHelper.{variant}.txt"
    lines = (args.checkout / "outputs/variants" / name).read_text().splitlines()
    files[f"chorus-{name}"] = dedent("\n".join(lines[3:stop])) + "\n"

for name, content in files.items():
    path = deck / "snippets/theatre" / name
    if args.check:
        if not path.exists() or content != path.read_text():
            raise SystemExit(f"Refresh {path} with scripts/sync-theatre.py")
    else:
        path.write_text(content)
