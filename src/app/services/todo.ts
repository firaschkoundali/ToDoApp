import { Injectable, inject, runInInjectionContext, EnvironmentInjector } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, updateDoc, deleteDoc, query, where, orderBy } from '@angular/fire/firestore';
import { Observable, map } from 'rxjs';

export interface Todo {
  id?: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
  userId: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: Date;
}

interface FirestoreTodo {
  id?: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: any;
  updatedAt: any;
  userId: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: any;
}

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private collectionName = 'todos';
  private firestore = inject(Firestore);
  private injector = inject(EnvironmentInjector);

  private convertFirestoreTodo(firestoreTodo: FirestoreTodo): Todo {
    return {
      ...firestoreTodo,
      createdAt: firestoreTodo.createdAt?.toDate ? firestoreTodo.createdAt.toDate() : new Date(firestoreTodo.createdAt),
      updatedAt: firestoreTodo.updatedAt?.toDate ? firestoreTodo.updatedAt.toDate() : new Date(firestoreTodo.updatedAt),
      dueDate: firestoreTodo.dueDate?.toDate ? firestoreTodo.dueDate.toDate() : (firestoreTodo.dueDate ? new Date(firestoreTodo.dueDate) : undefined)
    };
  }

  // Get all todos for a user
  getTodos(userId: string): Observable<Todo[]> {
    return new Observable(observer => {
      runInInjectionContext(this.injector, () => {
        const todosRef = collection(this.firestore, this.collectionName);
        // Use a simpler query without orderBy while index is building
        const q = query(todosRef, where('userId', '==', userId));
        collectionData(q, { idField: 'id' }).pipe(
          map((todos: any[]) => {
            const convertedTodos = todos.map(todo => this.convertFirestoreTodo(todo as FirestoreTodo));
            // Sort in memory as a temporary workaround
            return convertedTodos.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
          })
        ).subscribe({
          next: (todos) => observer.next(todos),
          error: (error) => observer.error(error),
          complete: () => observer.complete()
        });
      });
    });
  }

  // Add a new todo
  async addTodo(todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt'>): Promise<void> {
    return runInInjectionContext(this.injector, async () => {
      const now = new Date();
      const todoData = {
        ...todo,
        createdAt: now,
        updatedAt: now
      };
      
      const todosRef = collection(this.firestore, this.collectionName);
      await addDoc(todosRef, todoData);
    });
  }

  // Update a todo
  async updateTodo(todoId: string, updates: Partial<Todo>): Promise<void> {
    return runInInjectionContext(this.injector, async () => {
      const updateData = {
        ...updates,
        updatedAt: new Date()
      };
      
      const todoRef = doc(this.firestore, this.collectionName, todoId);
      await updateDoc(todoRef, updateData);
    });
  }

  // Delete a todo
  async deleteTodo(todoId: string): Promise<void> {
    return runInInjectionContext(this.injector, async () => {
      const todoRef = doc(this.firestore, this.collectionName, todoId);
      await deleteDoc(todoRef);
    });
  }

  // Toggle todo completion status
  async toggleTodo(todoId: string, completed: boolean): Promise<void> {
    await this.updateTodo(todoId, { completed, updatedAt: new Date() });
  }

  // Get todos by priority
  getTodosByPriority(userId: string, priority: 'low' | 'medium' | 'high'): Observable<Todo[]> {
    return new Observable(observer => {
      runInInjectionContext(this.injector, () => {
        const todosRef = collection(this.firestore, this.collectionName);
        const q = query(todosRef, 
          where('userId', '==', userId),
          where('priority', '==', priority),
          orderBy('createdAt', 'desc')
        );
        collectionData(q, { idField: 'id' }).pipe(
          map((todos: any[]) => todos.map(todo => this.convertFirestoreTodo(todo as FirestoreTodo)))
        ).subscribe({
          next: (todos) => observer.next(todos),
          error: (error) => observer.error(error),
          complete: () => observer.complete()
        });
      });
    });
  }

  // Get completed todos
  getCompletedTodos(userId: string): Observable<Todo[]> {
    return new Observable(observer => {
      runInInjectionContext(this.injector, () => {
        const todosRef = collection(this.firestore, this.collectionName);
        const q = query(todosRef, 
          where('userId', '==', userId),
          where('completed', '==', true),
          orderBy('createdAt', 'desc')
        );
        collectionData(q, { idField: 'id' }).pipe(
          map((todos: any[]) => todos.map(todo => this.convertFirestoreTodo(todo as FirestoreTodo)))
        ).subscribe({
          next: (todos) => observer.next(todos),
          error: (error) => observer.error(error),
          complete: () => observer.complete()
        });
      });
    });
  }

  // Get pending todos
  getPendingTodos(userId: string): Observable<Todo[]> {
    return new Observable(observer => {
      runInInjectionContext(this.injector, () => {
        const todosRef = collection(this.firestore, this.collectionName);
        const q = query(todosRef, 
          where('userId', '==', userId),
          where('completed', '==', false),
          orderBy('createdAt', 'desc')
        );
        collectionData(q, { idField: 'id' }).pipe(
          map((todos: any[]) => todos.map(todo => this.convertFirestoreTodo(todo as FirestoreTodo)))
        ).subscribe({
          next: (todos) => observer.next(todos),
          error: (error) => observer.error(error),
          complete: () => observer.complete()
        });
      });
    });
  }
}
