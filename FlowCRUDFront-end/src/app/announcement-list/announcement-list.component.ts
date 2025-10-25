import { Component, OnInit } from '@angular/core';
import { AnnouncementDto } from '../../model/model';
import { AllService } from '../../service/all.service';
import { finalize, take } from 'rxjs';

@Component({
  selector: 'app-announcement-list',
  templateUrl: './announcement-list.component.html',
  styleUrls: ['./announcement-list.component.css'],
})
export class AnnouncementListComponent implements OnInit {
  private readonly STORAGE_KEY = 'announcements_demo';
  private readonly IMG_FALLBACK = 'assets/default.png';
  private readonly BASE = 'https://localhost:7123';

  announcements: AnnouncementDto[] = [];
  loading = false;
  error?: string;

  // Update modal
    showModal = false;
    editingAnnouncement?: AnnouncementDto;
  
    // Delete modal
    showDeleteModal = false;
    deletingAnnouncement?: AnnouncementDto;
  
    // item bazlı loading göstermek için
    busyId?: string | number;

  constructor(private allService: AllService) {}

  ngOnInit(): void {
    this.loadAnnouncements();
  }

  // ---------- LOAD ----------
  private loadAnnouncements(): void {
    this.loading = true;
    this.error = undefined;

    this.allService
      .getAllAnnouncement()
      .pipe(take(1), finalize(() => (this.loading = false)))
      .subscribe({
        next: (list) => {
          const normalized = (list ?? []).map((a) => this.normalize(a));
          // sadece aktifler
          this.announcements = normalized.filter((a: any) =>
            a?.status === 1 ||
            a?.Status === 1 ||
            String(a?.status ?? a?.Status ?? '').toLowerCase() === 'active'
          );
          this.persist();
        },
        error: (err) => {
          console.error(err);
          this.error = 'Duyurular alınamadı.';
          const saved = localStorage.getItem(this.STORAGE_KEY);
          this.announcements = saved ? this.safeParse(saved) : [];
        },
      });
  }

  private safeParse(json: string): AnnouncementDto[] {
    try {
      const raw = JSON.parse(json) as AnnouncementDto[];
      return raw.map((a) => this.normalize(a));
    } catch {
      return [];
    }
  }

  // ---------- IMG ----------
  onImgError(ev: Event): void {
    const img = ev.target as HTMLImageElement;
    if (img.dataset['errHandled'] === '1') return;
    img.dataset['errHandled'] = '1';
    img.src = this.IMG_FALLBACK;
  }

  // ---------- UPDATE ----------
  // HTML: (click)="updateAnnouncement(a)"
  updateAnnouncement(a: AnnouncementDto, ev?: MouseEvent) {
    ev?.stopPropagation();
    this.editingAnnouncement = { ...a };
    this.showModal = true;
  }

  saveUpdate(ev?: MouseEvent) {
    ev?.stopPropagation();
    if (!this.editingAnnouncement) return;

    const key = this.idOf(this.editingAnnouncement);
    this.busyId = key;

    this.allService
      .updateAnnouncement(this.editingAnnouncement)
      .pipe(take(1), finalize(() => (this.busyId = undefined)))
      .subscribe({
        next: (updated) => {
          const id = this.idOf(updated);
          this.announcements = this.announcements.map((x) =>
            this.idOf(x) === id ? this.normalize(updated) : x
          );
          this.persist();
          this.cancelUpdate();
        },
        error: (err) => console.error('updateAnnouncement error:', err),
      });
  }

  cancelUpdate(ev?: MouseEvent) {
    ev?.stopPropagation();
    this.showModal = false;
    this.editingAnnouncement = undefined;
  }

// ---------- DELETE ----------
  openDeleteConfirm(a: AnnouncementDto, ev?: MouseEvent) {
    ev?.stopPropagation();
    this.deletingAnnouncement = a;
    this.showDeleteModal = true;
  }

  confirmDelete(ev?: MouseEvent) {
    ev?.stopPropagation();
    if (!this.deletingAnnouncement) return;

    const guid = this.idOf(this.deletingAnnouncement);
    if (guid == null) return;
console.log(guid);
    this.busyId = guid;

    this.allService.deleteAnnouncement(String(this.deletingAnnouncement.uid))
      .pipe(
        take(1),
        finalize(() => {
          this.busyId = undefined;
          this.showDeleteModal = false;
          this.deletingAnnouncement = undefined;
        })
      )
      .subscribe({
        next: () => {
          this.announcements = this.announcements.filter(x => this.idOf(x) !== guid);
          this.persist();
        },
        error: (err) => console.error('deleteAnnouncement error:', err)
      });
  }

  cancelDelete(ev?: MouseEvent) {
    ev?.stopPropagation();
    this.showDeleteModal = false;
    this.deletingAnnouncement = undefined;
  }

  // ---------- HELPERS ----------
  private persist() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.announcements));
  }

  private normalize(a: AnnouncementDto): AnnouncementDto {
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
      imageurl: url as any
    };
  }

idOf(a: any): string | number | undefined {
  return a?.guid ?? a?.id ?? a?.announcementGuid ?? undefined;
}



  trackByKey = (index: number, a: any) =>
    this.idOf(a) ?? `${a?.name ?? 'item'}-${index}`;
}
