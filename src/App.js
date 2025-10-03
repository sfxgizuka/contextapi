import React from 'react'
import { TransactionDashboard } from './TransactionDashboard'
import { TransactionProvider } from './TransactionContext'


const paymentApp = ()=>{
  return (
    <TransactionProvider>
        <TransactionDashboard></TransactionDashboard>
    </TransactionProvider>
  )
}

export default paymentApp;