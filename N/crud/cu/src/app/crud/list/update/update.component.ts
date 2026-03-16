import { Component, OnInit } from '@angular/core';
import { ServerStudentService } from '../../../server-student.service';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-update',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  templateUrl: './update.component.html',
  styleUrl: './update.component.css',
})
export class UpdateComponent implements OnInit {
  constructor(
    private serv: ServerStudentService,
    private rout: ActivatedRoute,
    private router: Router,
  ) {}
  name: string = '';
  last_name: string = '';
  age: number | null = null;
  id: number = 0;
  gender : string = '';
  ngOnInit(): void {
    this.id = Number(this.rout.snapshot.paramMap.get('id'));
  }
  update() {
    const data = {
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
      this.serv.update(this.id, data).subscribe(() => {
        alert('the student updated');
        // this.router.navigate([''])
      });
    }
  }
}
