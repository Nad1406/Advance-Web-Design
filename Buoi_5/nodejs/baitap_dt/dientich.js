const tinhDienTich = () => {
  let chieudai = document.getElementById("chieudai").value;
  let chieurong = document.getElementById("chieurong").value;
  let dientich = chieudai * chieurong;
  document.getElementById("ketqua").innerText =
    "Dien tich hinh chu nhat la: " + dientich;
};
