const States = {
  PENDING: "PENDING",
  FULFILLED: "FULFILLED",
  REJECT: "REJECT",
};

class MyPromise {
  #promiseState = States.PENDING;

  #handlers = [];

  constructor(callbackFunction) {
    callbackFunction(this.#resolve, this.#reject);
  }

  #resolve = (value) => {
    this.#promiseState = States.FULFILLED;
    this.#handlers.forEach((fns) => {
      fns(value);
    });
  };

  #reject(value) {}

  then(callbackThen) {
    this.#handlers.push(callbackThen);

    // this.#handlers.forEach((fns) => {
    //   fns(value);
    // });
  }

  catch(value) {}

  finally() {}
}

const PromiseObj = new MyPromise(function (resolve, reject) {
  setTimeout(() => {
    resolve("Time from MyPromise");
  }, 3000);
});

PromiseObj.then((data) => {
  console.log("Data from resolve ", data);
  console.log("I am inside the resolve block");
});
