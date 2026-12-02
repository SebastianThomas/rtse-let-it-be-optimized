def duration(applause: int, encore: bool) -> int:
    prologue = (10 + 20) + applause
    chorus = 60 + applause
    extra = 20 + applause if encore else 0
    return prologue + chorus + chorus + extra
