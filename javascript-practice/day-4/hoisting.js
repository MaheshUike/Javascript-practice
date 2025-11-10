console.log(age);
var age = 10;

show();

function show() {
  console.log("this is hoisting name ", name);
  var name = "Mahi";
  console.log(name);
}
