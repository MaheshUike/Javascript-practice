let a = [];
// console.log(typeof a);
// ! here type of array is object bcz there is no such data type in javascript  everything is the object
let array = [1, 2, 3];
// console.log(typeof array);

// ! string conversion javascript ;

let stringValue = "8";
let resultValue = 4 + stringValue++;

let  booleanValue = true + 12;

let valueOfBool = Boolean(-1)


//JAVASCRIPT  automatically converts the types on the basis of the opertaion youn are doing as here we are using ++  operator just beccause of that  its considering this as the numbers operation so its giving an output  as the number
// console.log(resultValue);
// console.log(typeof resultValue);
// console.log(booleanValue) // 13 = true = 1 and 12 = 13 
// console.log(valueOfBool) // !for positive value  or negative value  you will get true as the output only for 0 you will get false





//!string conversion of an array will be like this

const arrayOfMultipleNumbers = [1, 2, 3, [4, 3, [5, 5, [[2]]]]];
// console.log(String(arrayOfMultipleNumbers))

// console.log(
//   `hello this is the string of an array ${arrayOfMultipleNumbers} hope you find this informative`
// );

// in javascript  the conversion of an array into the string wheather that array is nested or not or its a normal array //! it will return as a string without  any square brackets

// !conversion of an object to the string

let anObject = {
  name: "mahi",
  age: 20,
};

// console.log(`this is the string of an object ${anObject.toString()}`) // this will also return [object Object]

// console.log(`this is the string of an object ${anObject}`); //output this is the string of an object [object Object]

// in order to convert the object into the string you must  need to use JSON.stringify method

let stringValueOfObject = JSON.stringify(anObject);
// console.log(`this is the string of an object ${stringValueOfObject}`);



// ! for function converting into the string and type of function 

const arrayOfFunction = () => {
  console.log("greet");
};

// arrayOfFunction();

// console.log(`hello from ${arrayOfFunction()}`)

// console.log(typeof arrayOfFunction());

// ! if you convert the function into the string you will get the return value as the output  and if you tried to know the type of a function it will return  the type of function what he is returning in actual on the basis of its return value type  will be define 
