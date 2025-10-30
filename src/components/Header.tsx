import React from 'react'
import Link from "next/link";
import {SignedIn, SignedOut, SignInButton, SignOutButton, SignUpButton, UserButton} from "@clerk/nextjs";

const Header = () => {
    return (
        <div className="header flex justify-center items-center p-2 w-full h-20 fixed top-0 left-0 right-0 bg-blue-950 shadow shadow-blue-900">
                <div className={"flex items-center justify-center gap-x-6"}>
                     <nav>
                          <ul className={"flex gap-x-10 text-sm"}>
                               <li><Link  href={"/"}>Dashboard</Link></li>
                               <SignedIn>
                                   <li><Link href={"/user-profile"}>Profile</Link></li>
                               </SignedIn>
                               <li><Link href={"/blog"}>Blog</Link></li>
                               <li><Link href={"/about"}>About</Link></li>
                               <li><Link href={"/contact"}>Contact</Link></li>
                          </ul>
                     </nav>
                     <div className={"flex gap-x-10 "}>
                         <SignedOut>
                             <SignInButton mode={"modal"}>
                                 <button className={"bg-green-500 rounded-3xl hover:bg-green-600 cursor-pointer px-4 py-2"}>Login</button>
                             </SignInButton>
                             <SignUpButton mode={"modal"}>
                                 <button className={"bg-green-500 rounded-3xl hover:bg-green-600 cursor-pointer px-4 py-2"}>SignUp</button>
                             </SignUpButton>
                         </SignedOut>

                          <SignedIn>
                               <SignOutButton>
                                   <button className={"bg-red-500 rounded-3xl hover:bg-red-600 cursor-pointer px-4 py-2"}>Logout</button>
                               </SignOutButton>
                              <UserButton />
                          </SignedIn>
                     </div>
                </div>
        </div>
    )
}
export default Header
