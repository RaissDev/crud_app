import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServerStudentService } from '../../../server-student.service';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-add',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './add.component.html',
  styleUrl: './add.component.css',
})
export class AddComponent implements OnInit{
  constructor(
    private ser: ServerStudentService,
    private router: Router
  ) {}
  ngOnInit(): void {
    
  }
  name: string = '';
  last_name: string = '';
  age: number | null = null;
  gender : string = '';
  add() {
    const date = {
      name: this.name,
      last_name: this.last_name,
      age: this.age,
      gender : this.gender
    };
    if (
      this.name === '' ||
      this.last_name === '' ||
      this.age === null ||
      this.age === 0 ||
      this.age < 18
    ) {
      alert('check your information');
    } else {
      this.ser.add(date).subscribe(() => {
        console.log('student add');
        alert('student add :)');
        this.name = '';
        this.last_name = '';
        this.age = null;
        this.router.navigate(['']);
      });
      // this.list.getall()
    }
  }
}
