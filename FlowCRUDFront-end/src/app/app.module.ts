import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { UserComponent } from './user/user.component';
import { AppRoutingModule } from './app-routing.module';
import { UserListComponent } from './user-list/user-list.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { EducationComponent } from './education/education.component';
import { AnnouncementComponent } from './announcement/announcement.component';
import { ProjectComponent } from './project/project.component';
import { ActivityComponent } from './actvitiy/actvitiy.component';
import { ActvitiyListComponent } from './actvitiy-list/actvitiy-list.component';
import { AnnouncementListComponent } from './announcement-list/announcement-list.component';
import { EducationListComponent } from './education-list/education-list.component';
import { ProjectListComponent } from './project-list/project-list.component';

@NgModule({
  declarations: [
    AppComponent,
    SidebarComponent,
    UserComponent,
    UserListComponent,
    ActivityComponent,
    EducationComponent,
    AnnouncementComponent,
    ProjectComponent,
    ActvitiyListComponent,
    AnnouncementListComponent,
    EducationListComponent,
    ProjectListComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    HttpClientModule,
    RouterModule
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}












