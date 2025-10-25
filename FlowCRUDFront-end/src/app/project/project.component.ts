import { Component } from '@angular/core';
import { ProjectDto } from '../../model/model';
import { AllService } from '../../service/all.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-project',
  templateUrl: './project.component.html',
  styleUrls: ['./project.component.css']
})
export class ProjectComponent {
  projects:ProjectDto[]=[];
  selected:ProjectDto={projectname:'',projectgroup:'',projectusers:''};
  message?:string = '';
  isSuccess:boolean = false;
  loading = false;
  error?: string;
    constructor(private allService: AllService) {}
    
      save(): void {
      this.error = undefined;
    
      if (!this.selected.projectname?.trim() || !this.selected.projectgroup?.trim() || !this.selected.projectusers?.trim()) {
        return;
      }
      const payload: ProjectDto = {
        ...this.selected
      };
    
      this.loading = true;
    
      this.allService.createProject(payload)
        .pipe(finalize(() => this.loading = false))
        .subscribe({
          next: (created: ProjectDto) => {
            const idx = this.projects.findIndex(a =>
              a.projectgroup.toLowerCase() === created.projectgroup.toLowerCase() &&
              a.projectname.toLowerCase() === created.projectname.toLowerCase() &&
              a.projectusers.toLowerCase() === created.projectusers.toLowerCase()
            );
    
            if (idx > -1) {
              this.projects[idx] = { ...created };
            } else {
              this.projects = [{ ...created }, ...this.projects];
            }
          
              this.isSuccess = true;
            this.message = 'Project has been successfully created.';
    
          this.selected = {projectname:'',projectgroup:'',projectusers:''};
    
            this.saveToStorage();
            this.reset();
          },
          error: (err) => {
           this.isSuccess = false;
            this.message = 'An error occurred while creating the project. Please try again.';
          }
        });
    }
    
      remove(a: ProjectDto): void {
        this.projects = this.projects.filter(x => !(x.projectname === a.projectname && x.projectgroup === a.projectgroup && x.projectusers === a.projectusers ));
        this.saveToStorage();
        if (this.isSameSelected(a)) this.reset();
      }
    
      reset(): void {
        this.selected = { projectname: '',projectgroup: '',projectusers:'' };
        }
  
    
      private saveToStorage(): void {
        const serializable = this.projects.map(a => ({ ...a}));
        localStorage.setItem('projects', JSON.stringify(serializable));
      }
    private isSameSelected(a: ProjectDto): boolean {
        return (
          a.projectname === this.selected.projectname &&
          a.projectgroup === this.selected.projectgroup&&
          a.projectusers === this.selected.projectusers 
          );
        }
    
        isEditing(): boolean {
      return this.projects.some(a =>
        a.projectname === this.selected.projectname &&
        a.projectgroup === this.selected.projectgroup &&
         a.projectusers === this.selected.projectusers 
      );
    }
    }
    
