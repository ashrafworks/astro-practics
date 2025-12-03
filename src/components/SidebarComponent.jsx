export default function Sidebar() {
return (
<div className="w-64 h-screen bg-gray-900 text-white p-5 fixed left-0 top-0">
<h1 className="text-2xl font-bold mb-8">Dashboard</h1>


<nav className="flex flex-col gap-4">
<a href="/dashboard" className="hover:text-blue-400">Home</a>
<a href="/dashboard/users" className="hover:text-blue-400">Users</a>
<a href="/dashboard/analytics" className="hover:text-blue-400">Analytics</a>
<a href="/dashboard/settings" className="hover:text-blue-400">Settings</a>
</nav>
</div>
);
}