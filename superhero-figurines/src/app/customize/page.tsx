'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/Button'
import ModelViewer from '@/components/3d/ModelViewer'
import { formatPrice } from '@/lib/utils'
import { FIGURINE_PRODUCTS, MATERIALS, SIZES } from '@/lib/products'

// Mock data for character templates
const CHARACTER_TEMPLATES = [
  { id: 'superhero', name: 'Classic Superhero', price: 0, description: 'Traditional cape and emblem' },
  { id: 'warrior', name: 'Warrior Knight', price: 10, description: 'Medieval armor and sword' },
  { id: 'spacemarine', name: 'Space Marine', price: 15, description: 'Futuristic combat armor' },
  { id: 'mage', name: 'Mage Wizard', price: 12, description: 'Mystical robes and staff' },
  { id: 'cyber', name: 'Cyber Hero', price: 18, description: 'High-tech cyberpunk gear' },
]

const CHARACTER_POSES = [
  { id: 'heroic', name: 'Heroic Stance', description: 'Classic superhero pose' },
  { id: 'flying', name: 'Flying Pose', description: 'Dynamic action pose' },
  { id: 'power', name: 'Power Pose', description: 'Arms crossed, confident' },
  { id: 'battle', name: 'Battle Ready', description: 'Combat stance' },
  { id: 'victory', name: 'Victory Pose', description: 'Triumphant gesture' },
]

const COLOR_OPTIONS = [
  { id: 'blue', name: 'Classic Blue', color: '#1e40af' },
  { id: 'red', name: 'Heroic Red', color: '#dc2626' },
  { id: 'green', name: 'Forest Green', color: '#16a34a' },
  { id: 'purple', name: 'Royal Purple', color: '#7c3aed' },
  { id: 'black', name: 'Shadow Black', color: '#1f2937' },
  { id: 'gold', name: 'Golden Hero', color: '#ca8a04' },
]

export default function CustomizePage() {
  const [selectedTemplate, setSelectedTemplate] = useState<typeof CHARACTER_TEMPLATES[number]>(CHARACTER_TEMPLATES[0])
  const [selectedPose, setSelectedPose] = useState<typeof CHARACTER_POSES[number]>(CHARACTER_POSES[0])
  const [selectedMaterial, setSelectedMaterial] = useState<typeof MATERIALS[number]>(MATERIALS[0])
  const [selectedSize, setSelectedSize] = useState<typeof SIZES[number]>(SIZES[1]) // Default to 6-inch
  const [selectedColor, setSelectedColor] = useState<typeof COLOR_OPTIONS[number]>(COLOR_OPTIONS[0])
  const [selectedProduct, setSelectedProduct] = useState(FIGURINE_PRODUCTS.CUSTOM)

  // Mock head model URL (in production, this would come from the previous step)
  const headModelUrl = '/models/heads/generated-head-sample.glb'

  const calculateTotalPrice = () => {
    const basePrice = selectedProduct.price
    const templatePrice = selectedTemplate.price
    const materialPrice = selectedMaterial.price
    const sizePrice = selectedSize.price
    
    return basePrice + templatePrice + materialPrice + sizePrice
  }

  const handleAddToCart = () => {
    const orderDetails = {
      character: selectedTemplate.name,
      pose: selectedPose.name,
      material: selectedMaterial.name,
      size: selectedSize.name,
      color: selectedColor.name,
      total: calculateTotalPrice()
    }
    
    alert(`Added to cart!\n\nDetails:\n${JSON.stringify(orderDetails, null, 2)}`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Customize Your Superhero</h1>
          <p className="text-xl text-gray-600">
            Fine-tune every detail of your custom figurine
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - 3D Preview */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h2 className="text-2xl font-semibold mb-4">Live Preview</h2>
              <ModelViewer 
                characterModel={selectedTemplate.id}
                headModel={headModelUrl}
                pose={selectedPose.id}
                material={selectedMaterial.id}
                color={selectedColor.color}
                className="h-[500px]"
              />
              <div className="mt-4 text-center text-sm text-gray-500">
                Drag to rotate • Scroll to zoom
              </div>
            </div>

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Order Summary</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Base Figurine ({selectedProduct.name})</span>
                  <span>{formatPrice(selectedProduct.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Character ({selectedTemplate.name})</span>
                  <span>{selectedTemplate.price > 0 ? `+${formatPrice(selectedTemplate.price)}` : 'Included'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Material ({selectedMaterial.name})</span>
                  <span>{selectedMaterial.price > 0 ? `+${formatPrice(selectedMaterial.price)}` : 'Included'}</span>
                </div>
                <div className="flex justify-between">
                  <span>Size ({selectedSize.name})</span>
                  <span>
                    {selectedSize.price > 0 ? `+${formatPrice(selectedSize.price)}` : 
                     selectedSize.price < 0 ? formatPrice(selectedSize.price) : 'Standard'}
                  </span>
                </div>
                <hr className="my-3" />
                <div className="flex justify-between font-bold text-lg">
                  <span>Total</span>
                  <span className="text-blue-600">{formatPrice(calculateTotalPrice())}</span>
                </div>
              </div>
              <Button 
                onClick={handleAddToCart}
                className="w-full mt-6"
                size="lg"
              >
                Add to Cart - {formatPrice(calculateTotalPrice())}
              </Button>
            </div>
          </div>

          {/* Right Column - Customization Options */}
          <div className="space-y-6">
            
            {/* Character Template Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Character Template</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {CHARACTER_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedTemplate.id === template.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{template.name}</div>
                    <div className="text-sm text-gray-600 mt-1">{template.description}</div>
                    <div className="text-sm font-medium text-blue-600 mt-2">
                      {template.price > 0 ? `+${formatPrice(template.price)}` : 'Included'}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Pose Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Pose Selection</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {CHARACTER_POSES.map((pose) => (
                  <button
                    key={pose.id}
                    onClick={() => setSelectedPose(pose)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedPose.id === pose.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-medium">{pose.name}</div>
                    <div className="text-sm text-gray-600 mt-1">{pose.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Color Scheme</h3>
              <div className="grid grid-cols-3 gap-4">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`p-3 rounded-lg border-2 text-center transition-all ${
                      selectedColor.id === color.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div 
                      className="w-8 h-8 rounded-full mx-auto mb-2"
                      style={{ backgroundColor: color.color }}
                    />
                    <div className="text-sm font-medium">{color.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Material Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Material & Finish</h3>
              <div className="space-y-3">
                {MATERIALS.map((material) => (
                  <button
                    key={material.id}
                    onClick={() => setSelectedMaterial(material)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedMaterial.id === material.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">{material.name}</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {material.id === 'pla' && 'Standard quality, eco-friendly plastic'}
                          {material.id === 'resin' && 'High-detail resin with smooth finish'}
                          {material.id === 'premium' && 'Hand-painted premium finish'}
                        </div>
                      </div>
                      <div className="text-sm font-medium text-blue-600">
                        {material.price > 0 ? `+${formatPrice(material.price)}` : 'Included'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold mb-4">Size Options</h3>
              <div className="space-y-3">
                {SIZES.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                      selectedSize.id === size.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium">{size.name} Height</div>
                        <div className="text-sm text-gray-600 mt-1">
                          {size.id === '3inch' && 'Perfect for desks and small displays'}
                          {size.id === '6inch' && 'Classic figurine size, most popular'}
                          {size.id === '12inch' && 'Large collector piece, impressive display'}
                        </div>
                      </div>
                      <div className="text-sm font-medium text-blue-600">
                        {size.price > 0 ? `+${formatPrice(size.price)}` : 
                         size.price < 0 ? formatPrice(size.price) : 'Standard'}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 