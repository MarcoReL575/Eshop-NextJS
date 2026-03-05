'use client'
import { PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js'
import type { CreateOrderActions, CreateOrderData, OnApproveActions, OnApproveData } from '@paypal/paypal-js'
import { Button } from '../ui/button';
import { Spinner } from '../ui/spinner';
import { setTransactionId } from '@/src/actions/transaction/transactionId';
import { paypalCheckPayment } from '@/src/actions/transaction/paypalPayment';

interface Props{
    orderId: string;
    amount: number;
}

export default function PayPalButton({ orderId, amount }: Props) {
    const [{ isPending }] = usePayPalScriptReducer();
    const roundedAmount = ((Math.round(amount * 100)) / 100).toString();

    if ( isPending ) {
        return (
            <div className='gap-y-4 flex flex-col'>
                <Button disabled className='w-full h-12'>
                    <Spinner />
                    Loading...
                </Button>
                <Button disabled className='w-full h-12'>
                    <Spinner />
                    Loading...
                </Button>
            </div>
        )
    }

    const createOrder = async(data: CreateOrderData, actions: CreateOrderActions): Promise <string>=> {
        const transactioinId = await actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [
                {
                    invoice_id: orderId,
                    amount: {
                        currency_code: 'USD',
                        value: roundedAmount,
                    }
                }
            ]
        })
        
        console.log(transactioinId)

        const { success, message } = await setTransactionId(orderId, transactioinId)
        if(!success){
            throw new Error('No se pudo actualizar la orden')
        }
        return transactioinId   
    }

    const onApprove = async(data: OnApproveData, actions: OnApproveActions)=> {
        const details = await actions.order?.capture();
        if(!details?.id) return;

        await paypalCheckPayment( details.id )
    }

  return (
    <PayPalButtons     
        createOrder={ createOrder }
        onApprove={ onApprove }
    />
  )
}
