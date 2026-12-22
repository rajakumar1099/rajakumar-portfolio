import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { GITHUB_URL, LINKEDIN_URL, PROFILE } from './data/resume.data';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('creates the app', () => {
    const fixture = TestBed.createComponent(App);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('renders the display name as just Rajakumar', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Rajakumar');
    expect(text).not.toContain(`${PROFILE.name} S`);
  });

  it('keeps profile links exact and LinkedIn unguessed', () => {
    expect(PROFILE.name).toBe('Rajakumar');
    expect(GITHUB_URL).toBe('https://github.com/rajakumar1099');
    expect(LINKEDIN_URL === '' || LINKEDIN_URL.startsWith('https://www.linkedin.com/')).toBe(true);
  });
});
