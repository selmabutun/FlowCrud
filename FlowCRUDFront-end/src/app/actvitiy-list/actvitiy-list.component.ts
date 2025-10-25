import { Component, OnInit } from '@angular/core';
import { finalize, take } from 'rxjs';
import { AllService } from '../../service/all.service';
import { ActivityDto } from '../../model/model';

@Component({
  selector: 'app-actvitiy-list',
  templateUrl: './actvitiy-list.component.html',
  styleUrls: ['./actvitiy-list.component.css']
})
export class ActvitiyListComponent implements OnInit {
  private readonly STORAGE_KEY = 'activities_demo';
  private readonly IMG_FALLBACK = 'assets/default-activity.png';
  private readonly BASE = 'https://localhost:7123';

  activities: ActivityDto[] = [];
  loading = false;
  error?: string;

  // Update modal
  showModal = false;
  editingActivity?: ActivityDto;

  // Delete modal
  showDeleteModal = false;
  deletingActivity?: ActivityDto;

  // item bazlı loading göstermek için
  busyId?: string | number;

  constructor(private allService: AllService) {}

  ngOnInit(): void {
    this.loadActivities();
  }

  // ---------- LOAD ----------
  private loadActivities(): void {
    this.loading = true;
    this.error = undefined;

    this.allService.getAllActivity()
      .pipe(take(1), finalize(() => (this.loading = false)))
      .subscribe({
        next: (list) => {
  const normalized = (list ?? []).map(a => this.normalize(a));
  this.activities = normalized.filter(a => a?.status === 1 || a?.status === 1);
},

        error: (err) => {
          console.error(err);
          this.error = 'Aktiviteler alınamadı. Yerel veriler yüklendi.';
          const saved = localStorage.getItem(this.STORAGE_KEY);
          if (saved) {
            try {
              const raw = JSON.parse(saved) as ActivityDto[];
              this.activities = raw.map(a => ({ ...a, date: new Date(a.date as any) }));
            } catch {}
          } else {
            this.activities = [];
          }
        }
      });
  }

  // ---------- IMG ----------
  onImgError(ev: Event): void {
    const img = ev.target as HTMLImageElement;
    if ((img as any).dataset?.errHandled === '1') return;
    (img as any).dataset = { errHandled: '1' };
    img.src = this.IMG_FALLBACK;
  }

  // ---------- UPDATE ----------
  openUpdate(a: ActivityDto, ev?: MouseEvent) {
    ev?.stopPropagation();
    this.editingActivity = { ...a };
    this.showModal = true;
  }

  saveUpdate(ev?: MouseEvent) {
    ev?.stopPropagation();
    if (!this.editingActivity) return;

    this.busyId = this.idOf(this.editingActivity);

    this.allService.updateActivity(this.editingActivity)
      .pipe(take(1), finalize(() => (this.busyId = undefined)))
      .subscribe({
        next: (updated) => {
          const key = this.idOf(updated);
          this.activities = this.activities.map(x =>
            this.idOf(x) === key ? this.normalize(updated) : x
          );
          this.persist();
          this.cancelUpdate();
        },
        error: (err) => console.error('updateActivity error:', err)
      });
  }

  cancelUpdate(ev?: MouseEvent) {
    ev?.stopPropagation();
    this.showModal = false;
    this.editingActivity = undefined;
  }

  // ---------- DELETE ----------
  openDelete(a: ActivityDto, ev?: MouseEvent) {
    ev?.stopPropagation();
    this.deletingActivity = a;
    this.showDeleteModal = true;
  }

  confirmDelete(ev?: MouseEvent) {
    ev?.stopPropagation();
    if (!this.deletingActivity) return;

    const guid = this.idOf(this.deletingActivity);
    if (guid == null) return;

    this.busyId = guid;

    this.allService.deleteActivity(String(this.deletingActivity.uid))
      .pipe(
        take(1),
        finalize(() => {
          this.busyId = undefined;
          this.showDeleteModal = false;
          this.deletingActivity = undefined;
        })
      )
      .subscribe({
        next: () => {
          this.activities = this.activities.filter(x => this.idOf(x) !== guid);
          this.persist();
        },
        error: (err) => console.error('deleteActivity error:', err)
      });
  }

  cancelDelete(ev?: MouseEvent) {
    ev?.stopPropagation();
    this.showDeleteModal = false;
    this.deletingActivity = undefined;
  }

  // ---------- HELPERS ----------
  private persist() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.activities));
  }

  private normalize(a: ActivityDto): ActivityDto {
    let url: string = (a as any).imageurl
      ?? (a as any).imageUrl
      ?? (a as any).ImageUrl
      ?? (a as any).imageURL
      ?? '';

    url = String(url || '').trim();
    if (url && url.startsWith('/')) url = this.BASE + url;
    if (url.startsWith('http:')) url = 'https:' + url.slice(5);
    if (!url) url = this.IMG_FALLBACK;

    return {
      ...a,
      imageurl: url as any,
      date: new Date(a.date as any)
    };
  }

idOf(a: any): string | number | undefined {
  return a?.guid ?? a?.id ?? a?.activityGuid ?? undefined;
}



  trackByKey = (index: number, a: any) =>
    this.idOf(a) ?? `${a?.name ?? 'item'}-${index}`;
}
