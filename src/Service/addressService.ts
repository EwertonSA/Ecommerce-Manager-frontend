import { api } from "./api"

export interface AddressAttributes{
customerId?:string
zipCode:string
street:string
neighborhood:string
number:string
city:string
state:string
country:string
complement?: string
isDefault:boolean
}
export const addressService={
getAddress:async()=>{
try {
const token=sessionStorage.getItem('ecommerce')
const res=await api.get('/address',{
headers:{Authorization:`Bearer ${token}`}
})
return res
} catch (error:any) {
 return error.message   
}
},
create:async(attributes:AddressAttributes)=>{
try {
const token= sessionStorage.getItem('ecommerce')
const res=await api.post<AddressAttributes[]>('/address',attributes,{
headers:{
Authorization:`Bearer ${token}`
}
})
return res

} catch (error:any) {
return error.response
}
}}