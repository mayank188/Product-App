import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  Plus 
} from 'lucide-react'

import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'

const Dashboard = () => {

  const navigate = useNavigate()

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Dashboard
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Welcome back! Here's what's happening with your store.
          </p>
        </div>
        <Button icon={Plus} onClick={() => navigate('/products/create')}>
          Create Product
        </Button>
      </div>

      {/* Catalog Status */}
      <div className="mb-8">
        <Card className="p-6 bg-white border border-[#E5E7EB] dark:bg-[#111827] dark:border-[#1F2937]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-gray-600 dark:text-gray-300">Catalog Status</div>
              <div className="text-lg font-semibold text-gray-900 dark:text-gray-100 mt-1">
                Your product dashboard is ready.
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Create and publish products to manage them in the Products list.
              </p>
            </div>
          </div>
        </Card>
      </div>



      {/* Quick Actions */}
      <Card className="p-8 bg-[#FFFFFF] text-[#111827] border border-[#E5E7EB] dark:bg-[#111827] dark:text-[#F9FAFB] dark:border-[#1F2937]">


        <div className="flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold mb-2">Ready to add a new product?</h2>

              <p className="text-[#4B5563] dark:text-[#D1D5DB]/80">

              Use our powerful multi-step wizard to create products with variants

            </p>
          </div>
          <Button 
            variant="secondary" 
            icon={Plus}
            onClick={() => navigate('/products/create')}
          >
            Get Started
          </Button>
        </div>
      </Card>
    </div>
  )
}

export default Dashboard