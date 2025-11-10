// ! this is the polyfill of the promise.all

function myCreatedPromiseTask(data, time, needToReject) {
  return new Promise(function (resolve, reject) {
    setTimeout(() => {
      if (needToReject) {
        reject(data);
      } else {
        resolve(data);
      }
    }, time);
  });
}

p = myCreatedPromiseTask("p1", 1000);
p2 = myCreatedPromiseTask("p2", 100);
p3 = myCreatedPromiseTask("p3", 1500);
p4 = myCreatedPromiseTask("p4", 700);

// lets create the  pollyfille of promise.all() method ;

function myPromise(arrayOfPromise) {
  return new Promise(function (resolve, reject) {
    const result = [];
    let flag = 0;

    for (let i = 0; i < arrayOfPromise.length; i++) {
      const pr = arrayOfPromise[i];

      pr.then((data) => {
        flag++;
        result[i] = data; //added the each promise with index in array an sequential  resolved output inside of it

        if (flag === arrayOfPromise.length) {
          resolve(result);
        }
      }).catch((error) => {
        reject(error);
      });
    }
  });
}

myPromise([p, p2, p3, p4])
  .then((data) => console.log(data))
  .catch((e) => console.long(e));
