import { Component, HostListener, inject, signal } from '@angular/core';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Credentials } from './components/credentials/credentials';
import { Experience } from './components/experience/experience';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { PROFILE } from './data/resume.data';
import { SocialService } from './services/social.service';
import { ToastService } from './services/toast.service';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, About, Skills, Experience, Projects, Credentials, Contact],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly profile = PROFILE;
  protected readonly social = inject(SocialService);
  protected readonly toast = inject(ToastService);
  protected readonly progress = signal(0);
  protected readonly year = new Date().getFullYear();
  protected readonly marquee = [
    'Angular', 'TypeScript', 'RxJS', 'NgRx', 'REST APIs', 'SSE', 'WebSockets',
    'Playwright', 'Docker', 'Azure', 'CI/CD', 'Agile / Scrum',
  ];

  @HostListener('window:scroll')
  onScroll(): void {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    this.progress.set(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
  }
}
