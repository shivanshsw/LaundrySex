"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import GeneratedWebsite from "@/components/generated-website"

export default function LaundryGenerator() {
  const [formData, setFormData] = useState({
    companyName: "",
    tagline: "",
    services: "",
    pricing: "",
    address: "",
    phone: "",
    whatsapp: "",
    email: "",
    themeColor: "#3B82F6",
  })

  const [showWebsite, setShowWebsite] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const generateWebsite = () => {
    setShowWebsite(true)
  }

  const surpriseMe = () => {
    setFormData({
      companyName: "Fresh & Clean Laundry",
      tagline: "Your clothes deserve the best care",
      services: "Wash & Fold, Dry Cleaning, Pickup & Delivery, Ironing Service, Stain Removal",
      pricing: "Basic Wash: $2.50/lb, Premium Service: $3.50/lb, Dry Cleaning: $8-15/item",
      address: "123 Main Street, Downtown City, NY 10001",
      phone: "(555) 123-4567",
      whatsapp: "+15551234567",
      email: "hello@freshcleanlaundry.com",
      themeColor: "#06B6D4",
    })
  }

  if (showWebsite) {
    return (
      <div className="min-h-screen">
        <div className="fixed top-4 left-4 z-50">
          <Button onClick={() => setShowWebsite(false)} variant="outline" className="bg-white/90 backdrop-blur-sm">
            ← Back to Generator
          </Button>
        </div>
        <GeneratedWebsite businessData={formData} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Laundry Website Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Create a professional website for your laundry business in minutes. Modern, clean, and ready to attract
            customers.
          </p>
        </div>

        <Card className="max-w-4xl mx-auto shadow-2xl border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader className="text-center pb-8">
            <CardTitle className="text-2xl font-semibold text-gray-800">Tell us about your business</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="companyName" className="text-sm font-medium">
                  Company Name *
                </Label>
                <Input
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="e.g., Fresh & Clean Laundry"
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tagline" className="text-sm font-medium">
                  Tagline / Slogan
                </Label>
                <Input
                  id="tagline"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleInputChange}
                  placeholder="e.g., Your clothes deserve the best care"
                  className="h-12"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="services" className="text-sm font-medium">
                Services (comma separated)
              </Label>
              <Textarea
                id="services"
                name="services"
                value={formData.services}
                onChange={handleInputChange}
                placeholder="e.g., Wash & Fold, Dry Cleaning, Pickup & Delivery, Ironing Service"
                className="min-h-[80px]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricing" className="text-sm font-medium">
                Pricing Information
              </Label>
              <Textarea
                id="pricing"
                name="pricing"
                value={formData.pricing}
                onChange={handleInputChange}
                placeholder="e.g., Basic Wash: $2.50/lb, Premium Service: $3.50/lb"
                className="min-h-[80px]"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-sm font-medium">
                  Phone Number
                </Label>
                <Input
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="(555) 123-4567"
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address
                </Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="hello@yourlaundry.com"
                  className="h-12"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="whatsapp" className="text-sm font-medium">
                  WhatsApp Number
                </Label>
                <Input
                  id="whatsapp"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleInputChange}
                  placeholder="+1 555 123 4567"
                  className="h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="themeColor" className="text-sm font-medium">
                  Theme Color
                </Label>
                <div className="flex gap-2">
                  <Input
                    id="themeColor"
                    name="themeColor"
                    type="color"
                    value={formData.themeColor}
                    onChange={handleInputChange}
                    className="w-16 h-12 p-1 border-2"
                  />
                  <Input
                    value={formData.themeColor}
                    onChange={handleInputChange}
                    name="themeColor"
                    placeholder="#3B82F6"
                    className="h-12 flex-1"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="text-sm font-medium">
                Business Address
              </Label>
              <Textarea
                id="address"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="123 Main Street, Downtown City, NY 10001"
                className="min-h-[60px]"
              />
            </div>

            <div className="flex gap-4 pt-6">
              <Button
                onClick={generateWebsite}
                disabled={!formData.companyName}
                className="flex-1 h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200"
              >
                🚀 Generate My Website
              </Button>
              <Button
                onClick={surpriseMe}
                variant="outline"
                className="h-14 px-8 text-lg font-medium border-2 hover:bg-gray-50 bg-transparent"
              >
                ✨ Surprise Me
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
