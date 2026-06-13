import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useParams, useNavigate } from 'react-router-dom'
import { useProduct } from '@/context/ProductContext'

import { useAutoSave } from '@/hooks/useAutoSave'
import { useUnsavedChanges } from '@/hooks/useUnsavedChanges'
import StepperProgress from '@/components/wizard/StepperProgress'
import Step1BasicInfo from '@/components/wizard/Step1BasicInfo'
import Step2ProductType from '@/components/wizard/Step2ProductType'
import Step3Media from '@/components/media/Step3Media'
import Step4Attributes from '@/components/wizard/Step4Attributes'
import Step5Variants from '@/components/variants/Step5Variants'
import Step6Pricing from '@/components/variants/Step6Pricing'
import Step7ShippingSEO from '@/components/seo/Step7ShippingSEO'
import Step8Review from '@/components/wizard/Step8Review'
import Card from '@/components/shared/Card'


const ProductWizard = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const {
    productData,
    setCurrentStep,
    getCompletionPercentage,
    getProductById,
    updateProductDraft,
    resetProduct,
    saveDraft,
  } = useProduct()



  const currentStep = productData.currentStep

  // Enable auto-save and unsaved changes warning
  useAutoSave(30000)
  useUnsavedChanges()

  const goToStep = (step) => setCurrentStep(step)
  const nextStep = () => setCurrentStep(Math.min(currentStep + 1, 8))
  const prevStep = () => setCurrentStep(Math.max(currentStep - 1, 1))

  const completionPercentage = getCompletionPercentage()

  const initializedIdRef = useRef(null)

  useEffect(() => {
    if (initializedIdRef.current === id) return
    initializedIdRef.current = id

    // Create mode: ensure wizard starts brand-new
    if (!id) {
      resetProduct()
      saveDraft()
      setCurrentStep(1)
      return
    }

    // Edit mode: hydrate wizard from existing catalog product
    if (!getProductById) return

    const existing = getProductById(id)
    if (!existing) return

    updateProductDraft(existing)
    setCurrentStep(1)
  }, [id, getProductById, updateProductDraft, resetProduct, saveDraft, setCurrentStep])




  const renderStep = () => {
    switch (currentStep) {
      case 1: return <Step1BasicInfo onNext={nextStep} />
      case 2: return <Step2ProductType onNext={nextStep} onBack={prevStep} />
      case 3: return <Step3Media onNext={nextStep} onBack={prevStep} />
      case 4: return <Step4Attributes onNext={nextStep} onBack={prevStep} />
      case 5: return <Step5Variants onNext={nextStep} onBack={prevStep} />
      case 6: return <Step6Pricing onNext={nextStep} onBack={prevStep} />
      case 7: return <Step7ShippingSEO onNext={nextStep} onBack={prevStep} />
      case 8: return <Step8Review onBack={prevStep} />
      default: return <Step1BasicInfo onNext={nextStep} />
    }
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Create Product
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Completion:
            </span>
            <div className="w-32 bg-gray-200 dark:bg-dark-700 rounded-full h-2">
              <motion.div
                animate={{ width: `${completionPercentage}%` }}
                className="bg-gradient-to-r from-primary-500 to-purple-600 h-2 rounded-full"
              />
            </div>
            <span className="text-sm font-semibold text-primary-600">
              {completionPercentage}%
            </span>
          </div>
        </div>
      </div>

      {/* Stepper */}
      <Card className="p-4 mb-6">
        <StepperProgress
          currentStep={currentStep}
          completedSteps={productData.completedSteps}
          onStepClick={goToStep}
        />
      </Card>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div key={currentStep}>
          {renderStep()}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export default ProductWizard