import { Observable } from 'rxjs';
import { Component } from '@angular/core';
import { CourseCardComponent } from './course-card/course-card.component';
import { Store } from '@ngrx/store';
import { Course } from '../models/course.model';
import { AppState } from '../store/app.state';
import { getCoursesSelector, getShowForm } from './state/courses.selector';
import { AsyncPipe, CommonModule } from '@angular/common';
import { AddCourseComponent } from "./add-course/add-course.component";
import { editForm, showForm } from './state/courses.actions';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [CourseCardComponent, AsyncPipe, CommonModule, AddCourseComponent],
  templateUrl: './courses.component.html',
  styleUrls: ['./course.component.css']
})

export class CoursesComponent {
  courses !: Observable<Course[]>
  showForm : Observable<boolean> | null = null
  constructor(private store : Store<AppState>){}

  ngOnInit(){
    this.courses = this.store.select(getCoursesSelector)
    console.log(this.courses)
    this.showForm = this.store.select(getShowForm)
  }

  showCreateForm(){
    this.store.dispatch(showForm({value:true}))
    this.store.dispatch(editForm({editMode:false}))
  }
}
