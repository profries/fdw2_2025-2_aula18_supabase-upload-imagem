import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FotoComponent } from "./component/foto-component/foto-component";

@Component({
  selector: 'app-root',
  imports: [FotoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-supabase-storage');
}
