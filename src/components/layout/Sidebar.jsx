import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Tag,
  Folder,
  Image,
  FileText,
  Plus,
} from 'lucide-react'

const menuItems = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    title: 'Products',
    icon: Package,
    path: '/products',
    badge: '24',
  },
  {
    title: 'Orders',
    icon: ShoppingCart,
    path: '/orders',
    badge: '8',
  },
  {
    title: 'Customers',
    icon: Users,
    path: '/customers',
  },
  {
    title: 'Analytics',
    icon: BarChart3,
    path: '/analytics',
  },
  {
    title: 'Categories',
    icon: Folder,
    path: '/categories',
  },
  {
    title: 'Brands',
    icon: Tag,
    path: '/brands',
  },
  {
    title: 'Media',
    icon: Image,
    path: '/media',
  },
  {
    title: 'Reports',
    icon: FileText,
    path: '/reports',
  },
  {
    title: 'Settings',
    icon: Settings,
    path: '/settings',
  },
]

const Sidebar = () => {
  const location = useLocation()

  return (
    <div className="w-[280px] h-full bg-white dark:bg-[#0B1220] backdrop-blur-lg border-r border-[#E5E7EB] dark:border-[#1F2937] overflow-y-auto">

      {/* Quick Action */}
      <div className="p-4">
        <NavLink to="/products/create">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >

            <Plus className="w-5 h-5" />
            Create Product
          </motion.button>
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="px-3 py-2">
        <div className="space-y-1">
          {menuItems.map((item, index) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path

            return (
              <NavLink
                key={index}
                to={item.path}
                className={`
                  relative flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200
                  ${isActive 
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400' 
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-800'
                  }
                `}
              >
                {/* Active Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary-600 rounded-r-full"
                  />
                )}

                {/* Icon */}
                <Icon className="w-5 h-5 flex-shrink-0" />

                {/* Label */}
                <span className="font-medium flex-1">{item.title}</span>

                {/* Badge */}
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs font-semibold bg-primary-100 dark:bg-primary-900/40 text-primary-600 dark:text-primary-400 rounded-full">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Bottom Card */}
      <div className="p-4 m-4 mt-8 bg-gradient-to-br from-primary-500 to-purple-600 rounded-xl text-white">
        <h3 className="font-semibold mb-1">Need Help?</h3>
        <p className="text-sm text-white/80 mb-3">
          Check our documentation for detailed guides
        </p>
        <button className="w-full px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-sm font-medium transition-colors">
          View Docs
        </button>
      </div>
    </div>
  )
}

export default Sidebar