function show() {
  console.log("Hello from show function ");
}

function message(callback) {
  callback();
}

message(show);

console.log(typeof message);
