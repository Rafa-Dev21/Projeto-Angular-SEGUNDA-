import { Component, OnInit } from '@angular/core';
import { ClientesService } from '../../core/services/clientes.service';
import { Cliente } from '../../core/types/type';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-consultar',
  imports: [CommonModule],
  templateUrl: './consultar.component.html'
})
export class ConsultarComponent implements OnInit {

  clientes: Cliente[] = [];

  constructor(private service: ClientesService) {}

  ngOnInit(): void {
    this.service.listar().subscribe((dados) => {
      this.clientes = dados;
    });
  }

}