import { Injectable, inject } from '@angular/core';
import { GITHUB_URL, LINKEDIN_URL } from '../data/resume.data';
import { ToastService } from './toast.service';

@Injectable({ providedIn: 'root' })
export class SocialService {
  private readonly toast = inject(ToastService);
  readonly githubUrl = GITHUB_URL;
  readonly linkedinUrl = LINKEDIN_URL;

  openLinkedIn(event: Event): void {
    if (!LINKEDIN_URL) {
      event.preventDefault();
      this.toast.show('LinkedIn link coming soon');
    }
  }
}
