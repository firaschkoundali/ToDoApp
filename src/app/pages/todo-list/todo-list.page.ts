import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ToastController, AlertController, IonicModule } from '@ionic/angular';
import { AuthService } from '../../services/auth';
import { TodoService, Todo } from '../../services/todo';
import { ThemeService } from '../../services/theme.service';
import { Subscription } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.page.html',
  styleUrls: ['./todo-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule]
})
export class TodoListPage implements OnInit, OnDestroy {
  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  currentUser: any = null;
  filterType: 'all' | 'pending' | 'completed' = 'all';
  searchTerm: string = '';
  isDarkMode: boolean = false;
  
  private userSubscription: Subscription = new Subscription();
  private themeSubscription: Subscription = new Subscription();

  constructor(
    private authService: AuthService,
    private todoService: TodoService,
    private themeService: ThemeService,
    private router: Router,
    private loadingController: LoadingController,
    private toastController: ToastController,
    private alertController: AlertController
  ) {}

  ngOnInit() {
    this.userSubscription = this.authService.user$.subscribe(user => {
      this.currentUser = user;
      if (user) {
        this.loadTodos();
      }
    });

    this.themeSubscription = this.themeService.darkMode$.subscribe(isDark => {
      this.isDarkMode = isDark;
    });
  }

  ngOnDestroy() {
    this.userSubscription.unsubscribe();
    this.themeSubscription.unsubscribe();
  }

  toggleDarkMode() {
    this.themeService.toggleDarkMode();
  }

  loadTodos() {
    if (this.currentUser) {
      this.todoService.getTodos(this.currentUser.uid).subscribe(todos => {
        this.todos = todos;
        this.applyFilters();
      });
    }
  }

  applyFilters() {
    let filtered = [...this.todos];

    // Apply status filter
    if (this.filterType === 'pending') {
      filtered = filtered.filter(todo => !todo.completed);
    } else if (this.filterType === 'completed') {
      filtered = filtered.filter(todo => todo.completed);
    }

    // Apply search filter
    if (this.searchTerm) {
      filtered = filtered.filter(todo => 
        todo.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        (todo.description && todo.description.toLowerCase().includes(this.searchTerm.toLowerCase()))
      );
    }

    this.filteredTodos = filtered;
  }

  onSearchChange(event: any) {
    this.searchTerm = event.detail.value;
    this.applyFilters();
  }

  onFilterChange(event: any) {
    this.filterType = event.detail.value;
    this.applyFilters();
  }

  async toggleTodo(todo: Todo) {
    try {
      await this.todoService.toggleTodo(todo.id!, !todo.completed);
      this.showToast(todo.completed ? 'Todo marked as pending' : 'Todo completed!');
    } catch (error) {
      this.showToast('Error updating todo');
    }
  }

  async deleteTodo(todo: Todo) {
    const alert = await this.alertController.create({
      header: 'Delete Todo',
      message: 'Are you sure you want to delete this todo?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Delete',
          handler: async () => {
            try {
              await this.todoService.deleteTodo(todo.id!);
              this.showToast('Todo deleted');
            } catch (error) {
              this.showToast('Error deleting todo');
            }
          }
        }
      ]
    });

    await alert.present();
  }

  goToAddTodo() {
    this.router.navigate(['/add-todo']);
  }

  editTodo(todo: Todo) {
    this.router.navigate(['/add-todo'], { queryParams: { id: todo.id } });
  }

  async signOut() {
    const alert = await this.alertController.create({
      header: 'Sign Out',
      message: 'Are you sure you want to sign out?',
      buttons: [
        {
          text: 'Cancel',
          role: 'cancel'
        },
        {
          text: 'Sign Out',
          handler: async () => {
            try {
              await this.authService.signOut();
            } catch (error) {
              this.showToast('Error signing out');
            }
          }
        }
      ]
    });

    await alert.present();
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'medium';
    }
  }

  getPriorityIcon(priority: string): string {
    switch (priority) {
      case 'high': return 'arrow-up';
      case 'medium': return 'remove';
      case 'low': return 'arrow-down';
      default: return 'help';
    }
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
