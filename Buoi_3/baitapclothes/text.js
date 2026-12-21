let id = 0;

function add() {
    const frm = document.getElementById("frm");
    const pname = frm.pname.value.trim();
    const qty = parseInt(frm.qty.value, 10);
    const price = parseFloat(frm.pri.value);

    if (!pname || !(qty > 0) || !(price >= 0)) {
        alert("Vui lòng nhập tên sản phẩm, số lượng (> 0) và giá (>= 0).");
        return;
    }

    const sub = qty * price;
    const totalEl = document.getElementById("total");
    const row = document.getElementById("tbody").insertRow(totalEl.parentElement.sectionRowIndex);

    [++id, pname, qty, price, sub].forEach((val) => {
        row.insertCell().textContent = val;
    });

    totalEl.textContent = (Number(totalEl.textContent) || 0) + sub;
    cancel();
}

function cancel() {
    const frm = document.getElementById("frm");
    frm.reset();
    frm.pname.focus();
}
