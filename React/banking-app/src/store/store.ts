import { createStore } from 'redux'

export type BankState = {
  balance: number
}

const initialState: BankState = {
  balance: 2500,
}

export type BankAction =
  | {
      type: 'DEPOSIT'
      amount: number
    }
  | {
      type: 'WITHDRAW'
      amount: number
    }

function bankReducer(
  state: BankState = initialState,
  action: BankAction
): BankState {

  switch (action.type) {

    case 'DEPOSIT':
      return {
        ...state,
        balance: state.balance + action.amount,
      }

    case 'WITHDRAW':
      return {
        ...state,
        balance: state.balance - action.amount,
      }

    default:
      return state
  }
}

const store = createStore(bankReducer)

export default store