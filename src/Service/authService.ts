import { api } from "./api"

interface RegisterParams{
name:string
email:string,
password:string
}
interface LoginParams{
email:string
password:string
}

export const authService={
register:async(params:RegisterParams)=>{
const res=await api.post('/auth/register', params).catch((err)=>{
if(err.response.status===400) {return err.response}
return err
})
return res
},
login:async(params:LoginParams)=>{
try {
const res=await api.post('/auth/login', params)
if(res.status===200||res.status===201){
sessionStorage.setItem('ecommerce',res.data.token)
}
return res
} catch (err:any) {
if(err.response.status===400||err.response.status===401){
return err.response}
if(err.response.status===500)throw new Error("Erro interno do servidor")
}
},
customerRegister:async(params:RegisterParams)=>{
try {
const res=await api.post('/customer/register',params)
return res
} catch (err:any) {
if(err.response.status===400||err.response.status===401){
return err.response}
if(err.response.status===500)throw new Error("Erro interno do servidor")
}
},
customerLogin:async(params:LoginParams)=>{
try {
const res=await api.post('/customer/login',params)
if(res.status===200||res.status===201)sessionStorage.setItem('ecommerce',res.data.token)
return res
} catch (err:any) {
if(err.response.status===400||err.response.status===401){
return err.response}
if(err.response.status===500)throw new Error("Erro interno do servidor")
}
}
}