import React, { useContext } from 'react'
import {signOut} from "firebase/auth"
import { auth } from '../firebase';

const SidenavHeader = () => {
    return(
        <header class="p-4 border-b border-gray-300 flex justify-between items-center bg-indigo-600 text-white">
            <h1 class="text-2xl font-semibold">Chat GCP</h1>
             <button className="cursor-pointer" onClick={()=>signOut(auth)}>Logout</button>
          </header>
    )
}

export default SidenavHeader;
