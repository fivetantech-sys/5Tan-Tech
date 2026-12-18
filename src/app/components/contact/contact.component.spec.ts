import { TestBed, fakeAsync, tick } from '@angular/core/testing';
import { NgForm } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ContactComponent } from './contact.component';
import { environment } from '../../../environments/environment';
import { LeadService } from '../../services/lead.service';

describe('ContactComponent', () => {
  let component: ContactComponent;
  let http: HttpTestingController;

  /** Stands in for the template form, which only matters here for its validity. */
  const ngForm = (invalid: boolean) =>
    ({ invalid, form: { markAllAsTouched: () => undefined } }) as unknown as NgForm;

  const fill = () => {
    Object.assign(component.form, {
      name: '  Test Person  ',
      email: 'test@example.com',
      budget: '',
      brief: 'A test brief that is long enough to send.',
    });
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ContactComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    component = TestBed.createComponent(ContactComponent).componentInstance;
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends nothing when the form is invalid', () => {
    fill();
    component.onSubmit(ngForm(true));
    http.expectNone(environment.contactFormSubmitUrl);
    expect(component.status()).toBe('idle');
  });

  it('does not accept a brief that is too short', () => {
    fill();
    component.form.brief = '   too short                         ';
    component.onSubmit(ngForm(false));
    http.expectNone(environment.contactFormSubmitUrl);
    expect(component.status()).toBe('idle');
  });

  it('sends nothing when the hidden bot field is filled', () => {
    fill();
    component.honeypot = 'bot';
    component.onSubmit(ngForm(false));
    http.expectNone(environment.contactFormSubmitUrl);
    expect(component.status()).toBe('sent');
  });

  it('sends trimmed values and reports success', () => {
    fill();
    component.onSubmit(ngForm(false));
    const request = http.expectOne(environment.contactFormSubmitUrl);
    expect(request.request.method).toBe('POST');
    expect(request.request.body.name).toBe('Test Person');
    expect(request.request.body.budget).toBe('Not specified');
    request.flush({ success: 'true' });
    expect(component.status()).toBe('sent');
  });

  it('tells the team which page the enquiry came from', () => {
    fill();
    component.onSubmit(ngForm(false));
    const request = http.expectOne(environment.contactFormSubmitUrl);
    expect(typeof request.request.body.page).toBe('string');
    request.flush({ success: 'true' });
  });

  it('sends nothing when the form is submitted within seconds of appearing', () => {
    fill();
    component.shownAt = Date.now();
    component.onSubmit(ngForm(false));
    http.expectNone(environment.contactFormSubmitUrl);
    expect(component.status()).toBe('failed');
  });

  it('offers a WhatsApp link with the message when sending fails', () => {
    fill();
    expect(component.whatsappFallbackLink).toContain('https://wa.me/923352227626?text=');
    expect(decodeURIComponent(component.whatsappFallbackLink)).toContain('Test Person');
  });

  it('reports failure when the service answers success "false"', () => {
    fill();
    component.onSubmit(ngForm(false));
    http.expectOne(environment.contactFormSubmitUrl).flush({ success: 'false' });
    expect(component.status()).toBe('failed');
  });

  it('reports failure on a server error', () => {
    fill();
    component.onSubmit(ngForm(false));
    http
      .expectOne(environment.contactFormSubmitUrl)
      .flush('error', { status: 500, statusText: 'Server Error' });
    expect(component.status()).toBe('failed');
    expect(component.form.brief).toContain('long enough');
  });

  it('reports failure when the service never answers', fakeAsync(() => {
    fill();
    component.onSubmit(ngForm(false));
    const request = http.expectOne(environment.contactFormSubmitUrl);
    tick(30_000);
    expect(request.cancelled).toBeTrue();
    expect(component.status()).toBe('failed');
  }));

  it('empties the form after sending and remembers where the reply goes', () => {
    fill();
    component.onSubmit(ngForm(false));
    http.expectOne(environment.contactFormSubmitUrl).flush({ success: 'true' });
    expect(component.sentTo).toBe('test@example.com');
    expect(component.form.brief).toBe('');
  });

  it('keeps what was typed when the form is shown again', () => {
    fill();
    const again = TestBed.createComponent(ContactComponent).componentInstance;
    expect(again.form.email).toBe('test@example.com');
  });

  it('brings the form back when an offer is chosen after sending', () => {
    const fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    fill();
    component.onSubmit(ngForm(false));
    http.expectOne(environment.contactFormSubmitUrl).flush({ success: 'true' });
    fixture.detectChanges();

    TestBed.inject(LeadService).service.set('Maintenance & Support');
    fixture.detectChanges();
    expect(component.status()).toBe('idle');
  });

  it('puts the cursor in the name field even when the page redraws late', async () => {
    const fixture = TestBed.createComponent(ContactComponent);
    component = fixture.componentInstance;
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page);
    const pause = () => new Promise((resolve) => setTimeout(resolve, 50));

    fill();
    component.onSubmit(ngForm(false));
    http.expectOne(environment.contactFormSubmitUrl).flush({ success: 'true' });
    fixture.detectChanges();
    await pause();

    component.reset();
    await pause(); // timers run before the form is back on the page
    fixture.detectChanges();
    await pause();

    expect(document.activeElement?.id).toBe('name');
    page.remove();
  });
});
