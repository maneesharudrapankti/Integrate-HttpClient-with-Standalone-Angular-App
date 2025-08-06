import { Component } from '@angular/core';
import { UserListComponent } from './user-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UserListComponent],
  template: `
    <h1>Standalone Angular + HttpClient</h1>
    <app-user-list></app-user-list>
  `
})
export class AppComponent {}