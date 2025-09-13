import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/auth-loading',
    pathMatch: 'full'
  },
  {
    path: 'auth-loading',
    loadComponent: () => import('./components/auth-loading/auth-loading.component').then( m => m.AuthLoadingComponent)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.page').then( m => m.RegisterPage)
  },
  {
    path: 'todo-list',
    loadComponent: () => import('./pages/todo-list/todo-list.page').then( m => m.TodoListPage)
  },
  {
    path: 'add-todo',
    loadComponent: () => import('./pages/add-todo/add-todo.page').then( m => m.AddTodoPage)
  },
  {
    path: 'tabs',
    loadChildren: () => import('./tabs/tabs.module').then(m => m.TabsPageModule)
  }
];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
