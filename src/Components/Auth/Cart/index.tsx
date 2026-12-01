'use client'
import { useCart } from "./hooks/useCart"
import styles from './style.module.scss'
import { Container, Input } from "reactstrap"
import { Buttons } from "./Buttons"
import { CartAmount } from "./CartAmount"
import { Recommended } from "./Recommended"
import { SlideRecommeded } from "./SlideRecommeded"
import { ProductType } from "@/src/Service/productService"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { GuardRoutes } from "../Guard"
export const Cart=()=>{
const router=useRouter()
const {cart,handleDecrease,handleIncrease}=useCart()
return(
<div className={styles.main}>
<h1 className={styles.title}>Produtos adicionados ao carrinho</h1>
<div className={styles.cart}><CartAmount cart={cart}/></div>
{cart.map((product)=>{
const baseUrl= process.env.NEXT_PUBLIC_BASEURL
const imgUrl=`${baseUrl}/${product.thumbnail}`
return(    
<div key={product.id} className={styles.card}>
<Container className={styles.container}> 
<div className={styles.side}>
<img src={imgUrl} alt={product.name} className={styles.img}/>
<p>{product.name}</p>
<p>{product.price}</p>
</div>
<Buttons product={product} onIncrease={handleIncrease} onDecrease={handleDecrease}/>
</Container>
</div>
)})}
<h1>Você também pode gostar</h1>
<Recommended/>
</div>
)
}