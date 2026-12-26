let a = 5;

function Ham1() {
  let a1 = 3;
  console.log(a);
  console.log(a1);
}
function Ham2() {
  let a2 = 4;
  {
    let a3 = 30;
    console.log(a);
    console.log(a2);
    console.log(a3);
  }
  console.log(a);
  console.log(a3); // loi in a3 khong duoc vi a3 nam trong block {} cua ham2
}
function Ham3() {
  let a4 = 10;
  console.log(a);
  console.log(a4);
}
