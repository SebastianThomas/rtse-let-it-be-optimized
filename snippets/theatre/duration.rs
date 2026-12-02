pub fn duration(applause: i32, encore: bool) -> i32 {
    let prologue = (10 + 20) + applause;
    let chorus = 60 + applause;
    let extra = if encore { 20 + applause } else { 0 };
    prologue + chorus + chorus + extra
}
