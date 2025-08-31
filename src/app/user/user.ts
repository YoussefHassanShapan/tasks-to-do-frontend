import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Card } from '../shared/card/card';

@Component({
  selector: 'app-user',
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
  // @Input({required:true}) avatar!:string;
  // @Input({required:true}) name!:string;
  // @Input({required:true}) id!:string;
  @Input() user!: {
    id: string;
    avatar: string;
    name: string;
  };
  @Output() select = new EventEmitter<string>();
  @Input() isSelected!: boolean;
  // avatar=input<string>();
  // name=input<string>();
  get imagePath() {
    return '/users/' + this.user.avatar;
  }
  //  imagePath=computed(()=>{
  //   return 'assets/users/users/'+this.avatar();
  // })
  onSelectUser() {
    this.select.emit(this.user.id);
  }
}
