import { HeaderAuth } from "@/src/Components/Common/HeaderAuth";
import "../../src/styles/globals.scss";
import "bootstrap/dist/css/bootstrap.min.css";
import { GuardRoutes } from "@/src/Components/Auth/Guard";


export default function Layout({ children }:LayoutProps<"/">) {
return (
<GuardRoutes>
<HeaderAuth/>
<main>{children}</main>
</GuardRoutes>
);
}
