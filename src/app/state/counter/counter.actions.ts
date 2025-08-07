import { Action, createAction, props, createActionGroup, emptyProps } from "@ngrx/store"


// export const counterIncrement = createAction('[counter] increment');
// export const counterDecrement = createAction('[counter] increment');
// export const counterSet = createAction('[counter] set', props<{setValue: number}>());


export const counterActions = createActionGroup({
    source: 'counter',
    events: {
        increment: emptyProps(),
        decrement: emptyProps(),
        set: props<{setValue: number}>()
    }
});

