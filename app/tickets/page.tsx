import React, { Suspense } from 'react'
import TicketList from './TicketList'
import Loading from '../loading'

const Tickets = () => {
  return (
    <>
        <main>
            <div>
              <h2>Tickets page</h2>
              <p>Currently open tickets</p>
            </div>

            <Suspense fallback={<Loading />}>
              <TicketList />
            </Suspense>
            
        </main>
    </>
  )
}

export default Tickets