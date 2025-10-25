import { Component } from '@angular/core';
import { AllService } from '../../service/all.service';
import { AnnouncementDto } from '../../model/model';


@Component({
  selector: 'app-announcement',
  templateUrl: './announcement.component.html',
  styleUrls: ['./announcement.component.css']
})
export class AnnouncementComponent{
  selectedAnnouncement: AnnouncementDto = { title: '', description: '',imageurl:'' };
  saving = false;
  message = '';
  isSuccess = false;

  constructor(private allService: AllService) {}

  save(): void {
    this.saving = true;
    this.message = '';

    this.allService.createAnnouncement(this.selectedAnnouncement).subscribe({
      next: (res) => {
        this.isSuccess = true;
        this.message = 'Announcement has been successfully created.';
        this.saving = false;
        this.selectedAnnouncement = { title: '', description: '',imageurl:'' };
      },
      error: (err) => {
        this.isSuccess = false;
        this.message = 'An error occurred while creating the announcement. Please try again.';
        this.saving = false;
      }
    });
  }
}


