import { api } from "./api"

export interface AddressAttributes{
id:number
customerId:String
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
export type createAddressAttributes=Omit<AddressAttributes,'id'|'customerId'>
export const addressService={
getAddress:async()=>{
try {
const token=sessionStorage.getItem('ecommerce')
const res=await api.get('/address',{
headers:{Authorization:`Bearer ${token}`}
})
return res.data
} catch (error:any) {
 return error.message   
}
},
create:async(attributes:createAddressAttributes)=>{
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
},
update:async(id:number,attributes:createAddressAttributes)=>{
try {
const token=sessionStorage.getItem('ecommerce')
const updated= await api.put(`/address/${id}`,attributes,{
headers:{Authorization:`Bearer ${token}`}
})
return updated
} catch (err:any) {
if(err.response.status===400||err.response.status===401){
return err.response}
if(err.response.status===500)throw new Error("Erro interno do servidor")
}    
}
}
