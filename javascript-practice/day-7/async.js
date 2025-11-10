function FakeAxios() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Data Fetched ");
    }, 3000);
  });
}

// calling the promise
// FakeAxios().then((data) => {
//   console.log(data);
// });

// output will be Data Fetched this is how we consume promise normally

// let's consume promise using async await

async function AsyncFunction() {
  const data = await FakeAxios();
  console.log("this is the async ", data);
}


AsyncFunction()

// output
//  Data Fetched 
// this is the async  Data Fetched 
// ! this is how we can consume the promise using the async and await 

// ! whenever you try to log  the empthy async  function it will always return promise 

function NoAsync(){
}
console.log(NoAsync())
// output : undefined 
// ! empty function if logged it will always  gives an undefined


// ! whenever you try to log  the empthy async  function it will always return promise

async function YesASync(){}

console.log(YesASync())
// output : Promise { undefined }