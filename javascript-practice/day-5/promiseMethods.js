function createAsyncTask(data, time, needToReject) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (needToReject) {
        reject(data);
      } else {
        resolve(data);
      }
    }, time);
  });
}

const needToReject = true;

const p = createAsyncTask("p1", 1000 /* reject*/);
const p2 = createAsyncTask("p2", 100);
const p3 = createAsyncTask("p3", 2000);
const p4 = createAsyncTask("p4", 700, needToReject);

p.then((data) => {
  console.log(data);
});

p2.then((data) => {
  console.log(data);
});
p3.then((data) => {
  console.log(data);
});
p4.then((data) => {
  console.log(data);
});

// ! promise methods Promise.all();
// this is the method where we can execute our all promises  rather than write it one by one like  p1 p2 p3 you can write in a single line like passing the array

Promise.all([p, p2, p3, p4]).then((data) => console.log("promise all ", data));

// it will give an output in the same sequence in which you have used  or write in a array
// and the time it will take the highest time whichever promise will have it will take the  same  time
// ! measure daraback or con -> if any promise is rejected every single promise rest of that rejected promise will also get rejected

// ! Promise.allSettled([])  ---->  what it does is it will wait till all promises get resolved or rejected  if one of them get rejected it will still work it just show status is  rejected

Promise.allSettled([p, p2, p3, p4]).then((data) =>
  console.log("promise allSettled ", data)
);
// ! make sure this allsSettled method will not execute catch method  here  we don't chain it with .catch() method
// output
// (4) [{…}, {…}, {…}, {…}]
// 0
// :
// {status: 'rejected', reason: 'p1'}
// 1
// :
// {status: 'fulfilled', value: 'p2'}
// 2
// :
// {status: 'fulfilled', value: 'p3'}
// 3
// :
// {status: 'fulfilled', value: 'p4'}
// length
// :
// 4
// [[Prototype]]
// :
// Array(0)

// ! promise.race([])  // it will return the first promise  which will resolved or rejected  no matter about  the others  its about  race if resolved promise  wins  it will give that particular promise only otherwise the rejected wins it will give rejected promise

Promise.race([p, p2, p3, p4])
  .then((data) => console.log("promise race ", data))
  .catch((e) => console.log("promise race ", e));

// output is p2  cause  its having the lowest time  if it  was rejected it could have given an error

//!   Promise.any([]) it will only return all the resolved promises no matter what if it finds any rejected promise then it will discard that and the important thing is that  only the winner will be in output first successfull promise get return

Promise.any([p, p2, p3, p4])
  .then((data) => console.log("Promise.any ", data))
  .catch((e) => console.log("Promise.any", e));
