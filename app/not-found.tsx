import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <main className='flex justify-center items-center text-center'>
        <h2 className='text-3xl'>
            There was a problem.
            <p>
                We could not find the page you were looking for.
                <Link href='/' className='text-blue-500 underline'>
                    Home
                </Link>
            </p>
        </h2>
    </main>
  )
}

export default NotFound