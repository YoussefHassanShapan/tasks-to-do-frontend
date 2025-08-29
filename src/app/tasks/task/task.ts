import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Card } from "../../shared/card/card";
import { TaskService } from '../services/task.service';
interface TaskInterface{
     id: string,
    userId: string,
    title: string,
    summary:
      string,
    dueDate: string,
}
@Component({
  selector: 'app-task',
  imports: [DatePipe, Card],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
@Input() task!:TaskInterface;
private taskService = inject(TaskService);
onCompleteTask(){
  this.taskService.removeTask(this.task.id);
}
}
