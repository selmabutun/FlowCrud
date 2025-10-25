import { Component, OnInit } from '@angular/core';
import { ActivityDto } from '../../model/model';
import { AllService } from '../../service/all.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-activity',
   templateUrl: './actvitiy.component.html',
  styleUrls: ['./actvitiy.component.css']
})

export class ActivityComponent implements OnInit{
  activities: ActivityDto[] = [];
  selected: ActivityDto = { name: '', date: new Date(), place: '', imageurl: '' };
  message = '';
  isSuccess = false;
  selectedDateStr = this.toInputDate(this.selected.date);
loading = false;
error?: string;
  constructor(private allService: AllService) {}
  ngOnInit(): void {
    this.loadFromStorage();
  }

  save(): void {
  this.error = undefined;
  const d = this.fromInputDate(this.selectedDateStr);
  this.selected.date = d;

  if (!this.selected.name?.trim() || !this.selected.place?.trim() || !this.selectedDateStr) {
    return;
  }
  const payload: ActivityDto = {
    ...this.selected,
    // @ts-ignore - tipiniz string ise modelde güncelleyin
    date: new Date(d).toISOString(),
  };

  this.loading = true;

  this.allService.createActivity(payload)
    .pipe(finalize(() => this.loading = false))
    .subscribe({
      next: (created: ActivityDto) => {
        const idx = this.activities.findIndex(a =>
          a.name.toLowerCase() === created.name.toLowerCase() &&
          a.place.toLowerCase() === created.place.toLowerCase() &&
          this.sameDay(new Date(a.date as any), new Date(created.date as any))
        );

        if (idx > -1) {
          this.activities[idx] = { ...created };
        } else {
          this.activities = [{ ...created }, ...this.activities];
        }
      
          this.isSuccess = true;
        this.message = 'Activity has been successfully created.';

      this.selected = { name: '', date: new Date(), place: '', imageurl: '' };

        this.saveToStorage();
        this.reset();
      },
      error: (err) => {
       this.isSuccess = false;
        this.message = 'An error occurred while creating the activity. Please try again.';
      }
    });
}

  remove(a: ActivityDto): void {
    this.activities = this.activities.filter(x => !(x.name === a.name && x.place === a.place && this.sameDay(x.date, a.date)));
    this.saveToStorage();
    if (this.isSameSelected(a)) this.reset();
  }

  reset(): void {
    this.selected = { name: '', date: new Date(), place: '', imageurl: '' };
    this.selectedDateStr = this.toInputDate(this.selected.date);
  }

  private loadFromStorage(): void {
    const raw = localStorage.getItem('activities');
    if (!raw) return;
    try {
      const parsed = JSON.parse(raw) as Array<Omit<ActivityDto, 'date'> & { date: string }>;
      this.activities = parsed.map(p => ({ ...p, date: new Date(p.date) }));
    } catch {
      this.activities = [];
    }
  }

  private saveToStorage(): void {
    const serializable = this.activities.map(a => ({ ...a, date: a.date.toISOString() }));
    localStorage.setItem('activities', JSON.stringify(serializable));
  }

  private toInputDate(d: Date): string {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }

  private fromInputDate(s: string): Date {
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, (m ?? 1) - 1, d ?? 1);
  }

  private sameDay(d1: Date, d2: Date): boolean {
    return (
      d1.getFullYear() === d2.getFullYear() &&
      d1.getMonth() === d2.getMonth() &&
      d1.getDate() === d2.getDate()
    );
  }

  private isSameSelected(a: ActivityDto): boolean {
    return (
      a.name === this.selected.name &&
      a.place === this.selected.place &&
      this.sameDay(a.date, this.selected.date)
    );
    }

    isEditing(): boolean {
  return this.activities.some(a =>
    a.name === this.selected.name &&
    a.place === this.selected.place &&
    this.sameDay(new Date(a.date), this.selected.date) 
  );
}

}

