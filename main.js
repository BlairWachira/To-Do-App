let tasks = []
function add_Task() {
  let input = document.getElementById("list_id")
  let user_task = input.value.trim();
  if (user_task == "") {
    alert("please enter a task")
    return;
  }
  tasks.push(user_task)
  display_task()
  input.value = "";
}

function display_task() {
  let out_tasks = ""
  for (let i = 0; i < tasks.length; i++) {
    out_tasks += "<input type='checkbox'>" + tasks[i] + "<button onclick='remove_task(" + i + ")'>🗑️</button>" + "<br>"
  }
  document.getElementById("out_list").innerHTML = out_tasks;
}

function remove_task(index) {
  tasks.splice(index, 1);
  display_task();
}

function clear_all() {
  document.getElementById("out_list").innerHTML = ""
  tasks = []
}

function lights() {
  document.body.classList.toggle("dark-mode")
  let button_text = document.getElementById("button_id")
  if (document.body.classList.contains("dark-mode")) {
    button_text.innerText = "light mode ☀️"
  }
  else {
    button_text.innerText = "dark mode 🌑"
  }
}