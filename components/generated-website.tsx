"use client"

import { useMemo } from "react"
import Hero1 from "@/components/templates/hero/hero1"
import Hero2 from "@/components/templates/hero/hero2"
import Hero3 from "@/components/templates/hero/hero3"
import Hero4 from "@/components/templates/hero/hero4"
import Hero5 from "@/components/templates/hero/hero5"
import Hero6 from "@/components/templates/hero/hero6"
import Hero7 from "@/components/templates/hero/hero7"
import Hero8 from "@/components/templates/hero/hero8"
import Hero9 from "@/components/templates/hero/hero9"
import Hero10 from "@/components/templates/hero/hero10"
import Services1 from "@/components/templates/services/services1"
import Services2 from "@/components/templates/services/services2"
import Services3 from "@/components/templates/services/services3"
import Services4 from "@/components/templates/services/services4"
import Services5 from "@/components/templates/services/services5"
import Services6 from "@/components/templates/services/services6"
import Services7 from "@/components/templates/services/services7"
import Services8 from "@/components/templates/services/services8"
import Services9 from "@/components/templates/services/services9"
import Services10 from "@/components/templates/services/services10"
import Pricing1 from "@/components/templates/pricing/pricing1"
import Pricing2 from "@/components/templates/pricing/pricing2"
import Pricing3 from "@/components/templates/pricing/pricing3"
import Pricing4 from "@/components/templates/pricing/pricing4"
import Pricing5 from "@/components/templates/pricing/pricing5"
import Pricing6 from "@/components/templates/pricing/pricing6"
import Pricing7 from "@/components/templates/pricing/pricing7"
import Pricing8 from "@/components/templates/pricing/pricing8"
import Pricing9 from "@/components/templates/pricing/pricing9"
import Pricing10 from "@/components/templates/pricing/pricing10"
import About1 from "@/components/templates/about/about1"
import About2 from "@/components/templates/about/about2"
import About3 from "@/components/templates/about/about3"
import About4 from "@/components/templates/about/about4"
import About5 from "@/components/templates/about/about5"
import About6 from "@/components/templates/about/about6"
import About7 from "@/components/templates/about/about7"
import About8 from "@/components/templates/about/about8"
import About9 from "@/components/templates/about/about9"
import About10 from "@/components/templates/about/about10"
import Contact1 from "@/components/templates/contact/contact1"
import Contact2 from "@/components/templates/contact/contact2"
import Contact3 from "@/components/templates/contact/contact3"
import Contact4 from "@/components/templates/contact/contact4"
import Contact5 from "@/components/templates/contact/contact5"
import Contact6 from "@/components/templates/contact/contact6"
import Contact7 from "@/components/templates/contact/contact7"
import Contact8 from "@/components/templates/contact/contact8"
import Contact9 from "@/components/templates/contact/contact9"
import Contact10 from "@/components/templates/contact/contact10"
import Footer1 from "@/components/templates/footer/footer1"
import Footer2 from "@/components/templates/footer/footer2"
import Footer3 from "@/components/templates/footer/footer3"
import Footer4 from "@/components/templates/footer/footer4"
import Footer5 from "@/components/templates/footer/footer5"
import Footer6 from "@/components/templates/footer/footer6"
import Footer7 from "@/components/templates/footer/footer7"
import Footer8 from "@/components/templates/footer/footer8"
import Footer9 from "@/components/templates/footer/footer9"
import Footer10 from "@/components/templates/footer/footer10"

const heroTemplates = [Hero1, Hero2, Hero3, Hero4, Hero5, Hero6, Hero7, Hero8, Hero9, Hero10]
const servicesTemplates = [
  Services1,
  Services2,
  Services3,
  Services4,
  Services5,
  Services6,
  Services7,
  Services8,
  Services9,
  Services10,
]
const pricingTemplates = [
  Pricing1,
  Pricing2,
  Pricing3,
  Pricing4,
  Pricing5,
  Pricing6,
  Pricing7,
  Pricing8,
  Pricing9,
  Pricing10,
]
const aboutTemplates = [About1, About2, About3, About4, About5, About6, About7, About8, About9, About10]
const contactTemplates = [
  Contact1,
  Contact2,
  Contact3,
  Contact4,
  Contact5,
  Contact6,
  Contact7,
  Contact8,
  Contact9,
  Contact10,
]
const footerTemplates = [Footer1, Footer2, Footer3, Footer4, Footer5, Footer6, Footer7, Footer8, Footer9, Footer10]

export default function GeneratedWebsite({ businessData }) {
  const selectedTemplates = useMemo(() => {
    return {
      Hero: heroTemplates[Math.floor(Math.random() * heroTemplates.length)],
      Services: servicesTemplates[Math.floor(Math.random() * servicesTemplates.length)],
      Pricing: pricingTemplates[Math.floor(Math.random() * pricingTemplates.length)],
      About: aboutTemplates[Math.floor(Math.random() * aboutTemplates.length)],
      Contact: contactTemplates[Math.floor(Math.random() * contactTemplates.length)],
      Footer: footerTemplates[Math.floor(Math.random() * footerTemplates.length)],
    }
  }, [])

  const processedData = {
    ...businessData,
    services: businessData?.services
      ? businessData.services
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean)
      : [],
    pricing: businessData?.pricing
      ? businessData.pricing
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean)
      : [],
  }

  const downloadWebsite = () => {
    const tempDiv = document.createElement("div")
    tempDiv.className = "min-h-screen"

    const heroElement = document.querySelector(".hero-section")
    const servicesElement = document.querySelector(".services-section")
    const pricingElement = document.querySelector(".pricing-section")
    const aboutElement = document.querySelector(".about-section")
    const contactElement = document.querySelector(".contact-section")
    const footerElement = document.querySelector(".footer-section")

    let sectionsHTML = ""
    if (heroElement) sectionsHTML += heroElement.outerHTML
    if (servicesElement) sectionsHTML += servicesElement.outerHTML
    if (pricingElement) sectionsHTML += pricingElement.outerHTML
    if (aboutElement) sectionsHTML += aboutElement.outerHTML
    if (contactElement) sectionsHTML += contactElement.outerHTML
    if (footerElement) sectionsHTML += footerElement.outerHTML

    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${processedData.companyName} - Professional Laundry Services</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        body { font-family: 'Inter', sans-serif; }
        .bg-clip-text { -webkit-background-clip: text; background-clip: text; }
        .text-transparent { color: transparent; }
    </style>
</head>
<body>
    ${sectionsHTML}
</body>
</html>`

    const blob = new Blob([htmlContent], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${processedData.companyName.replace(/[^a-zA-Z0-9]/g, "-").toLowerCase()}-website.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (!businessData) {
    return <div>Loading...</div>
  }

  return (
    <div className="min-h-screen">
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={downloadWebsite}
          className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-200 font-medium"
        >
          📥 Download Website
        </button>
      </div>

      <div className="generated-website-content">
        {selectedTemplates.Hero && (
          <div className="hero-section">
            <selectedTemplates.Hero businessData={processedData} />
          </div>
        )}
        {selectedTemplates.Services && (
          <div className="services-section">
            <selectedTemplates.Services businessData={processedData} />
          </div>
        )}
        {selectedTemplates.Pricing && (
          <div className="pricing-section">
            <selectedTemplates.Pricing businessData={processedData} />
          </div>
        )}
        {selectedTemplates.About && (
          <div className="about-section">
            <selectedTemplates.About businessData={processedData} />
          </div>
        )}
        {selectedTemplates.Contact && (
          <div className="contact-section">
            <selectedTemplates.Contact businessData={processedData} />
          </div>
        )}
        {selectedTemplates.Footer && (
          <div className="footer-section">
            <selectedTemplates.Footer businessData={processedData} />
          </div>
        )}
      </div>
    </div>
  )
}
