//!  to calculate the value of this

// rules
// ! 1. If function is Invoked using new keyword then the value of this will be object

// function  x(){
//     console.log(this)
// }

// new x()

// output x {} ---> it will return an object

// ! 2. call bind apply 

function show() {
  console.log("Inside this ", this.name);
}

obj = { name: "Lion" };
hero = { name: "tiger" };
person = { name: "Modi" };

// show.call(obj); // this will take comma separated values as the parameters
// show.apply(hero); // this will take the array values as the parameters // for multiple values use array
// const newFn = show.bind(person); // it will create the new function and give the value
// newFn(); // see 


//  ! see here we are manupulating the value of this as per we want we are getting the this value 



// to call function we are having multiple methods such as
//   functionName() ,
//  new functionName() ,
// functionName.call()    //  it will take comma separated values as the parameters
// functionName.apply([]) // it will take an array as the parameters
// functionName.bind() // it will return the new function where we have adjusted the this value


// ! 3. if you are invoking the function using object then the value of this will be that object 

const  objectValues = {
    name:1,
    fn : function(){
        console.log(this.name)
    }
}

// objectValues.fn()  // see we are getting the output 1 with this we can access the name here 


// ! 4. if you are directly invoking the function 
// "use strict" //  undefined
// const fun = objectValues.fn;
// fun() // undefined 

// function showing(){ -->window objct
//     console.log(this)
// }

// showing()
// we will get output as the undefined in both the cases 