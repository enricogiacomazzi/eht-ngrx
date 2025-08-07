import {createFeature, createReducer, on} from '@ngrx/store';
import { counterActions } from './counter.actions';
import { produce } from 'immer';


export interface CounterState {
    value: number;
    username: string;
    age: number;
    height: number
}

const INITIAL_STATE: CounterState = {
    value: 0,
    username: 'pippo',
    age: 42, 
    height: 1.80
}

const counterReducer = createReducer(
    INITIAL_STATE, 
    on(counterActions.increment, produce<CounterState>(draft => {
            draft.value++;
    })),
    on(counterActions.decrement, produce<CounterState>(draft => {
            draft.value--;
    })),
    on(counterActions.set, (s, {setValue}) => produce(s, draft => {
        draft.value = setValue
    })),
);



export const counterFeature = createFeature({
    name: 'counter',
    reducer: counterReducer
});