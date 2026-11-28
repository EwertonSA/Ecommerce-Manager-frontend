import { SlideComponent } from "@/src/Components/Common/SlideComponent"
import { Card, RecommendedProps } from "../Recommended/Card"
import { ProductType } from "@/src/Service/productService"
import { ReactNode } from "react"
import styles from '../style.module.scss'
interface newRecommended{
products:ProductType[]
items?:number
width?:number
render?:(product:ProductType)=>ReactNode
}
export const SlideRecommeded=({products}:newRecommended)=>{
return(
<div className={styles.slide}>
<SlideComponent products={products} render={(product)=><Card product={product}></Card>}/>
</div>
)
}