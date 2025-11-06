import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <main>
        <h2 className='text-3xl'>
            We hit a brick wall
            <p>
                We could not find the ticket you were looking for.
                <Link href='/tickets' className='text-blue-500 underline'>
                    Tickets
                </Link>
            </p>
        </h2>
    </main>
  )
}

export default NotFound