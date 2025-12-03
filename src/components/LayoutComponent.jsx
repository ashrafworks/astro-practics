import Header from "./HeaderComponent.jsx";
import Sidebar from "./SidebarComponent.jsx";


export default function Layout({ children }) {
return (
<div className="flex">
<Sidebar />


<div className="ml-64 w-full min-h-screen bg-gray-100">
<Header />
<div className="p-6">{children}</div>
</div>
</div>
);
}