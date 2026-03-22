
import Link from 'next/link'
import Image from 'next/image'

const Navbar = () => {
  return (
   <header className="">
    <nav className="flex">
    <Link href="/">
    <Image src="/icons/logo.png" alt="Logo" width={24} height={24} />
    </Link>

    <ul className='flex justify-around'>
      <Link href="/">Home</Link>
      <Link href="#events">Events</Link>
      <Link href="#about">Create Event</Link>
    </ul>
    </nav>
   </header>
  )
}

export default Navbar