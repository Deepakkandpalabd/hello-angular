import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../project.service';
import { Project } from '../project.model';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './project-list.html',
  styleUrls: ['./project-list.css']
})
export class ProjectListComponent {
deleteProject(id: number) {
  this.service.deleteProject(id);
}
resetForm() {
  this.current = { id: 0, title: '', author: '', genre: '' };
}
  current: Project = { id: 0, title: '', author: '', genre: '' };
  searchText = '';

  constructor(public service: ProjectService) {}

  get projects() { return this.service.getProjects(); }

  filteredProjects() {
    return this.projects.filter(p =>
      p.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      p.author.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  saveProject() {
    if (this.current.id) this.service.updateProject(this.current);
    else this.service.addProject({ ...this.current });
    this.resetForm();
  }

editProject(project: Project) {
  this.current = { ...project };
}
}