'use client'
import { AddressAttributes, addressService, createAddressAttributes } from "@/src/Service/addressService"
import { useRouter } from "next/navigation"
import React, { FormEvent, useEffect, useState } from "react"
import { Button, Container, Form, FormGroup, Input, Label } from "reactstrap"
export interface AddressFormProps{
initialAddress?:AddressAttributes|null
onEdit:(address:AddressAttributes)=>void
onSuccess?:()=>void
}
export const AddressForm=({initialAddress,onSuccess}:AddressFormProps)=>{
const [address,setAddress]=useState<createAddressAttributes>({
zipCode:'',
street:'',
neighborhood:'',
number:'',
city:'',
state:'',
country:"",
complement:'',
isDefault:false
})
useEffect(() => {
if (initialAddress) {
setAddress({
zipCode: initialAddress.zipCode ?? '',
street: initialAddress.street ?? '',
neighborhood: initialAddress.neighborhood ?? '',
number: String(initialAddress.number ?? ''),
city: initialAddress.city ?? '',
state: initialAddress.state ?? '',
country: initialAddress.country ?? '',
complement: initialAddress.complement ?? '',
isDefault: Boolean(initialAddress.isDefault),
})
} else {
setAddress({
zipCode: '',
street: '',
neighborhood: '',
number: '',
city: '',
state: '',
country: '',
complement: '',
isDefault: false,
})
}
}, [initialAddress])
const [loading,setLoading]=useState(false)
const [error,setError]=useState<string|null>(null)
const [toastColor, setToastColor]=useState('')
const [toastOpen, setToastOpen]=useState(false)
const [toastMessage, setToastMessage]=useState('')
const router=useRouter()
const formatCep=(value:string)=>{
const digits=value.replace(/\D/g,'').slice(0,8)
if(digits.length>5){
return `${digits.slice(0,5)}-${digits.slice(5)}`
}
return digits
}
const fetchAddress=async(cep:string)=>{
const clean= cep.replace(/\D/g,'')
if(clean.length!==8)return
setLoading(true)
setError(null)
try {
const response=await fetch(`https://viacep.com.br/ws/${clean}/json/`)
const data=await response.json()
if(!data||data.erro){
setError("CEP not found")
setToastColor('bg-danger')
setToastMessage("CEP não encontrado")
setToastOpen(true)
setTimeout(()=>setToastOpen(false),3000)
return
}
setAddress((previous)=>({
...previous,  street:data.logradouro, neighborhood:data.bairro, city:data.localidade, state:data.uf 
}))
} catch (error) {
setError("Falha ao buscar CEP, tenho novamente!")   
}finally{
setLoading(false)
}
}
const handleCepChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
const formatted=formatCep(e.target.value)
setAddress((prev)=>({...prev,zipCode:formatted}))
if(formatted.replace(/\D/g,'').length===8){
fetchAddress(formatted)
}
}
const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
const {name,type, value,checked}=e.target
setAddress((prev)=>({...prev, [name]:type==='checkbox'?checked:value}))
}
const handleSubmit=async(e:FormEvent<HTMLFormElement>)=>{
e.preventDefault()
const formData= new FormData(e.currentTarget)
const zipCode= formData.get('zipCode')?.toString()||''
const street=formData.get('street')?.toString()||''
const number=formData.get('number')?.toString()||''
const neighborhood=formData.get('neighborhood')?.toString()||''
const complement=formData.get('complement')?.toString()||''
const city=formData.get('city')?.toString()||''
const state= formData.get('state')?.toString()||''
const country= formData.get("country")?.toString()||''
const isDefault=Boolean(formData.get('isDefault'))
const params={zipCode,street,number,neighborhood,complement,city,state,country,isDefault}
const res=initialAddress?.id?await addressService.update(initialAddress.id,params):
await addressService.create(params)
const status= res?.status
if(status===200||status===201){
if(onSuccess){
onSuccess()
}else{
router.push('/cart')
}
}else{
setToastColor('bg-danger')
setToastMessage('Não foi possível salvar o endereço')
setToastOpen(true)
setTimeout(()=>setToastOpen(false),3000)
}
}
return(
<>
<main>
<Container>
<div><p>Adicione um Endereço</p></div>
<Form onSubmit={handleSubmit}>
<FormGroup>
<Label for="cep">CEP</Label>
<Input type="text" name="zipCode" id="zipCode" inputMode="numeric" placeholder="12345-678" 
value={address.zipCode} onChange={handleCepChange} />
{loading&&<p>Searching CEP...</p>}
{error&&<p>{error}</p>}
</FormGroup>
<FormGroup>
<Label for="street">Nome da Rua</Label>
<Input type="text" id="street" name="street"  value={address.street} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="street">Número</Label>
<Input type="text" id="number" name="number"  value={address.number} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="neighborhood">Nome do Bairro</Label>
<Input type="text" id="neighborhood" name="neighborhood" value={address.neighborhood} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="city">Nome da Cidade</Label>
<Input type="text" id="city" name="city" value={address.city} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="state">Nome do Estado</Label>
<Input type="text" id="state" name="state" value={address.state} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="street">Nome do País</Label>
<Input type="text" id="country" name="country"  value={address.country} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="street">Complemento</Label>
<Input type="text" id="complement" name="complement" value={address.complement} onChange={handleChange}/>
</FormGroup>
<FormGroup>
<Label for="isDefault" check>Padrão</Label>
<Input type="checkbox" id="isDefault" name="isDefault" checked={address.isDefault} onChange={handleChange}/>
</FormGroup>
<Button type="submit">Salvar</Button>
</Form>

</Container>
</main>
</>
)
}