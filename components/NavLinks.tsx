import Link from "next/link"

const links = [
  {href: '/data', label:'data'},
  {href: '/python', label:'python'},
  {href: '/sql', label:'sql'},
  {href: '/tours/new-tech', label:'add-tech'},
]


const NavLinks = () => {
  return (
    <ul className="menu w-full text-base-content">
      {links.map((link) => {
        return <li key={link.href}>
          <Link href={link.href} className={`capitalize font-semibold ${link.label === 'add-tech' ? 'text-amber-600' : ''}`}>
            {link.label}
          </Link>
        </li>
      })}
    </ul>
  )
}

export default NavLinks