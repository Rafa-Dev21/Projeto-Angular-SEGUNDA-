import { Component, OnInit } from '@angular/core';
import { Cliente } from '../../core/types/type';
import { ClientesService } from '../../core/services/clientes.service';
import {Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-listagem',
  imports: [],
  templateUrl: './listagem.component.html',
  styleUrls: ['./listagem.component.css']
})
export class ListagemComponent implements OnInit {

  listaClientes: Cliente[] = [];

  constructor(private service: ClientesService) {}

  ngOnInit(): void {
    this.service.listar().subscribe((clientes) => {
      this.listaClientes = clientes;
    });
  }

  //Método para excluir um cliente e atualizar a tela automaticamente sem recarregar a página.
 excluir(id: number) {
 if (id) {
 // Remove o cliente com o id correspondente da lista
 this.service.excluir(id).subscribe(() => {
 //atualiza a página
 this.listaClientes = this.listaClientes.filter(cliente => cliente.id !== id);
 });
 }
 }

}