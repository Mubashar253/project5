import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-between items-center by-red-500 text-red p-4'>
<Link href="/">home</Link>
<Link href="/about">about</Link>
<Link href="/contact">contact</Link>
    </div>
  )
}

export default Navbar