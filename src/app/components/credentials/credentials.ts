import { Component } from '@angular/core';
import { AWARDS, CERTIFICATION, EDUCATION } from '../../data/resume.data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-credentials',
  imports: [RevealDirective],
  templateUrl: './credentials.html',
  styleUrl: './credentials.scss',
})
export class Credentials {
  protected readonly education = EDUCATION;
  protected readonly certification = CERTIFICATION;
  protected readonly awards = AWARDS;
}
