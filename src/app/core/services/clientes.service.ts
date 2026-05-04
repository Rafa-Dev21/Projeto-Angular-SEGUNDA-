import { Injectable } from '@angular/core';
import { Cliente } from '../types/type';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClientesService {

  private readonly API = 'http://localhost:3000/clientes';

  constructor(private http: HttpClient) {}

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(this.API);
  }

  //Faz um POST com um novo cliente para adicionar no banco de dados.
 incluir(cliente: Cliente): Observable<Cliente> {
 return this.http.post<Cliente>(this.API, cliente);

}

//Faz um DELETE para excluir um cliente no banco de dados.
excluir(id: number): Observable<Cliente> {
 return this.http.delete<Cliente>(this.API + `/${id}`);
 } 
 
}