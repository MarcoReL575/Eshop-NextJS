'use client'

import { PayPalScriptProvider } from '@paypal/react-paypal-js';

interface Props {
    children: React.ReactNode;
}


export default function Providers({ children }: Props) {
    const clientID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID
    console.log(clientID)
  return (
    <PayPalScriptProvider
        options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || '',
        intent: 'capture'
      }}
    >
        {children}
    </PayPalScriptProvider>
  )
}
