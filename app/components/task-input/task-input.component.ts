import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';  // ← Para [(ngModel)]
import { CommonModule } from '@angular/common';  // ← Para @if, @for
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-input',
  standalone: true,  // ← STANDALONE COMPONENT
  imports: [
    CommonModule,    // ← Directivas: @if, @for
    FormsModule      // ← [(ngModel)]
  ],
  templateUrl: './task-input.component.html',
  styleUrls: ['./task-input.component.scss']
})
export class TaskInputComponent {

  /**
   * Texto de la nueva tarea
   */
  newTaskText: string = '';

  /**
   * Descripción de la nueva tarea (opcional)
   */
  newTaskDescription: string = '';

  /**
   * EventEmitter para enviar tarea al padre
   */
  @Output() taskCreated = new EventEmitter<Task>();


  /**
   * Crear nueva tarea
   */
  onCreateTask(): void {
    // Validar
    if (this.newTaskText.trim() === '') {
      alert('⚠️ Por favor escribe una tarea');
      return;
    }

    // Crear tarea
    const newTask: Task = {
      id: Date.now(),
      title: this.newTaskText.trim(),
      description: this.newTaskDescription.trim(),
      completed: false,
      createdAt: new Date()
    };

    // Emitir al padre
    this.taskCreated.emit(newTask);

    // Limpiar inputs
    this.newTaskText = '';
    this.newTaskDescription = '';
  }

  /**
   * Detectar Enter
   */
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.onCreateTask();
    }
  }

  /**
   * Verificar si botón debe estar deshabilitado
   */
  isCreateButtonDisabled(): boolean {
    return this.newTaskText.trim() === '';
  }

  /**
   * Obtener longitud del título
   */
  get titleLength(): number {
    return this.newTaskText.length;
  }

  /**
   * Verificar si título es muy largo
   */
  get isTitleTooLong(): boolean {
    return this.titleLength > 50;
  }
}
