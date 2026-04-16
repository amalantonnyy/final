import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  constructor(private http: HttpClient){}

  getproducts(){
    return this.http.get<any[]>("https://69ddf4b0410caa3d47ba5401.mockapi.io/moviesflix/movies");
  }

  getitem(id: number){
    return this.getproducts().pipe(
      map((items) => items.find((item: any) => Number(item.id) === id))
    );
  }
}
