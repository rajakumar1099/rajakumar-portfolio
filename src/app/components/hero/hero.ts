import { Component, inject } from '@angular/core';
import { PROFILE } from '../../data/resume.data';
import { RevealDirective } from '../../directives/reveal.directive';
import { SocialService } from '../../services/social.service';

@Component({
  selector: 'app-hero',
  imports: [RevealDirective],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  protected readonly profile = PROFILE;
  protected readonly social = inject(SocialService);
}
