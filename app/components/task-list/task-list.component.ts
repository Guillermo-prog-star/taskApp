import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';  // ← Para @if, @for
import { Task } from '../../models/task.model';
import { TaskInputComponent } from '../task-input/task-input.component';

@Component({
  selector: 'app-task-list',
  standalone: true,  // ← STANDALONE COMPONENT
  imports: [
    CommonModule,          // ← Directivas: @if, @for
    TaskInputComponent     // ← Componente hijo
  ],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.scss']
})
export class TaskListComponent {

  /**
   * Array de tareas
   */
  tasks: Task[] = [];

  /**
   * Estadísticas
   */
  get totalTasks(): number {
    return this.tasks.length;
  }

  get completedTasks(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pendingTasks(): number {
    return this.tasks.filter(task => !task.completed).length;
  }


  /**
   * Recibir tarea del hijo
   */
  addTask(task: Task): void {
    console.log('📥 Nueva tarea recibida:', task);
    this.tasks.push(task);
  }

  /**
   * Marcar tarea como completada
   */
  toggleTaskComplete(taskId: number): void {
    const task = this.tasks.find(t => t.id === taskId);
    if (task) {
      task.completed = !task.completed;
    }
  }

  /**
   * Eliminar tarea
   */
  deleteTask(taskId: number): void {
    const confirmDelete = confirm('¿Estás seguro de eliminar esta tarea?');
    if (confirmDelete) {
      this.tasks = this.tasks.filter(task => task.id !== taskId);
    }
  }

  /**
   * Imprimir información de tarea
   */
  printTaskInfo(task: Task, type: 'name' | 'status' | 'description'): void {
    switch (type) {
      case 'name':
        alert(`📌 Nombre: ${task.title}`);
        break;
      case 'status':
        const status = task.completed ? 'Completada ✅' : 'Pendiente ⏳';
        alert(`📊 Estado: ${status}`);
        break;
      case 'description':
        alert(`📝 Descripción: ${task.description || 'Sin descripción'}`);
        break;
    }
  }

  /**
   * TrackBy para optimizar @for
   */
  trackByTaskId(index: number, task: Task): number {
    return task.id;
  }
}
