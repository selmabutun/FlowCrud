export interface UserDto {
  id?:number;
  username: string;
  password: string;
  email:string;
  uid?: string;
  status?:number;
}
export interface AnnouncementDto{
  id?:number;
  title:string;
  description:string;
  imageurl:string;
  uid?: string;
  status?:number;
}
export interface ActivityDto{
   id?:number;
  name:string;
  date:Date;
  place:string;
  imageurl:string;
  uid?: string;
  status?:number;
}
export interface EducationDto{
   id?:number;
  name:string;
  category:string;
  date:Date;
  username:string;
  uid?: string;
  status?:number;
}
export interface ProjectDto{
   id?:number;
  projectname:string;
  projectgroup:string;
  projectusers:string;
  uid?: string;
  status?:number;
}
export interface ApiResultDto<T> {
  errorMessage?: string;
  isSuccess?: boolean;
  result?: any;
  statusCode?: number;
  userMessage?: string;
  data?:any;
}
export interface LoginDto {
username:string;
password:string;
}
export interface JwtAccessResult {
  accessToken?: string;
  accessTokenExpiration: string;
  tokenType?: string;
  isSuccess: boolean;
}
export interface TokenDto{
  accessToken?: string;
  tokenType?: string;
  isSucces?: boolean
}
