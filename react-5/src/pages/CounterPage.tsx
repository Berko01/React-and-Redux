import { useReducer } from 'react'
import counterReducer, { initialState } from '../reducers/counterReducer'

const CounterPage = () => {
  const [state, dispatch] = useReducer(counterReducer, initialState)

  return (
    <div className="flex flex-col items-center justify-center h-full gap-8 p-8">
      <h1 className="text-2xl font-bold text-gray-800">Counter</h1>

      {/* Count Display */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-sm text-gray-500 uppercase tracking-wide">Count</span>
        <span className="text-7xl font-bold text-blue-600">{state.count}</span>
      </div>

      {/* Increment / Decrement Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => dispatch({ type: 'DECREMENT' })}
          className="w-14 h-14 rounded-full bg-red-100 text-red-600 text-2xl font-bold hover:bg-red-200 transition-colors"
        >
          −
        </button>
        <button
          onClick={() => dispatch({ type: 'INCREMENT' })}
          className="w-14 h-14 rounded-full bg-green-100 text-green-600 text-2xl font-bold hover:bg-green-200 transition-colors"
        >
          +
        </button>
      </div>

      {/* Value Display & Input */}
      <div className="flex flex-col items-center gap-3 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <span className="text-sm text-gray-500 uppercase tracking-wide">Step</span>
        <span className="text-4xl font-semibold text-gray-700">{state.step}</span>
        <input
          type="range"
          min={1}
          max={20}
          value={state.step}
          onChange={(e) =>
            dispatch({ type: 'SET_STEP', payload: Number(e.target.value) })
          }
          className="w-48 accent-blue-500"
        />
        <div className="flex gap-2">
          {[1, 2, 5, 10].map((v) => (
            <button
              key={v}
              onClick={() => dispatch({ type: 'SET_STEP', payload: v })}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                state.step === v
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default CounterPage
