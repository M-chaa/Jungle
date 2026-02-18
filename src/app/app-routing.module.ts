import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './Core/home/home.component';
import { RegisterComponent } from './Core/register/register.component';
import { LoginComponent } from './Core/login/login.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },   // ✅ pas de '/home'
  { path: 'home', component: HomeComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },

  // ✅ BACK-OFFICE sous /backoffice/...
  {
    path: 'backoffice',
    loadChildren: () =>
      import('./BackOffice/app.routes').then((m) => m.routes),
  },

  // (optionnel) 404
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}