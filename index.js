var taskForm = document.getElementById("taskForm");
var taskTitle = document.querySelector("input[type=text]");
var taskDate = document.querySelector("input[type=date]");
var taskTextArea = document.querySelector("textarea");
var selectPriority = document.querySelector("select");
var cancelBtn = document.getElementById("cancelBtn");
var taskBtn = document.getElementById("taskBtn");
taskBtn.addEventListener('click', function () {
    console.log(taskForm);
    console.log(taskTitle.value);
    console.log(taskDate.value);
    console.log(taskTextArea.value);
});
var tasks = {
    todo: [],
    "in-progress": [],
    completed: []
};
function addTask() {
    var task = {
        id: Date.now(),
        title: taskTitle.value,
        priority: selectPriority.value,
        date: taskDate.value,
        description: taskTextArea.value
    };
    tasks.todo.push(task);
    localStorage.setItem("tasks", JSON.stringify("tasks"));
}
;
// taskBtn.addEventListener('click', () => {
//     if (!taskTitle.value.trim()) return;
//     tasks.todo.push({
//         id: Date.now(),
//         title: taskTitle.value,
//         priority: selectPriority.value,
//         date: taskDate.value,
//         description: taskTextArea.value
//     });
//     console.log(tasks.todo);
//     clearForm();
// });
// function clearForm(){
//     taskTitle.value="";
//     selectPriority.value="";
//     taskDate.value="";
//     taskTextArea.value="";
// }
// function formatDate(date: string) {
//     if (!date) return "No Date";
//     return new Date(date).toLocaleDateString("en-US", {
//         month: "short",
//         day: "numeric"
//     });
// }
