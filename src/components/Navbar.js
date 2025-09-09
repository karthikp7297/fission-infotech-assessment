import React, { useEffect, useState } from 'react'
import '../style.css';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome'
import {faBars, faMoon, faXmark,faSun} from '@fortawesome/free-solid-svg-icons'


const Navbar = () => {
 
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    

    const [darkMode,setDarkMode] = useState(false);

    const MENU = [
        {
            title:"Work",
            link:"#"
        },
        {
            title:"Services",
            link:"#"
        },
        {
            title:"Clients",
            link:"#"
        },
        {
            title:"About",
            link:"#"
        },
        {
            title:"Knowldge",
            link:"#"
        },
    ]

    const  handleOnclickHambargurMenu = () =>{
        setIsMobileMenuOpen(!isMobileMenuOpen)
    }

    useEffect(()=>{
        if(darkMode){
            document.body.classList.add('dark');
        }else{
            document.body.classList.remove('dark');
        }
    },[darkMode]);



  return (
    <nav>
        <div className='leo-logo'>Fission Infotech</div>

        <ul className='desktop-menu'>
            {
                MENU.map((eachList,index)=>{
                    const {title} = eachList; 
                    
                    return <li key={index}><a href={title}>{title}</a></li>
                })
            }

                <button className='theme-toggle' onClick={()=>setDarkMode(!darkMode)}><FontAwesomeIcon icon={darkMode ? faSun:faMoon} /></button>

            <button className='button'>Contacts</button>
        </ul>
        {isMobileMenuOpen ? <FontAwesomeIcon className='mobile-menu-button' icon={faXmark} onClick={handleOnclickHambargurMenu}/>:<FontAwesomeIcon className='mobile-menu-button' icon={faBars} onClick={handleOnclickHambargurMenu}/>}
        {
            isMobileMenuOpen ? <ul className='mobile-menu'>
            {
                MENU.map((eachList,index)=>{
                    const {title} = eachList; 
                    return <li key={index}><a href={title}>{title}</a></li>
                })
            }
            <button className='theme-toggle' onClick={()=>setDarkMode(!darkMode)}><FontAwesomeIcon icon={darkMode ? faSun:faMoon} /></button>
            <button></button>

            <button className='button'>Contacts</button>
          </ul>: ''
        }

    </nav>
  )
}

export default Navbar
