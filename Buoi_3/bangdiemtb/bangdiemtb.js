function myFunction1() {
  var a = document.getElementById("text_1").value;
  a = parseFloat(a);
  var b = document.getElementById("text_2").value;
  b = parseFloat(b);
  var c = document.getElementById("select");
  var value = c.options[c.selectedIndex].value;
  value = parseInt(value);
  var k;

  switch (value) {
    case 1:
      k = (a + b * 2) / 3;
      document.getElementById("result").value = k;
      break;
    case 2:
      k = (a * 2 + b * 3) / 5;
      document.getElementById("result").value = k;
      break;
    case 3:
      k = (a * 3 + b * 4) / 7;
      document.getElementById("result").value = k;
      break;
  }

  if (k >= 9) {
    document.getElementById("display").innerHTML = "Hoc sinh gioi";
    document.getElementById("display").style.color = "red";
  }
  if (k >= 7 && k < 9) {
    document.getElementById("display").innerHTML = "Hoc sinh kha";
    document.getElementById("display").style.color = "blue";
  }
  if (k >= 5 && k < 7) {
    document.getElementById("display").innerHTML = "Hoc sinh Trung binh";
    document.getElementById("display").style.color = "orange";
  }
  if (k < 5) {
    document.getElementById("display").innerHTML = "Hoc sinh Yeu";
    document.getElementById("display").style.color = "gray";
  }
}

function myFunction2() {
  document.getElementById("text_1").value = "";
  document.getElementById("text_2").value = "";
  document.getElementById("result").value = "";
  document.getElementById("display").innerHTML = "";
}
