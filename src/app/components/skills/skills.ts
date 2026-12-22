import { Component, computed, signal } from '@angular/core';
import { SKILL_GROUPS } from '../../data/resume.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [RevealDirective],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly groups = SKILL_GROUPS;
  protected readonly active = signal<string>('all');
  protected readonly visible = computed(() =>
    this.active() === 'all' ? this.groups : this.groups.filter((g) => g.id === this.active()),
  );

  select(id: string): void {
    this.active.set(id);
  }
}
