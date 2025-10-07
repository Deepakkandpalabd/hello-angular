import { Component } from '@angular/core';
import { ProjectListComponent } from './project-list/project-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProjectListComponent],
  template: `<app-project-list></app-project-list>`
})
export class AppComponent {}
