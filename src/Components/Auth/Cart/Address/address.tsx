'use client'
import { AddressAttributes, addressService, createAddressAttributes } from "@/src/Service/addressService"
import useSWR, { mutate }  from "swr"
import styles from './style.module.scss'
import { Button } from "reactstrap"
import { Buttons } from "../Buttons"
import { useState } from "react"
import { AddressFormProps } from "./form"

export const Addresses=({onEdit}:AddressFormProps)=>{
const {data,error,isLoading}=useSWR<AddressAttributes[]>('/address',addressService.getAddress)
const [editAddress,setEditAddress]=useState<AddressAttributes|null>(null)

const handleUpdate=async(id:number,attributes:createAddressAttributes)=>{
const res=await addressService.update(id,attributes)
if(res.status===200||res.status===201){
setEditAddress(null)
mutate('/address')
}
}
if(isLoading)return <p>Carregando...</p>
if(error)return <p>Erro ao carregar</p>
if(!data)return <p>Erro ao renderizar</p>
console.log(data)
return(
<>
<h1 className="text-center">Meus endereços</h1>
<div className={styles.main}>
{data.map((address:AddressAttributes)=>(
<div key={address.id} className={styles.container}>
<p className={styles.street}>{address.street}</p>
<p className={styles.data}>{address.zipCode}</p> 
<p className={styles.data}>{address.number}</p>  
<p className={styles.data}>{address.neighborhood}</p>
<p className={styles.data}>{address.city}</p>  
<p className={styles.data}>{address.state}</p> 
<p className={styles.data}>{address.country}</p> 
<p className={styles.data}>{address.complement}</p> 
<div className={styles.btn}>
<Button className={styles.btnEdit} onClick={()=>onEdit(address)}>Editar</Button>
<Button className={styles.btnDel}>Deletar</Button>
</div>
</div>

))}

</div>
</>

)
}