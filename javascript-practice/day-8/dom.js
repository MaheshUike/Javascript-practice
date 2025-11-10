(
  function () {
    

  const inputId = "input_id";

  const todo = document.getElementById("todo");
  const TODO_ROW_CLASS = "todo_row"

  let todoList = [];

  // input
  const inputFiled = document.createElement("input");
  inputFiled.type = "text";
  inputFiled.placeholder = "Please Enter the todo";
  inputFiled.id = inputId;

  //button
  const button = document.createElement("button");
  button.innerText = "Add Todo";

  // add event to listen onclick functionality
  button.addEventListener("click", function () {
    const inputText = document.getElementById(inputId);
    // alert(inputText.value);
    if (!inputText.value) {
      return;
    }
    todoList = [inputText.value, ...todoList];
    inputText.value = "";
    renderList();
  });

  function renderList() {

    const previousTodo = document.getElementById("todos_id");
    if(previousTodo){
        previousTodo.remove()
    }

    const parent = document.createElement("div");
    parent.setAttribute("id","todos_id")
    todoList.forEach((todo, index) => {
      const elem = document.createElement("div");
      elem.className = TODO_ROW_CLASS
      elem.addEventListener("click", function () {
        todoList = todoList.filter((_, i) => i !== index);
        // const allTodos = document.getElementsByClassName(TODO_ROW_CLASS);
        // allTodos[index].remove()
        renderList()
      });
      elem.innerText = todo;
      parent.append(elem);
    });
    addToUI(parent);
  }

  //todo div

  addToUI(inputFiled);
  addToUI(button);

  function addToUI(element) {
    todo.append(element);
  }
}
)();
