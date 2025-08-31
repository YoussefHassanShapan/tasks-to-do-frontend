import { HttpBackend, HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Task_API } from '../../core/api/apiconfig/task-api';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  httpService = inject(HttpClient);
  baseUrl = `${environment.baseUrl}`;
  apiUrl =Task_API;
  constructor() {
    const tasks = localStorage.getItem('tasks');
    if (tasks) {
      this.tasks = JSON.parse(tasks);
    }
  }

  private tasks = [
    {
      id: 't1',
      userId: 'u1',
      title: 'Master Angular',
      summary: 'Learn all the basic and advanced features of Angular & how to apply them.',
      dueDate: '2025-12-31',
    },
    {
      id: 't2',
      userId: 'u3',
      title: 'Build first prototype',
      summary: 'Build a first prototype of the online shop website',
      dueDate: '2024-05-31',
    },
    {
      id: 't3',
      userId: 'u3',
      title: 'Prepare issue template',
      summary: 'Prepare and describe an issue template which will help with project management',
      dueDate: '2024-06-15',
    },
  ];
getAllTasks(){
  return this.httpService.get(this.baseUrl + this.apiUrl.task.get);
}
  getUserTasks(userId: string) {
    // return this.httpService.get(this.baseUrl+this.apiUrl.task.getID+userId);
     return this.tasks.filter((task) => task.userId === userId);
  }
  addTask(tasdData: any, userId: string) {
    this.tasks.unshift({
      id: new Date().getTime().toString(),
      title: tasdData.titel,
      summary: tasdData.summary,
      userId: userId,
      dueDate: tasdData.dueDate,
    });
    this.saveTasks();
  }
  removeTask(id: string) {
    this.tasks = this.tasks.filter((task) => task.id != id);
    this.saveTasks();
  }
  private saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }
}
