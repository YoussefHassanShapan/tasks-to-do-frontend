import { CommonModule } from '@angular/common';
import { Component, inject, Input, OnInit } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './task/new-task/new-task';
import { TaskService } from './services/task.service';

@Component({
  selector: 'app-tasks',
  imports: [CommonModule, Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks implements OnInit{
  @Input() name!: string;
  @Input() userId!: string;
  isAddingTask = false;
  private taskService = inject(TaskService);
 constructor(){
  
  }
  ngOnInit(): void {
    this.taskService.getAllTasks().subscribe({
    next(data){
      console.log(data);
      
    }
  });
  }
  get selectedUserTasks() {
    return this.taskService.getUserTasks(this.userId);
  }
  onTaskCompleted(id: string) {
    // const tasks = this.taskService.getUserTasks(this.userId)
    // tasks.filter((task)=>task.id!=id);
  }
  onStartAddTask() {
    this.isAddingTask = true;
  }
  onCloseAddTask() {
    this.isAddingTask = false;
  }
}
