import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../core/types/type';
import { ClientesService } from '../../core/services/clientes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cadastrar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './cadastrar.component.html',
  styleUrls: ['./cadastrar.component.css']
})
export class CadastrarComponent {

  titulo = 'Cadastro de Clientes';

  cliente: Omit<Cliente, 'id'> = { // 🔥 remove o id aqui
    nome: '',
    email: '',
    telefone: ''
  };

  constructor(
    private service: ClientesService,
    private router: Router
  ) {}

  submeter() {
    this.service.incluir(this.cliente).subscribe(() => {
      this.router.navigate(['/listagem']);
    });
  }

}