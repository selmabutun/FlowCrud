import { Component } from '@angular/core';
import { AllService } from '../../service/all.service';
import { UserDto } from '../../model/model';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.css']
})
export class UserComponent {
  selectedUser: UserDto = { username: '', email: '', password: '' };
  saving = false;
  message = '';
  isSuccess = false;

  constructor(private allService: AllService) {}

  save(): void {
    this.saving = true;
    this.message = '';

    this.allService.createUser(this.selectedUser).subscribe({
      next: (res) => {
        this.isSuccess = true;
        this.message = 'User has been successfully created.';
        this.saving = false;
        this.selectedUser = { username: '', email: '', password: '' };
      },
      error: (err) => {
        this.isSuccess = false;
        this.message = 'An error occurred while creating the user. Please try again.';
        this.saving = false;
      }
    });
  }
}

