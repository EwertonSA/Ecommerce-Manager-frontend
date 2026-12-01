import { ProductSession } from "../../../src/Components/Auth/ProductSection";
import { GetAllProducts } from "../../../src/Components/Auth/GetAllProducts";

export default async function Home(){
return(
<>
<ProductSession/>
<GetAllProducts/>
</>
)
}