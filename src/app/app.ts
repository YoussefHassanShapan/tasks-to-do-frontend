import { Component, signal } from '@angular/core';
import { DUMMY_USERS } from './user/dummy-users';
import { Header } from './header/header';
import { User } from './user/user';
import { Tasks } from './tasks/tasks';

@Component({
  selector: 'app-root',
  imports: [Header, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tasks-to-do');
    users = DUMMY_USERS;
  selectedUserId!:string;
  get SelectedUser(){
    debugger
    return this.users.find((user)=>user.id===this.selectedUserId);
  }
  onSelectUser(id:string){
this.selectedUserId = id;
  }
}
