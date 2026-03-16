import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServerStudentService } from './server-student.service'; 
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  constructor(private serv: ServerStudentService) {}

  ngOnInit(): void {
    this.counts();
    this.countf();
    this.countm();
  }
  MyName: string = 'Mohamed';
  count: number  = 0;
  countff: number  = 0;
  countmm: number  = 0;
  gmail : string = 'Mohamed21raiss@gmial.com';
  counts() {
    this.serv.count_Student().subscribe((data:any)=>{
        this.count = data.count
    })
  }

    countf() {
    this.serv.count_gFemale().subscribe((data:any)=>{
        this.countff = data.count
    })
  }

      countm() {
    this.serv.count_gMale().subscribe((data:any)=>{
        this.countmm = data.count
    })
  }
}
