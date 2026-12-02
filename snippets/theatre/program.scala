def program: Expr =
  ELift(ELam("applause",
    ELift(ELam("encore", {
      val prologue = EBinOp2("+",
        EBinOp2("+", ENum2(10), ENum2(20)),
        EVar("applause"))
      def chorus =
        EBinOp2("+", ENum2(60), EVar("applause"))
      val extra = ECond2(EVar("encore"),
        EBinOp2("+", ENum2(20), EVar("applause")),
        ENum2(0))
      EBinOp2("+",
        EBinOp2("+", prologue,
          EBinOp2("+", chorus, chorus)),
        extra)
    }))))
