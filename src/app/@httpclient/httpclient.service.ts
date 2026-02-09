import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class HttpclientService {


  constructor(private http: HttpClient) {}

  getApi(url: string) {
    return this.http.get(url);
  }
}

