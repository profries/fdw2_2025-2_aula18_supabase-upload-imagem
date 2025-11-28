import { Component, inject } from '@angular/core';
import { Supabase } from '../../service/supabase';

@Component({
  selector: 'app-foto-component',
  imports: [],
  templateUrl: './foto-component.html',
  styleUrl: './foto-component.css',
})
export class FotoComponent {

  supabase = inject(Supabase);

  uploadFoto(event: any) {
    const arquivo = event.target.files[0];
    //const arquivoExt = arquivo.name.split('.').pop();
    //const arquivoNome = `foto-${Math.random()}.${arquivoExt}`;

    this.supabase.uploadImagem(arquivo.name, arquivo).then(()=>
    {
      alert("Upload realizado com sucesso!")
    })
    .catch(err => console.log("Erro upload: ",err));

  }

}
