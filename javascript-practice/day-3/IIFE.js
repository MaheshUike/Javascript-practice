// interview question

// for(var i = 0 ; i<10 ; i++){
//     setTimeout(()=>{
//         console.log(i)
//     },100)
// }

// ! see its giving  directly 10 without even starting from 1 to 10 it will give 10 times 10 10
// 10
// 10
// 10
// 10
// 10
// 10
// 10

// ! alternate way to do this is  using let  as let creates a block scope so its will be easy

// for (let i = 0; i < 10; i++) {
//   setTimeout(() => {
//     console.log(i);
//   }, 100);
// }

// output 
// 0
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9


// ! but i dont want using let  i want using var only in this scenario  we need to use IIFE 

for(var i = 0 ; i<10 ; i++){
    (function(J){
        setTimeout(()=>{
            console.log(J)
        },100)
    })(i)
}


// here we are creating immediately invoking function which will get i as the parameter here and function gets J as the parameter and then it will give as  the desired output 


// output 
// 0
// 1
// 2
// 3
// 4
// 5
// 6
// 7
// 8
// 9
