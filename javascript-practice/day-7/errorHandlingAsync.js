// ! there are multiple ways to handle the error in  the async await
// ! try catch
// ! .catch
// ! utility function


function myPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject("Data failed");
    }, 3000);
  });
}

// async function getData(){
//     const data = await myPromise();
//     console.log(data);
// }

// getData()

// output  errorHandlingAsync.js:19 Uncaught (in promise) Data failed

// ! try catch ---> 3rd best way to handle the error

// async function getData() {
//   try {
//     const data = await myPromise();
//     console.log(data);
//   } catch (e) {
//     console.log("error handled try catch ", e);
//   }
// }

// getData();

// output : error handled try catch  Data failed

//! .catch() method ---> 2nd best method to handle the error

// async function getData() {
//   const data = await myPromise().catch((e) => {
//     console.log("catch block error handling ", e);
//   });
// }

// getData();

// output : catch block error handling  Data failed

// ! utility function  ---> best method to handle the methods in async await

// ! create a utility function and pass and use it

async function myUtilityErrorHandler(callbackFunction) {
  try {
    const data = await callbackFunction(); // here you are calling the function that we are going to pass here as callback function
    return [data, null];
    //  if the output is there then it will give the output using this return array data =  [resolved message , null ]
  } catch (error) {
    return [null, error];
    // if there are any error then data = [null, error message ]
  }
}

async function getData() {
  const data = await myUtilityErrorHandler(myPromise);
  console.log(data);
}

getData();

// output
//  [
//     null,
//     "Data failed"
// ]
