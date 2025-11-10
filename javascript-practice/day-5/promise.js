const p1 = new Promise(function (resolve, reject) {
  setTimeout(() => {
    console.log("Done");
    resolve("Promies done Mahi");
  },10);
});


console.log(p1)

// console.log(typeof p1); its anm object promise is an object

// p1.then(function (data) {
//   console.log("from then", data);
//   console.log(data);
// });

// inside the then block the whatever the stuff you have written inside the resolve block will be consider as the  data or the parameter value 

