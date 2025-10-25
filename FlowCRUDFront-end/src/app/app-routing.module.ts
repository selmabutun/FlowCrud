import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { UserComponent } from './user/user.component';
import { UserListComponent } from './user-list/user-list.component';
import { ActivityComponent } from './actvitiy/actvitiy.component';
import { ActvitiyListComponent } from './actvitiy-list/actvitiy-list.component';
import { AnnouncementComponent } from './announcement/announcement.component';
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { EducationComponent } from './education/education.component';
import { EducationListComponent } from './education-list/education-list.component';
import { ProjectComponent } from './project/project.component';
import { ProjectListComponent } from './project-list/project-list.component';
const routes: Routes = [
  { path: '', component: UserComponent },
  { path: 'add-user', component: UserComponent },
  { path: 'list-users', component: UserListComponent },
  { path: 'add-activity', component: ActivityComponent },
   { path: 'list-activity', component: ActvitiyListComponent },
   { path: 'add-announcement', component: AnnouncementComponent },
   { path: 'list-announcement', component: AnnouncementListComponent },
   { path: 'add-education', component: EducationComponent },
   { path: 'list-education', component: EducationListComponent },
   { path: 'add-project', component: ProjectComponent },
   { path: 'list-project', component: ProjectListComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}






