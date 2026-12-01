'use client'
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from "react"

interface GuardRouterProps{
children:React.ReactNode
}
export const GuardRoutes=({children}:GuardRouterProps)=>{
const router=useRouter()
const [authorized,setAuthorized]=useState(false)
useEffect(()=>{
const token=sessionStorage.getItem('ecommerce')
if(!token){
router.replace('/login')
return
}
setAuthorized(true)
},[router])
if(!authorized){
return null
}
return(
<>
{children}
</>
)
}