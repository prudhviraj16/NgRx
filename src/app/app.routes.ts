import { Routes } from '@angular/router';
import { LoginComponent } from './Auth/Login/login.component';
import { SignupComponent } from './Auth/Signup/singup.component';
import { provideState } from '@ngrx/store';
import { coursesReducer } from './Courses/state/courses.reducer';
import { counterReducer } from './Counter/state/counter.reducer';
import { COUNTER_STATE, COURSES_STATE, USERS_STATE } from './constants';
import { HomeComponent } from './home/home.component';
import { homeReducer } from './home/state/home.reducer';

export const routes: Routes = [
    { path: '', component: HomeComponent , providers : [ provideState(USERS_STATE, homeReducer)]},
    {
        path: 'courses', loadChildren: () => import('./Courses/courses.route').then(m => m.coursesRoutes), providers: [
            provideState(COURSES_STATE, coursesReducer)
        ]
    },
    {
        path: 'counter', loadChildren: () => import('./Counter/counter.route').then(m => m.counterRoutes), providers: [
            provideState(COUNTER_STATE, counterReducer)
        ]
    },
    { path: 'login', component: LoginComponent },
    { path: 'signup', component: SignupComponent },
];
