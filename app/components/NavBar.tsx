import Image from 'next/image'
import Link from 'next/link'
import logo from './AFM_Logo.png'

const NavBar = () => {
  const links = [
    { name: "Home", path: "/"},
    { name: "Tickets", path: "/tickets"},
  ]
  return (
    <main>
        <nav className='container flex justify-between items-center py-4 px-2'>
         <div className='flex gap-2 justify-center items-center'>
            <Image src={logo} alt='Logo' className='w-10 h-10' quality={100} placeholder='blur' />
             <h1 className='font-mavenPro text-primary font-semibold'>Imbizzo Technologies</h1>
         </div>
          <div className="link flex gap-4">
            {links.map((link) => (
                <Link key={link.name} href={link.path} className='hover:text-primary hover:underline-offset-0 pb-2'>{link.name}</Link>
            ))}
          </div>
        </nav>
    </main>
  )
}

export default NavBar