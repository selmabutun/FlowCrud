import { Injectable } from '@angular/core';
import { HttpClient} from '@angular/common/http';
import { map, Observable, tap } from 'rxjs';
import { ActivityDto, AnnouncementDto, ApiResultDto,EducationDto,ProjectDto,UserDto } from '../model/model';



@Injectable({ providedIn: 'root' })
export class AllService {
  private apiUrl = 'https://localhost:7123/api';
  constructor(private http: HttpClient) {}

//#region User
public  getAllUsers(): Observable<UserDto[]> {
  return this.http
    .get<ApiResultDto<UserDto[]>>(`${this.apiUrl}/User/GetUsers`)
    .pipe(map(res => res?.result ?? []));
}

public createUser(user: UserDto): Observable<UserDto> {
  return this.http
    .post<ApiResultDto<UserDto>>(`${this.apiUrl}/User/CreateUser`, user)
    .pipe(map(res => res?.result as UserDto));
}

public updateUser(user:UserDto):Observable<UserDto>{
    return this.http
    .put<ApiResultDto<UserDto>>(`${this.apiUrl}/User/UpdateUser`, user)
    .pipe(map(res => res?.result as UserDto));
}

  public deleteUser(guid: string): Observable<ApiResultDto<UserDto>> {
    return this.http.
    put<ApiResultDto<UserDto>>(`${this.apiUrl}/User/DeleteUser/${guid}`,{})
    .pipe(map(res => res?.result));
  }
//#endregion



public  getAllActivity(): Observable<ActivityDto[]> {
  return this.http
    .get<ApiResultDto<ActivityDto[]>>(`${this.apiUrl}/Activity/GetActivity`)
    .pipe(map(res => res?.result ?? []));
}

public createActivity(activity: ActivityDto): Observable<ActivityDto> {
  return this.http
    .post<ApiResultDto<ActivityDto>>(`${this.apiUrl}/Activity/CreateActivity`, activity)
    .pipe(map(res => res?.result as ActivityDto));
}

public updateActivity(activity:ActivityDto):Observable<ActivityDto>{
    return this.http
    .put<ApiResultDto<ActivityDto>>(`${this.apiUrl}/Activity/UpdateActivity`, activity)
    .pipe(map(res => res?.result as ActivityDto));
}

  public deleteActivity(guid: string): Observable<ApiResultDto<ActivityDto>> {
    return this.http.
    put<ApiResultDto<ActivityDto>>(`${this.apiUrl}/Activity/DeleteActivity/${guid}`,{})
    .pipe(map(res => res?.result));
  }
  

public  getAllAnnouncement(): Observable<AnnouncementDto[]> {
  return this.http
    .get<ApiResultDto<AnnouncementDto[]>>(`${this.apiUrl}/Announcement/GetAnnouncement`)
    .pipe(map(res => res?.result ?? []));
}

public createAnnouncement(announcement: AnnouncementDto): Observable<AnnouncementDto> {
  return this.http
    .post<ApiResultDto<AnnouncementDto>>(`${this.apiUrl}/Announcement/CreateAnnouncement`, announcement)
    .pipe(map(res => res?.result as AnnouncementDto));
}

public updateAnnouncement(announcement:AnnouncementDto):Observable<AnnouncementDto>{
    return this.http
    .put<ApiResultDto<AnnouncementDto>>(`${this.apiUrl}/Announcement/UpdateAnnouncement`, announcement)
    .pipe(map(res => res?.result as AnnouncementDto));
}

  public deleteAnnouncement(guid: string): Observable<ApiResultDto<AnnouncementDto>> {
    return this.http.
    put<ApiResultDto<AnnouncementDto>>(`${this.apiUrl}/Announcement/DeleteAnnouncement/${guid}`,{})
    .pipe(map(res => res?.result));
  }
  //#endregion

    //#region Education
public  getAllEducation(): Observable<EducationDto[]> {
  return this.http
    .get<ApiResultDto<EducationDto[]>>(`${this.apiUrl}/Education/GetEducation`)
    .pipe(map(res => res?.result ?? []));
}

public createEducation(education: EducationDto): Observable<EducationDto> {
  return this.http
    .post<ApiResultDto<EducationDto>>(`${this.apiUrl}/Education/CreateEducation`, education)
    .pipe(map(res => res?.result as EducationDto));
}

public updateEducation(education:EducationDto):Observable<EducationDto>{
    return this.http
    .put<ApiResultDto<EducationDto>>(`${this.apiUrl}/Education/UpdateEducation`, education)
    .pipe(map(res => res?.result as EducationDto));
}

  public deleteEducation(guid: string): Observable<ApiResultDto<EducationDto>> {
    return this.http.
    put<ApiResultDto<EducationDto>>(`${this.apiUrl}/Education/DeleteEducation/${guid}`,{})
    .pipe(map(res => res?.result));
  }
  //#endregion

//#region Project
  public  getAllProject(): Observable<ProjectDto[]> {
  return this.http
    .get<ApiResultDto<ProjectDto[]>>(`${this.apiUrl}/Project/GetProjects`)
    .pipe(map(res => res?.result ?? []));
}

public createProject(project: ProjectDto): Observable<ProjectDto> {
  return this.http
    .post<ApiResultDto<ProjectDto>>(`${this.apiUrl}/Project/CreateProject`, project)
    .pipe(map(res => res?.result as ProjectDto));
}

public updateProject(project:ProjectDto):Observable<ProjectDto>{
    return this.http
    .put<ApiResultDto<ProjectDto>>(`${this.apiUrl}/Project/UpdateProject`, project)
    .pipe(map(res => res?.result as ProjectDto));
}

  public deleteProject(guid: string): Observable<ApiResultDto<ProjectDto>> {
    return this.http.
    put<ApiResultDto<ProjectDto>>(`${this.apiUrl}/Project/DeleteProject/${guid}`,{})
    .pipe(map(res => res?.result));
  }
  //#endregion
}
