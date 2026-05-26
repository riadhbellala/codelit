import Link from 'next/link';

export default function Sidebar() {
  return (
    <aside className="w-64 border-r h-full bg-gray-50 p-4 hidden md:block">
      <div className="mb-8">
        <h2 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-2">Menu</h2>
        <ul className="space-y-1">
          <li>
            <Link href="/dashboard" className="block px-2 py-1.5 rounded hover:bg-gray-200 text-sm">
              Dashboard
            </Link>
          </li>
          {/* Add more links here later */}
        </ul>
      </div>
    </aside>
  );
}
