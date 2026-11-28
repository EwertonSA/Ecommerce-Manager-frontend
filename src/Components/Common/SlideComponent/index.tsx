'use client'
import { ProductType } from "@/src/Service/productService";
import {Splide, SplideSlide} from "@splidejs/react-splide";
import '@splidejs/splide/dist/css/splide.min.css'
import { SlideCard } from "../SlideCard";
import { ReactNode } from "react";

export interface props{
products:ProductType[]
items?:number
width?:number
render?:(product:ProductType)=>ReactNode
}
export const SlideComponent=({products,items=4,width=300,render}:props)=>{
const list=Array.isArray(products)?products:[]
if(list.length===0)return null
const count=Math.min(list.length,items)
const over= list.length>items
const safe=Math.max(count,1)

return(
<>
<div className="d-flex flex-coloumn align-items-center py-2">
<Splide options={{type:over?'loop':'slide',perPage:safe, perMove:1, width:safe*width, pagination:false,
arrows:over,
drag:over,
breakpoints:{
1200:{perPage:safe>=2?2:1,width:safe>=2?width*2:width,arrows:over,
drag:over},
600:{perPage:1,width:width,arrows:over,
drag:over},
300:{width:Math.min(width,250)}
}
}}>
{list.map((product)=>(
<SplideSlide key={product.id}>
{render?render(product):<SlideCard product={product}></SlideCard>}
</SplideSlide>))}
</Splide>
</div>
</>
)
}