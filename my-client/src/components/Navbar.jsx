import React from 'react'

const Navbar = ({containerStyles, setMenuOpened}) => {
    const navLink = [
        {path: '/', title: 'Home'},
        {path: '/menu', title: 'Menu'},
        {path: '/blog', title: 'Blog'},
        {path: '/contact', title: 'Contact'},
    ]
    return (
        <nav className={containerStyles}>
            {navLink.map((Link)=>(
                <navLink onClick={()=>setMenuOpened(false)}
                key={Link.title}
                to={Link.path}
                className={({isActive})=>`${isActive ? "active-link":""}px-3 py-2
                rounded-full uppercase text-m font-bold `}
                >
                    {Link.title}
                </navLink>
            ))}
        </nav>
    )
}
export default Navbar