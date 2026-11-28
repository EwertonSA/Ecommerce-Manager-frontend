import { ProductType } from '@/src/Service/productService'
import styles from './styels.module.scss'
import { ReactNode } from 'react'
export interface RecommendedProps{
product:ProductType
}
export const Card=({product}:RecommendedProps)=>{
const img=process.env.NEXT_PUBLIC_BASEURL

return(
<div key={product.id} className={styles.main}>
<img src={`${img}/${product.thumbnail}`} alt={product.name}  className={styles.img}/>
<p>{product.name}</p>
<p>{product.stockQuantity}</p>
<p>{product.price}</p>
</div>
)
}