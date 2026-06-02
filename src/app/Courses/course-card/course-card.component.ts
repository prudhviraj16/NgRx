import { Component, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/store/app.state';
import { deleteCourse, editForm, setSelectedCourse, showForm } from '../state/courses.actions';

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [],
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input() course: any

  constructor(private store: Store<AppState>) {
    console.log(this.course)
  }

  onEdit(id: any) {
    this.store.dispatch(showForm({ value: true }))
    this.store.dispatch(editForm({ editMode: true }))
    this.store.dispatch(setSelectedCourse({ course: this.course }))
  }

  onDelete(id:any) {
    const doDelete = confirm('Do you really want to delete this course?')
    if(doDelete){
      this.store.dispatch(deleteCourse({ id: id }))
    }
  }
}
