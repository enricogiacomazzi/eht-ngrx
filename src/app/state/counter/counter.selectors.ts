import {createFeatureSelector, createSelector} from '@ngrx/store';
import { CounterState } from './counter.reducer';
import { counterFeature } from './counter.reducer';


// const selectCounter = (state: AppState) => state.counter;
// export const selectCounter = createFeatureSelector<CounterState>('counter');
export const selectCounter = counterFeature.selectCounterState;

// export const selectCounterValue = createSelector(selectCounter, s => s.value);
export const selectCounterValue = counterFeature.selectValue;

export const selectCounterExeced = createSelector(selectCounterValue, s => s > 5);