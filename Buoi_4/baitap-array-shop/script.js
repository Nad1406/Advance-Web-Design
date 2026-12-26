var women = [
  {
    id: 1,
    name: "Quần jean nữ",
    code: "KO0002",
    price: "269.000 vnđ",
    oldPrice: "370.000 vnđ",
    image: "images/women-1.png",
  },
  {
    id: 2,
    name: "Áo khoác nữ",
    code: "VN0002",
    price: "249.000 vnđ",
    oldPrice: "369.000 vnđ",
    image: "images/women-2.jpg",
  },
  {
    id: 3,
    name: "Áo phông nữ",
    code: "US0002",
    price: "159.000 vnđ",
    oldPrice: "390.000 vnđ",
    image: "images/women-3.jpg",
  },
];

var men = [
  {
    id: 1,
    name: "The Cosmo (Đen) Quần short khaki",
    code: "TC1025011BA",
    price: "250.000 vnđ",
    image: "images/men-1.jpg",
  },
  {
    id: 2,
    name: "Quần baggy đen sang trọng QQ",
    code: "TC1025012BA",
    price: "398.000 vnđ",
    image: "images/men-2.jpg",
  },
  {
    id: 3,
    name: "Áo sơ mi trắng nam",
    code: "TC1025013BA",
    price: "300.000 vnđ",
    image: "images/men-3.jpg",
  },
  {
    id: 4,
    name: "Áo polo phối quần short",
    code: "TC1025014BA",
    price: "300.000 vnđ",
    image: "images/men-4.jpg",
  },
];

function listProducts() {
  var womenHTML = "";
  for (let i = 0; i < women.length; i++) {
    var demo = '<div class="col-4 mb-4">';
    demo += '<div class="card">';
    demo += '<img src="' + women[i].image + '" class="card-img-top">';
    demo += '<div class="card-body d-flex flex-column">';
    demo +=
      '<h5 class="card-title">' +
      women[i].name +
      " - " +
      women[i].code +
      "</h5>";
    demo +=
      '<p class="card-text">' +
      women[i].price +
      " <del>" +
      women[i].oldPrice +
      "</del></p>";
    demo +=
      '<button class="btn btn-pink mt-auto align-self-start" onclick="order()">Đặt mua</button>';
    demo += "</div></div></div>";
    womenHTML += demo;
  }
  document.getElementById("women").innerHTML = womenHTML;

  var menHTML = "";
  for (let i = 0; i < men.length; i++) {
    var demo = '<div class="col-3 mb-4">';
    demo += '<div class="card">';
    demo += '<img src="' + men[i].image + '" class="card-img-top">';
    demo += '<div class="card-body d-flex flex-column">';
    demo += '<h5 class="card-title">' + men[i].name + "</h5>";
    demo += '<p class="card-text">' + men[i].price + "</p>";
    demo +=
      '<button class="btn btn-pink mt-auto align-self-start" onclick="order()">Đặt mua</button>';
    demo += "</div></div></div>";
    menHTML += demo;
  }
  document.getElementById("men").innerHTML = menHTML;
}

function order() {
  alert("Thank you for your order!");
}
