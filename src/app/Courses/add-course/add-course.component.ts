import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { AppState } from 'src/app/store/app.state';
import { createCourse, showForm, updateSelectedCourse } from '../state/courses.actions';
import { getEditMode, getSelectedCourse } from '../state/courses.selector';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-course',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-course.component.html',
  styleUrls: ['./add-course.component.css']
})

export class AddCourseComponent {
  addCourse !: FormGroup
  isEdit = false
  constructor(private store: Store<AppState>) {

  }

  ngOnInit() {
    this.store.select(getEditMode).subscribe(isEdit => {
      console.log(isEdit)
      this.isEdit = isEdit
    })
    this.addCourse = new FormGroup({
      id: new FormControl(null),
      title: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(100)
      ]),

      description: new FormControl('', [Validators.required,
      Validators.minLength(6),
      Validators.maxLength(100)
      ]),

      author: new FormControl('', [
        Validators.required
      ]),

      price: new FormControl(''),

      image: new FormControl(''),
    })
    this.subscribeToSelectedcourse()

  }

  subscribeToSelectedcourse() {
    this.store.select(getSelectedCourse).subscribe((course: any) => {
      if (!course) return;
      if(this.isEdit) {
        this.addCourse?.patchValue({
          title: course.title,
          description: course.description,
          author: course.author,
          price: course.price,
          image: course.image,
          id : course.id
        });
      }else{
        this.addCourse.reset()
      }

      this.addCourse.updateValueAndValidity()
    })
  }

  onSubmit() {
    // if (this.addCourse.invalid) {
    //   this.addCourse.markAllAsTouched()
    //   return
    // }

    console.log(this.isEdit)      
    if(this.isEdit){
      this.store.dispatch(updateSelectedCourse({ course: this.addCourse.value }))
    }else if(!this.isEdit){
      this.store.dispatch(createCourse({ course: this.addCourse.value }))
    }
    this.store.dispatch(showForm({ value: false }))
  }

  closeCreateForm() {
    this.store.dispatch(showForm({ value: false }))
  }
}
