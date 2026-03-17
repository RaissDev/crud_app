import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ServerStudentService {
  constructor(private http: HttpClient) {}
  url = 'http://localhost:3004/student';

  getall() {
    return this.http.get<any>(`${this.url}`);
  }

  add(student:any){
    return this.http.post<any>(`${this.url}`,student);
  }
  delete(id:number){
    return this.http.delete(`${this.url}/${id}`)
  }
  update(id:number,data:any){
    return this.http.put(`${this.url}/${id}`,data)
  }
  count_Student(){
    return this.http.get<any>(`${this.url}/countt`)
  }

  count_gMale(){
    return this.http.get<any>(`${this.url}/counttm`)
  }

  count_gFemale(){
    return this.http.get<any>(`${this.url}/counttf`)
  }
  search(search:string){
    return this.http.get<any>(`${this.url}/search?searchh=${search}`)
  }
}
