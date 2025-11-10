// main issues with setTimeout is like will they execute in that time  we don't have garantee

// example

// setTimeout(()=>{
//     console.log("Hello from setTimeout  after  10ms")
// },10)

// this code will execute in 10ms

// but what if our javascript thread is not get free then will it execute

// then it will not execute in the time  which you have written in the setTimeout

setTimeout(() => {
  console.log("Hello from setTimeout in 2 second");
}, 2000);

let i = 0;

while (i < 1000000000) {
  i++;
}

// i = 0;
// while (i < 100000000000) {
//   i++;
// }



