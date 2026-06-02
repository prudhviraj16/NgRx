import { createReducer, on } from "@ngrx/store";
import { initialState } from "src/app/Courses/state/courses.state";
import { createCourse, deleteCourse, editForm, setSelectedCourse, showForm, updateSelectedCourse } from "./courses.actions";

export const coursesReducer = createReducer(
    initialState,
    on(showForm, (state) => {
        return {
            ...state,
            showForm: !state.showForm
        }
    }),
    on(createCourse, (state, action) => {
        console.log(state.courses)
        const course = { ...action.course }
        course.id = state.courses.length + 1
        return {
            ...state,
            courses: [...state.courses, course]
        }
    }),
    on(editForm, (state, action) => {
        console.log(action)
        return {
            ...state,
            isEditMode: action.editMode
        }
    }),
    on(setSelectedCourse, (state, action: any) => {
        return {
            ...state,
            selectedCourse: action.course
        }
    }),
    on(updateSelectedCourse, (state, action: any) => {
        console.log(action.course)
        const upCourse = state.courses.map((course: any) => {
            console.log(course.id)
            console.log(action.course.id)
            if (course.id === action.course.id) {
                return action.course
            } else {
                return course
            }
        })
        console.log(upCourse)
        return {
            ...state,
            courses: upCourse
        }
    }),
    on(deleteCourse, (state, action: any) => {
        const upArray = state.courses.filter(cor => cor.id !== action.id)
        return {
            ...state,
            courses: upArray
        }
    }),
)