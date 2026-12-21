var id = 0;

function add() {
    var frm = document.getElementById("frm");
    var pname = frm.pname.value.trim();
    var qty = parseInt(frm.qty.value, 10);
    var price = parseFloat(frm.pri.value);

    if (!pname || isNaN(qty) || qty <= 0 || isNaN(price) || price < 0) {
        alert("Vui lòng nhập đầy đủ tên sản phẩm, số lượng (> 0) và giá (>= 0).");
        return;
    }

    id++;
    var sub = qty * price;

    var tbody = document.getElementById("tbody");
    var totalRow = document.getElementById("row-total");

    var tr = document.createElement("tr");
    var values = [id, pname, qty, price, sub];
    for (var i = 0; i < values.length; i++) {
        var td = document.createElement("td");
        td.textContent = values[i];
        tr.appendChild(td);
    }

    tbody.insertBefore(tr, totalRow);

    var totalEl = document.getElementById("total");
    var currentTotal = parseFloat(totalEl.textContent) || 0;
    totalEl.textContent = currentTotal + sub;

    frm.reset();
    frm.pname.focus();
}

function cancel() {
    var frm = document.getElementById("frm");
    frm.reset();
    frm.pname.focus();
}
