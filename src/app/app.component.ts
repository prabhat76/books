import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  readonly selectedPreview = signal(1);
  readonly checkoutOpen = signal(false);
  readonly purchased = signal(false);
  readonly toast = signal('');

  previewSource(): string {
    return `/previews/sample-august-page-${String(this.selectedPreview()).padStart(2, '0')}.jpg`;
  }

  selectPage(page: number): void { this.selectedPreview.set(page); }
  openCheckout(): void { this.checkoutOpen.set(true); }
  closeCheckout(): void { this.checkoutOpen.set(false); }
  downloadSample(): void { this.showToast('The two-page preview is available above.'); }
  completePurchase(): void {
    this.purchased.set(true);
    this.checkoutOpen.set(false);
    this.showToast('Demo payment complete — connect your payment webhook to grant the protected PDF.');
  }
  showToast(message: string): void {
    this.toast.set(message);
    window.setTimeout(() => this.toast.set(''), 3500);
  }
}
