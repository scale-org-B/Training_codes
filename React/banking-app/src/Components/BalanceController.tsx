import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import type { BankState } from '../store/store'

function BalanceController() {

  // Read balance from Redux
  const balance = useSelector(
    (state: BankState) => state.balance
  )

  // Dispatch actions to Redux
  const dispatch = useDispatch()

  // Store input as a string
  const [amount, setAmount] = useState('')


  // =========================
  // DEPOSIT
  // =========================

  const handleDeposit = () => {

    console.log('Entered amount:', amount)

    const value = parseFloat(amount)

    console.log('Converted value:', value)

    if (!amount || isNaN(value) || value <= 0) {
      alert('Please enter a valid amount')
      return
    }

    dispatch({
      type: 'DEPOSIT',
      amount: value,
    })

    setAmount('')
  }


  // =========================
  // WITHDRAW
  // =========================

  const handleWithdraw = () => {

    console.log('Entered amount:', amount)

    const value = parseFloat(amount)

    console.log('Converted value:', value)

    if (!amount || isNaN(value) || value <= 0) {
      alert('Please enter a valid amount')
      return
    }

    if (value > balance) {
      alert('Insufficient balance')
      return
    }

    dispatch({
      type: 'WITHDRAW',
      amount: value,
    })

    setAmount('')
  }


  return (
    <div className="transaction-form">

      <h2>Redux Balance Controller</h2>

      <h3>
        Current Balance: ₹
        {balance.toLocaleString()}
      </h3>


      <label htmlFor="redux-amount">
        Enter Amount
      </label>

      <input
        id="redux-amount"
        type="number"
        placeholder="Enter amount"
        value={amount}
        onChange={(event) => {
          setAmount(event.target.value)
        }}
      />


      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginTop: '15px',
        }}
      >

        <button
          type="button"
          onClick={handleDeposit}
        >
          Deposit
        </button>


        <button
          type="button"
          onClick={handleWithdraw}
        >
          Withdraw
        </button>

      </div>

    </div>
  )
}

export default BalanceController