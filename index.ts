



 let taskForm = document.getElementById("taskForm") as HTMLFormElement;
 let taskTitle = document.querySelector("input[type=text]") as HTMLInputElement;
 let taskDate = document.querySelector("input[type=date]")  as HTMLInputElement;
let taskTextArea = document.querySelector("textarea") as HTMLTextAreaElement;
let selectPriority = document.querySelector("select") as HTMLSelectElement;
let cancelBtn = document.getElementById("cancelBtn") as HTMLButtonElement;
let taskBtn = document.getElementById("taskBtn") as HTMLButtonElement;


taskBtn.addEventListener('click',()=>{
console.log(taskForm);
console.log(taskTitle.value);
console.log(taskDate.value );
console.log(taskTextArea.value);

});



interface Task {
  id: number;
  title: string;
  description: string;
  priority: string;
  date: string;
}



interface Tasks {
  todo: Task[];
  "in-progress": Task[];
  completed: Task[];
}


let tasks: Tasks ={
    todo:[],
    "in-progress":[],
    completed:[]
};



 function addTask (){
    const task :Task = {
           id: Date.now(),
        title: taskTitle.value,
        priority: selectPriority.value,
        date: taskDate.value,
        description: taskTextArea.value
    }

    
     tasks.todo.push(task);
      localStorage.setItem("tasks" , JSON.stringify("tasks"))
 };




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







