import { Injectable } from '@angular/core';
import { Project } from './project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {
  private projects: Project[] = [
    { id: 1, title: 'Angular App', author: 'John Doe', genre: 'Web' }
  ];

  getProjects() { return this.projects; }

  addProject(project: Project) {
    project.id = Date.now();
    this.projects.push(project);
  }

  updateProject(updated: Project) {
    const index = this.projects.findIndex(p => p.id === updated.id);
    if (index !== -1) this.projects[index] = updated;
  }

  deleteProject(id: number) {
    this.projects = this.projects.filter(p => p.id !== id);
  }
}
