import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Output() close = new EventEmitter();
  @Input() userId!: string;
  enteredTitle = '';
  enteredDate = '';
  enteredSummary = '';
  private taskService = inject(TaskService);
  onClose() {
    this.close.emit();
  }
  onSubmit() {
    this.taskService.addTask(
      {
        titel: this.enteredTitle,
        summary: this.enteredSummary,
        date: this.enteredDate,
      },
      this.userId
    );
    this.close.emit();
  }
}
