import { produce } from 'immer'

export type CounterState = {
  count: number
  step: number
}

export type CounterAction =
  | { type: 'INCREMENT' }
  | { type: 'DECREMENT' }
  | { type: 'SET_STEP'; payload: number }

export const initialState: CounterState = {
  count: 0,
  step: 1,
}

const counterReducer = produce((draft: CounterState, action: CounterAction) => {
  switch (action.type) {
    case 'INCREMENT':
      draft.count += draft.step
      break
    case 'DECREMENT':
      draft.count -= draft.step
      break
    case 'SET_STEP':
      draft.step = action.payload
      break
  }
})

export default counterReducer
