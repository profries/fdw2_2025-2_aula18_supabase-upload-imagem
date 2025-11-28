import { Injectable } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Supabase {
  supabaseUrl= 'https://pflcpwcagflwaprkqvcm.supabase.co';
  supabaseKey= 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmbGNwd2NhZ2Zsd2FwcmtxdmNtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE4NjYwNjIsImV4cCI6MjA3NzQ0MjA2Mn0.Jz9bCWatJw7jnvPd1WK-BYR8jWZouX1AIfqwXNzPHnQ'

  supabase = createClient(this.supabaseUrl, this.supabaseKey);

  async uploadImagem(filePath: string, file: string) {
    return await this.supabase.storage.from('fotos').upload(filePath, file);
  }
}
