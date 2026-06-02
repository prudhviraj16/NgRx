import { Component } from '@angular/core';
import { CourseCardComponent } from '../course-card/course-card.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-courses-updated',
  standalone: true,
  imports: [CourseCardComponent, CommonModule],
  templateUrl: './courses.component.html',
  styleUrls: ['./course.component.css']
})
export class CoursesUpdateComponent {
    courses$:any
}
