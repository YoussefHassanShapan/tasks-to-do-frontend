import { CommonModule } from '@angular/common';
import { Component, inject, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from "./task/new-task/new-task";
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class Tasks {
@Input() name!:string;
@Input() userId!:string;
isAddingTask=false;
private taskService = inject(TaskService);

get selectedUserTasks(){
  return this.taskService.getUserTasks(this.userId);
}
onTaskCompleted(id:string){
// const tasks = this.taskService.getUserTasks(this.userId)
// tasks.filter((task)=>task.id!=id);
}
onStartAddTask(){
this.isAddingTask=true;
}
onCloseAddTask(){
  this.isAddingTask = false;
}

}
