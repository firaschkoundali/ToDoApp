import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { LoadingController, ToastController, IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth';
import { TodoService, Todo } from '../../services/todo';
import { ThemeService } from '../../services/theme.service';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-add-todo',
  templateUrl: './add-todo.page.html',
  styleUrls: ['./add-todo.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class AddTodoPage implements OnInit, OnDestroy {
  todoForm: FormGroup;
  isEditMode = false;
  todoId: string | null = null;
  currentUser: any = null;
  isDarkMode: boolean = false;
  
  private themeSubscription: Subscription = new Subscription();

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private todoService: TodoService,
    private themeService: ThemeService,
    private router: Router,
    private route: ActivatedRoute,
    private loadingController: LoadingController,
    private toastController: ToastController
  ) {
    this.todoForm = this.formBuilder.group({
      title: ['', [Validators.required, Validators.minLength(1)]],
      description: [''],
      priority: ['medium', [Validators.required]],
      dueDate: ['']
    });
  }

  ngOnInit() {
    // Subscribe to auth state changes
    this.authService.user$.subscribe(user => {
      this.currentUser = user;
      if (user && this.isEditMode && this.todoId) {
        this.loadTodoForEdit();
      }
    });
    
    // Subscribe to theme changes
    this.themeSubscription = this.themeService.darkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
    
    // Check if we're editing an existing todo
    this.route.queryParams.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.todoId = params['id'];
        if (this.currentUser) {
          this.loadTodoForEdit();
        }
      }
    });
  }

  ngOnDestroy() {
    this.themeSubscription.unsubscribe();
  }

  async loadTodoForEdit() {
    if (this.todoId && this.currentUser) {
      const loading = await this.loadingController.create({
        message: 'Loading todo...'
      });
      await loading.present();

      try {
        // Get the todo from the service
        this.todoService.getTodos(this.currentUser.uid).subscribe(todos => {
          const todo = todos.find(t => t.id === this.todoId);
          if (todo) {
            this.todoForm.patchValue({
              title: todo.title,
              description: todo.description || '',
              priority: todo.priority,
              dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().split('T')[0] : ''
            });
          }
          loading.dismiss();
        });
      } catch (error) {
        loading.dismiss();
        this.showToast('Error loading todo');
      }
    }
  }

  async saveTodo() {
    if (!this.currentUser) {
      this.showToast('You must be logged in to save todos');
      return;
    }
    
    if (this.todoForm.valid) {
      const loading = await this.loadingController.create({
        message: this.isEditMode ? 'Updating todo...' : 'Creating todo...'
      });
      await loading.present();

      try {
        const formData = this.todoForm.value;
        const todoData = {
          title: formData.title.trim(),
          description: formData.description?.trim() || '',
          priority: formData.priority,
          completed: false,
          userId: this.currentUser.uid,
          dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined
        };

        if (this.isEditMode && this.todoId) {
          await this.todoService.updateTodo(this.todoId, todoData);
          this.showToast('Todo updated successfully!');
        } else {
          await this.todoService.addTodo(todoData);
          this.showToast('Todo created successfully!');
        }

        await loading.dismiss();
        this.router.navigate(['/todo-list']);
      } catch (error) {
        await loading.dismiss();
        this.showToast('Error saving todo');
      }
    }
  }

  cancel() {
    this.router.navigate(['/todo-list']);
  }

  private async showToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000,
      position: 'bottom'
    });
    await toast.present();
  }
}
