'use client'
import React from 'react'
import Link from 'next/link'
import { useState } from 'react'
import "./navbar.css"
import 'bootstrap-icons/font/bootstrap-icons.css';
export default function navbar(){
    const [isOpen , setIsOpen] = useState('/');
   return (
    <div className='navbar'>
        <ul className='grid grid-cols-4 text-center bg-[#F25912] h-12 text-[20px] font-sans items-center'>
            <li onClick={() => setIsOpen("/")} className={isOpen ==="/"?'text-black':'opacity-35'}><Link href="/"><i className = "bi bi-house-door-fill">Home</i></Link></li>
            <li onClick={() => setIsOpen("Contact")} className={isOpen ==="Contact"?'text-black':'opacity-35'}><Link href="/Pages/Contact"><i className="bi bi-telephone-fill">Contact</i></Link></li>
            <li onClick={() => setIsOpen("Shop")} className={isOpen ==="Shop"?'text-black':'opacity-35'}><Link href="/Pages/Shop"><i className="bi bi-bag">Shop</i></Link></li>
            <li onClick={() => setIsOpen("Balances")} className={isOpen ==="Balances"?'text-black':'opacity-35'}><Link href="/Pages/Balances"><i className="bi bi-wallet2">Balances</i></Link></li>
        </ul>
    </div>
  )
}

