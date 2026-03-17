import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ServerStudentService } from '../../server-student.service';
import { AppComponent } from '../../app.component';
@Component({
  selector: 'app-list',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css',
})
export class ListComponent {
  constructor(private serv: ServerStudentService , private app:AppComponent) {}

  students: any[] = [];
  searchh :string = '';

  ngOnInit() {
    this.getall();
  }
  getall() {
    this.serv.getall().subscribe((data: any) => {
      this.students = data;
      this.app.counts();
    });
  }

  delete(id: number) {
    console.log('delete student' + id);
    this.serv.delete(id).subscribe(() => {
      console.log('delete student');
      this.getall();
    });
  }

  search(){
    
    this.serv.search(this.searchh).subscribe((data:any)=>{
      this.students = data
    })
  }

}
