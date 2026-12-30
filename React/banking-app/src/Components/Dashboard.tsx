import {
  useCallback,
  useEffect,
  useInsertionEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from 'react'

import Accounts from './Accounts'
import { useBank } from './BankContext'
import TransactionForm from './TransactionForm'
import TransactionHistory from './TransactionHistory'
import BalanceController from './BalanceController'
import './Dashboard.css'

import {
  type ApiAccount,
} from '../api'


type Account = {
  accountNumber: string
  accountType: string
  balance: number
}


type Transaction = {
  id: number
  accountNumber: string
  type: 'credit' | 'debit'
  amount: number
  date: string
}


type State = {
  accounts: Account[]
  transactions: Transaction[]
}


type Action = {
  type: 'CREDIT' | 'DEBIT'
  accountNumber: string
  amount: number
}


const initialState: State = {
  accounts: [
    {
      accountNumber: 'ABC1234',
      accountType: 'Savings Account',
      balance: 2500,
    },
    {
      accountNumber: 'DEF5678',
      accountType: 'Current Account',
      balance: 50000,
    },
  ],

  transactions: [],
}


function reducer(
  state: State,
  action: Action
): State {

  const updatedAccounts = state.accounts.map(
    (account) => {

      if (
        account.accountNumber ===
        action.accountNumber
      ) {

        const newBalance =
          action.type === 'CREDIT'
            ? account.balance + action.amount
            : account.balance - action.amount

        return {
          ...account,
          balance: newBalance,
        }
      }

      return account
    }
  )


  const newTransaction: Transaction = {
    id: Date.now(),

    accountNumber:
      action.accountNumber,

    type:
      action.type === 'CREDIT'
        ? 'credit'
        : 'debit',

    amount: action.amount,

    date: new Date().toLocaleString(),
  }


  return {
    accounts: updatedAccounts,

    transactions: [
      newTransaction,
      ...state.transactions,
    ],
  }
}


function Dashboard() {

  // -----------------------------
  // Banking application state
  // -----------------------------

  const [state, dispatch] = useReducer(
    reducer,
    initialState
  )


  // -----------------------------
  // API state
  // -----------------------------

  const [apiAccount, setApiAccount] =
    useState<ApiAccount | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')


  // -----------------------------
  // Bank Context
  // -----------------------------

  const {
    bankName,
    branch,
    currency,
  } = useBank()


  // -----------------------------
  // DOM reference
  // -----------------------------

  const dashboardRef =
    useRef<HTMLDivElement>(null)


  // -----------------------------
  // Calculate total balance
  // -----------------------------

  const totalBalance = useMemo(
    () =>
      state.accounts.reduce(
        (sum, account) =>
          sum + account.balance,
        0
      ),
    [state.accounts]
  )


  // -----------------------------
  // Calculate transaction count
  // -----------------------------

  const transactionCount = useMemo(
    () =>
      state.transactions.length,
    [state.transactions]
  )


  // -----------------------------
  // Update browser title
  // -----------------------------

  useEffect(() => {

    document.title =
      `Transactions: ${state.transactions.length}`

  }, [state.transactions])


  // =====================================================
  // TASK 9 - HTTP / AJAX
  // =====================================================

  useEffect(() => {

    const loadAccountDetails =
      async () => {

        try {

          setLoading(true)

          setError('')

          console.log(
            'Making HTTP request to backend API...'
          )

          const data =
            await fetchAccountDetails()

          console.log(
            'Account data received:',
            data
          )

          setApiAccount(data)

        } catch (err) {

          console.error(
            'API Error:',
            err
          )

          setError(
            'Unable to load account details.'
          )

        } finally {

          setLoading(false)
        }
      }


    loadAccountDetails()

  }, [])


  // -----------------------------
  // Layout effect
  // -----------------------------

  useLayoutEffect(() => {

    if (dashboardRef.current) {

      const height =
        dashboardRef.current.offsetHeight

      const width =
        dashboardRef.current.offsetWidth

      console.log(
        `Dashboard Size: ${width}px x ${height}px`
      )
    }

  }, [state.transactions])


  // -----------------------------
  // Insertion effect
  // -----------------------------

  useInsertionEffect(() => {

    console.log(
      'Styles are being prepared before layout effects.'
    )

  }, [])


  // -----------------------------
  // Transaction handler
  // -----------------------------

  const handleTransaction =
    useCallback(
      (
        accountNumber: string,
        type: 'credit' | 'debit',
        amount: number
      ) => {

        dispatch({

          type:
            type === 'credit'
              ? 'CREDIT'
              : 'DEBIT',

          accountNumber,

          amount,
        })
      },
      []
    )


  // -----------------------------
  // UI
  // -----------------------------

  return (

    <div
      className="dashboard"
      ref={dashboardRef}
    >

      <h1>
        Banking Dashboard
      </h1>


      {/* =========================
          WELCOME SECTION
      ========================= */}

      <div className="welcome">

        <h2>
          Welcome to Your Banking App
        </h2>

        <p>
          {bankName} at {branch} helps you manage
          your accounts and transactions easily.
        </p>

        <p>
          Total balance:
          {' '}
          {currency}
          {totalBalance.toLocaleString()}
          {' '}
          •
          {' '}
          {transactionCount}
          {' '}
          transactions recorded
        </p>

      </div>


      {/* =========================
          TASK 9 - API ACCOUNT DETAILS
      ========================= */}

      <div className="api-account">

        <h2>
          Account Details from API
        </h2>


        {loading && (

          <p className="api-loading">
            Loading account details...
          </p>

        )}


        {error && (

          <p className="api-error">
            {error}
          </p>

        )}


        {apiAccount && !loading && (

          <div className="api-account-details">

            <p>
              <strong>
                Account Number:
              </strong>

              {' '}

              {apiAccount.accountNumber}
            </p>


            <p>
              <strong>
                Account Type:
              </strong>

              {' '}

              {apiAccount.accountType}
            </p>


            <p>
              <strong>
                Balance:
              </strong>

              {' '}

              {currency}
              {apiAccount.balance.toLocaleString()}
            </p>

          </div>

        )}

      </div>


      {/* =========================
          ACCOUNTS
      ========================= */}

      <Accounts
        accounts={state.accounts}
      />


      {/* =========================
          TRANSACTION FORM
      ========================= */}

      <TransactionForm
        onTransaction={handleTransaction}
      />


      {/* =========================
          TRANSACTION HISTORY
      ========================= */}

      <TransactionHistory
        transactions={state.transactions}
      />
        {/* =========================
          TBalance Controller
      ========================= */}
      <BalanceController />
    </div>
  )
}


export default Dashboard

async function fetchAccountDetails(): Promise<ApiAccount> {
  // Simple simulated API call returning an ApiAccount
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: 'api-1',
        accountNumber: 'API123456',
        accountType: 'Savings Account',
        balance: 12345,
      })
    }, 500)
  })
}
