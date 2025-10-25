using AutoMapper;
using Entities.Concrete;
using ModelDTO.Activity;
using ModelDTO.Announcement;
using ModelDTO.Education;
using ModelDTO.Project;
using ModelDTO.User;

namespace BusinessLayer.AutoMapper.Profiles
{
	public class MapProfile : Profile
	{
		public MapProfile() 
		{ 
			CreateMap<UserDto , TUser>().ReverseMap();
			CreateMap<ProjectDto , TProject>().ReverseMap();
			CreateMap<ActivityDto , TActivity>().ReverseMap();
			CreateMap<AnnouncementDto , TAnnouncement>().ReverseMap();
			CreateMap<EducationDto , TEducation>().ReverseMap();
		}
	}
}
