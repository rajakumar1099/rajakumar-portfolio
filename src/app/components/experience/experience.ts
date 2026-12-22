import { Component, ElementRef, HostListener, inject, signal } from '@angular/core';
import { ROLES } from '../../data/resume.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  protected readonly roles = ROLES;
  protected readonly expanded = signal<ReadonlySet<number>>(new Set([0]));
  protected readonly fill = signal(0);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly previewCount = 3;

  toggle(index: number): void {
    this.expanded.update((set) => {
      const next = new Set(set);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  isExpanded(index: number): boolean {
    return this.expanded().has(index);
  }

  visibleHighlights(index: number): string[] {
    const all = this.roles[index]?.highlights ?? [];
    return this.isExpanded(index) ? all : all.slice(0, this.previewCount);
  }

  hasMore(index: number): boolean {
    return (this.roles[index]?.highlights.length ?? 0) > this.previewCount;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const timeline = this.host.nativeElement.querySelector<HTMLElement>('.timeline');
    if (!timeline) return;
    const rect = timeline.getBoundingClientRect();
    const viewport = window.innerHeight;
    const progress = (viewport * 0.75 - rect.top) / Math.max(rect.height, 1);
    this.fill.set(Math.min(Math.max(progress, 0), 1));
  }
}
