document.addEventListener("DOMContentLoaded", () => {
    const counterEl = document.getElementById("counter");
    const plusBtn = document.getElementById("plus");
    const minusBtn = document.getElementById("minus");

    if (!counterEl || !plusBtn || !minusBtn) return;

    let value = Number(counterEl.textContent) || 0;

    function render() {
        counterEl.textContent = String(value);
    }

    plusBtn.addEventListener("click", () => {
        value += 1;
        render();
    });

    minusBtn.addEventListener("click", () => {
        value -= 1;
        render();
    });

    [plusBtn, minusBtn].forEach((btn) => {
        btn.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                btn.click();
            }
        });
    });
});
