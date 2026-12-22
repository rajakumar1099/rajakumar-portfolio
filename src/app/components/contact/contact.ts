import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/resume.data';
import { RevealDirective } from '../../directives/reveal.directive';
import { SocialService } from '../../services/social.service';
import { ToastService } from '../../services/toast.service';

@Component({
  selector: 'app-contact',
  imports: [RevealDirective],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly profile = PROFILE;
  protected readonly social = inject(SocialService);
  private readonly toast = inject(ToastService);

  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.profile.email);
      this.toast.show('Email copied');
    } catch {
      const area = document.createElement('textarea');
      area.value = this.profile.email;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
      this.toast.show('Email copied');
    }
  }
}
