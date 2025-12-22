import { Bell, Monitor, Palette, UserCog, Wrench } from 'lucide-react';


const sidebarNavItems = [
  {
    title: 'Profile',
    href: '/settings',
    icon: <UserCog size={18} />,
  },
  {
    title: 'Account',
    href: '/settings/account',
    icon: <Wrench size={18} />,
  },
  {
    title: 'Appearance',
    href: '/settings/appearance',
    icon: <Palette size={18} />,
  },
  {
    title: 'Notifications',
    href: '/settings/notifications',
    icon: <Bell size={18} />,
  },
  {
    title: 'Display',
    href: '/settings/display',
    icon: <Monitor size={18} />,
	disabled: true,
  },
]


export default function SettingsPage() {
	return (
		<div className="flex items-center justify-center h-96">
			<h1 className="text-2xl font-semibold text-gray-600">Settings</h1>
		</div>
	);
}
