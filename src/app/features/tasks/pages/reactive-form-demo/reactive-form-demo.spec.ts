import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReactiveFormDemo } from './reactive-form-demo';
import { provideMockStore } from '@ngrx/store/testing';

import { of } from 'rxjs';

import { ApiTaskService } from '../../../../core/services/api-task';

describe('ReactiveFormDemo', () => {
  let component: ReactiveFormDemo;
  let fixture: ComponentFixture<ReactiveFormDemo>;

  
  beforeEach(async () => {

    await TestBed.configureTestingModule({

      imports: [
        ReactiveFormDemo
      ],

      providers: [

        provideMockStore({
          initialState: {
            tasks: {
              tasks: [],
              trash: [],
              apiTasks: []
            }
          }
        }),

        {

          provide: ApiTaskService,

          useValue: {

            getTasks: () => of([])

          }

        }

      ]

    }).compileComponents();

    fixture =
      TestBed.createComponent(
        ReactiveFormDemo
      );

    component =
      fixture.componentInstance;

    await fixture.whenStable();

  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
