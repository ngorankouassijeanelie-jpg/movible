'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowRight,
  Smartphone,
  CreditCard,
  CheckCircle2,
  Menu,
  X,
  Search,
  ChevronRight,
  Home as HomeIcon,
  Info,
  ShoppingBag,
  Calculator,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
} from 'lucide-react'

type Screen =
  | 'splash'
  | 'onboarding'
  | 'home'
  | 'how-it-works'
  | 'catalog'
  | 'product'
  | 'simulation'
  | 'customer-form'
  | 'confirmation'

interface Product {
  id: string
  name: string
  brand: string
  category: string
  condition: string
  color: string
  price: number
  imageUrl: string
  description: string
  stock: number
}

interface SimulationResult {
  id: string
  product: Product
  duration: number
  downPayment: number
  residualValue: number
  financedCapital: number
  monthlyPayment: number
  totalAmount: number
  annualRate: number
  disclaimer: string
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>('splash')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Product catalog state
  const [products, setProducts] = useState<Product[]>([])
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(false)
  const [filters, setFilters] = useState({
    category: 'all',
    brand: 'all',
    color: 'all',
    condition: 'all',
    search: '',
  })

  // Simulation state
  const [simulationResult, setSimulationResult] = useState<SimulationResult | null>(null)
  const [duration, setDuration] = useState(24)
  const [downPayment, setDownPayment] = useState(0)

  // Customer form state
  const [customerData, setCustomerData] = useState({
    simulationId: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    neighborhood: '',
    idType: '',
    idNumber: '',
    occupation: '',
    monthlyIncome: '',
    waveMethod: '',
  })
  const [formErrors, setFormErrors] = useState<Record<string, string>>({})
  const [submitting, setSubmitting] = useState(false)

  // Splash screen - shows for 2 seconds on first visit
  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('movible-onboarding')

    if (!hasSeenOnboarding) {
      const timer = setTimeout(() => {
        setScreen('onboarding')
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      const timer = setTimeout(() => {
        setScreen('home')
      }, 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  // Fetch products
  useEffect(() => {
    if (screen === 'catalog' || screen === 'home') {
      fetchProducts()
    }
  }, [screen, filters])

  const fetchProducts = async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams()
      if (filters.category && filters.category !== 'all') params.append('category', filters.category)
      if (filters.brand && filters.brand !== 'all') params.append('brand', filters.brand)
      if (filters.color && filters.color !== 'all') params.append('color', filters.color)
      if (filters.condition && filters.condition !== 'all') params.append('condition', filters.condition)

      const response = await fetch(`/api/products?${params}`)
      if (response.ok) {
        const data = await response.json()
        let filtered = data

        // Client-side search
        if (filters.search) {
          const searchLower = filters.search.toLowerCase()
          filtered = data.filter((p: Product) =>
            p.name.toLowerCase().includes(searchLower) ||
            p.brand.toLowerCase().includes(searchLower) ||
            p.category.toLowerCase().includes(searchLower)
          )
        }

        setProducts(filtered)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleStart = () => {
    localStorage.setItem('movible-onboarding', 'true')
    setScreen('home')
  }

  const handleSkip = () => {
    localStorage.setItem('movible-onboarding', 'true')
    setScreen('home')
  }

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product)
    setScreen('product')
    window.scrollTo(0, 0)
  }

  const handleStartSimulation = async (product: Product) => {
    setSelectedProduct(product)
    setDuration(24)
    setDownPayment(0)
    await calculateSimulation(product.id, 24, 0)
    setScreen('simulation')
    window.scrollTo(0, 0)
  }

  const calculateSimulation = async (productId: string, dur: number, downPay: number) => {
    try {
      const response = await fetch('/api/simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId,
          duration: dur,
          downPayment: downPay,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setSimulationResult(data)
      }
    } catch (error) {
      console.error('Error calculating simulation:', error)
    }
  }

  const handleDurationChange = (newDuration: number) => {
    setDuration(newDuration)
    if (selectedProduct) {
      calculateSimulation(selectedProduct.id, newDuration, downPayment)
    }
  }

  const handleDownPaymentChange = (newDownPayment: number) => {
    setDownPayment(newDownPayment)
    if (selectedProduct) {
      calculateSimulation(selectedProduct.id, duration, newDownPayment)
    }
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}

    if (!customerData.firstName) errors.firstName = 'Prénom requis'
    if (!customerData.lastName) errors.lastName = 'Nom requis'
    if (!customerData.phone) errors.phone = 'Téléphone requis'
    if (!customerData.address) errors.address = 'Adresse requise'
    if (!customerData.waveMethod) errors.waveMethod = 'Méthode de paiement requise'

    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmitRequest = async () => {
    if (!validateForm()) return

    setSubmitting(true)
    try {
      const response = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...customerData,
          monthlyIncome: customerData.monthlyIncome ? parseInt(customerData.monthlyIncome) : undefined,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setScreen('confirmation')
        window.scrollTo(0, 0)
      } else {
        const error = await response.json()
        setFormErrors({ submit: error.error || 'Erreur lors de la soumission' })
      }
    } catch (error) {
      console.error('Error submitting request:', error)
      setFormErrors({ submit: 'Erreur de connexion' })
    } finally {
      setSubmitting(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA'
  }

  // Splash screen
  if (screen === 'splash') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white">
        <h1 className="text-4xl font-semibold text-black tracking-tight">MOVIBLE</h1>
      </div>
    )
  }

  // Onboarding screen
  if (screen === 'onboarding') {
    return (
      <div className="flex flex-col items-center justify-between min-h-screen bg-white px-6 py-12">
        <div className="flex-1 flex flex-col items-center justify-center max-w-md text-center">
          <h1 className="text-3xl font-semibold text-black mb-6 leading-tight">
            MOVIBLE vous permet d'accéder à des équipements essentiels en payant chaque mois via Wave.
          </h1>
          <p className="text-base text-muted-foreground">
            Simulation gratuite — sans engagement.
          </p>
        </div>

        <div className="w-full max-w-md space-y-3">
          <Button
            onClick={handleStart}
            className="w-full h-14 text-base font-medium bg-black text-white hover:bg-neutral-900"
          >
            Commencer
          </Button>
          <Button
            onClick={handleSkip}
            variant="ghost"
            className="w-full h-12 text-base text-muted-foreground hover:text-foreground"
          >
            Passer
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="sticky top-0 bg-white border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <button
                onClick={() => setScreen('home')}
                className="text-2xl font-semibold text-black hover:opacity-70 transition-opacity"
              >
                MOVIBLE
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setScreen('how-it-works')}
                className="text-base text-muted-foreground hover:text-black transition-colors"
              >
                Comment ça marche
              </button>
              <button
                onClick={() => setScreen('catalog')}
                className="text-base text-muted-foreground hover:text-black transition-colors"
              >
                Catalogue
              </button>
              <Button
                onClick={() => setScreen('catalog')}
                className="h-10 px-6 text-sm font-medium bg-black text-white hover:bg-neutral-900"
              >
                Simuler
              </Button>
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden border-t border-border py-4 px-4 space-y-3">
            <button
              onClick={() => {
                setScreen('how-it-works')
                setMobileMenuOpen(false)
              }}
              className="block w-full text-left px-4 py-3 text-base text-muted-foreground hover:text-black hover:bg-secondary rounded-lg transition-colors"
            >
              Comment ça marche
            </button>
            <button
              onClick={() => {
                setScreen('catalog')
                setMobileMenuOpen(false)
              }}
              className="block w-full text-left px-4 py-3 text-base text-muted-foreground hover:text-black hover:bg-secondary rounded-lg transition-colors"
            >
              Catalogue
            </button>
            <Button
              onClick={() => {
                setScreen('catalog')
                setMobileMenuOpen(false)
              }}
              className="w-full h-12 text-base font-medium bg-black text-white hover:bg-neutral-900"
            >
              Simuler
            </Button>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Home Screen */}
        {screen === 'home' && (
          <div className="py-16 md:py-24">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-black mb-6 leading-tight tracking-tight">
                Les équipements essentiels,<br />
                <span className="text-muted-foreground">payables chaque mois</span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-2xl mx-auto">
                Frigos, TV, meubles — accédez à l'équipement dont vous avez besoin en payant simplement chaque mois via Wave.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                <Button
                  onClick={() => setScreen('catalog')}
                  className="h-14 px-8 text-base font-medium bg-black text-white hover:bg-neutral-900"
                >
                  Voir le catalogue
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => setScreen('how-it-works')}
                  variant="outline"
                  className="h-14 px-8 text-base font-medium border-border text-foreground hover:bg-secondary"
                >
                  Comment ça marche
                </Button>
              </div>

              {/* Payment Methods */}
              <div className="flex items-center justify-center gap-6 text-muted-foreground text-sm">
                <div className="flex items-center gap-2">
                  <Smartphone className="h-5 w-5" />
                  <span>Wave Mobile Money</span>
                </div>
                <span className="text-border">•</span>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  <span>Carte Wave</span>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 md:mt-24">
              <Card className="p-6 border-border hover:border-black transition-colors">
                <div className="mb-4">
                  <CheckCircle2 className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Sans engagement</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Simulez gratuitement. Aucun paiement n'est effectué sans votre accord et signature.
                </p>
              </Card>

              <Card className="p-6 border-border hover:border-black transition-colors">
                <div className="mb-4">
                  <Smartphone className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Paiement simple</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Payez chaque mois directement via Wave Mobile Money ou votre carte bancaire Wave.
                </p>
              </Card>

              <Card className="p-6 border-border hover:border-black transition-colors">
                <div className="mb-4">
                  <CreditCard className="h-8 w-8 text-black" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Équipements de qualité</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Des produits neufs et reconditionnés soigneusement sélectionnés pour votre confort.
                </p>
              </Card>
            </div>
          </div>
        )}

        {/* How It Works Screen */}
        {screen === 'how-it-works' && (
          <div className="py-16 md:py-24 max-w-4xl mx-auto">
            <div className="mb-12">
              <Button
                onClick={() => setScreen('home')}
                variant="ghost"
                className="mb-6"
              >
                <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
                Retour
              </Button>
              <h1 className="text-4xl font-semibold mb-4">Comment ça marche</h1>
              <p className="text-lg text-muted-foreground">
                En quelques étapes simples, accédez à l'équipement dont vous avez besoin.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  1
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Choisissez votre équipement</h3>
                  <p className="text-muted-foreground">
                    Parcourez notre catalogue et sélectionnez le produit qui correspond à vos besoins.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  2
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Simulez votre mensualité</h3>
                  <p className="text-muted-foreground">
                    Choisissez la durée (12 à 48 mois) et l'acompte. Calculez instantanément votre mensualité estimée.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  3
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Remplissez vos informations</h3>
                  <p className="text-muted-foreground">
                    Fournissez vos coordonnées et choisissez votre méthode de paiement Wave.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  4
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Validez et signez</h3>
                  <p className="text-muted-foreground">
                    Après validation de votre dossier, signez le contrat et recevez votre équipement.
                  </p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-black text-white flex items-center justify-center font-semibold">
                  5
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold mb-2">Payez chaque mois via Wave</h3>
                  <p className="text-muted-foreground">
                    Des paiements mensuels simples et sécurisés via Wave Mobile Money ou votre carte bancaire Wave.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-16 text-center">
              <Button
                onClick={() => setScreen('catalog')}
                size="lg"
                className="h-14 px-8 text-base font-medium bg-black text-white hover:bg-neutral-900"
              >
                Commencer
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Catalog Screen */}
        {screen === 'catalog' && (
          <div className="py-8 md:py-12">
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-semibold mb-4">Catalogue</h1>
              <p className="text-muted-foreground">
                Découvrez nos équipements disponibles
              </p>
            </div>

            {/* Filters */}
            <div className="mb-8 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un produit..."
                  value={filters.search}
                  onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                  className="pl-10"
                />
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Select
                  value={filters.category}
                  onValueChange={(value) => setFilters({ ...filters, category: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    <SelectItem value="Maison">Maison</SelectItem>
                    <SelectItem value="Bureau">Bureau</SelectItem>
                    <SelectItem value="Pro">Pro</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={filters.brand}
                  onValueChange={(value) => setFilters({ ...filters, brand: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Marque" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    <SelectItem value="Samsung">Samsung</SelectItem>
                    <SelectItem value="LG">LG</SelectItem>
                    <SelectItem value="Nasco">Nasco</SelectItem>
                    <SelectItem value="Hisense">Hisense</SelectItem>
                    <SelectItem value="Bosch">Bosch</SelectItem>
                    <SelectItem value="Whirlpool">Whirlpool</SelectItem>
                    <SelectItem value="HP">HP</SelectItem>
                    <SelectItem value="Lenovo">Lenovo</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={filters.color}
                  onValueChange={(value) => setFilters({ ...filters, color: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Couleur" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Toutes</SelectItem>
                    <SelectItem value="Blanc">Blanc</SelectItem>
                    <SelectItem value="Noir">Noir</SelectItem>
                    <SelectItem value="Gris">Gris</SelectItem>
                    <SelectItem value="Argent">Argent</SelectItem>
                    <SelectItem value="Anthracite">Anthracite</SelectItem>
                  </SelectContent>
                </Select>

                <Select
                  value={filters.condition}
                  onValueChange={(value) => setFilters({ ...filters, condition: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="État" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Tous</SelectItem>
                    <SelectItem value="Neuf">Neuf</SelectItem>
                    <SelectItem value="Reconditionné">Reconditionné</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products Grid */}
            {loading ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Chargement...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Aucun produit trouvé</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer border-border"
                    onClick={() => handleProductClick(product)}
                  >
                    <div className="aspect-square bg-secondary flex items-center justify-center">
                      <ShoppingBag className="h-16 w-16 text-muted-foreground/50" />
                    </div>
                    <CardContent className="p-4">
                      <div className="text-xs text-muted-foreground mb-1">{product.brand}</div>
                      <h3 className="font-semibold mb-2 line-clamp-2">{product.name}</h3>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs bg-secondary px-2 py-1 rounded">{product.condition}</span>
                        <span className="text-xs bg-secondary px-2 py-1 rounded">{product.color}</span>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        à partir de
                      </div>
                      <div className="text-lg font-semibold">
                        {formatPrice(Math.round(product.price / 24))} / mois
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Product Detail Screen */}
        {screen === 'product' && selectedProduct && (
          <div className="py-8 md:py-12">
            <Button
              onClick={() => setScreen('catalog')}
              variant="ghost"
              className="mb-6"
            >
              <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
              Retour au catalogue
            </Button>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="aspect-square bg-secondary rounded-lg flex items-center justify-center">
                <ShoppingBag className="h-32 w-32 text-muted-foreground/50" />
              </div>

              <div>
                <div className="text-sm text-muted-foreground mb-2">{selectedProduct.brand}</div>
                <h1 className="text-2xl md:text-3xl font-semibold mb-4">{selectedProduct.name}</h1>
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-sm bg-secondary px-3 py-1 rounded-full">{selectedProduct.category}</span>
                  <span className="text-sm bg-secondary px-3 py-1 rounded-full">{selectedProduct.condition}</span>
                  <span className="text-sm bg-secondary px-3 py-1 rounded-full">{selectedProduct.color}</span>
                </div>

                <div className="mb-6">
                  <div className="text-3xl font-bold">{formatPrice(selectedProduct.price)}</div>
                  <div className="text-sm text-muted-foreground mt-1">
                    Prix du bien
                  </div>
                </div>

                {selectedProduct.description && (
                  <div className="mb-6">
                    <h3 className="font-semibold mb-2">Description</h3>
                    <p className="text-muted-foreground">{selectedProduct.description}</p>
                  </div>
                )}

                <div className="mb-6">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Smartphone className="h-5 w-5" />
                    <span className="text-sm">Paiement mensuel via Wave</span>
                  </div>
                </div>

                <Button
                  onClick={() => handleStartSimulation(selectedProduct)}
                  size="lg"
                  className="w-full md:w-auto h-14 text-base font-medium bg-black text-white hover:bg-neutral-900"
                >
                  Simuler
                  <Calculator className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Simulation Screen */}
        {screen === 'simulation' && simulationResult && (
          <div className="py-8 md:py-12 max-w-4xl mx-auto">
            <Button
              onClick={() => setScreen('product')}
              variant="ghost"
              className="mb-6"
            >
              <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
              Retour au produit
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-semibold mb-2">Simulation</h1>
              <p className="text-muted-foreground">
                {simulationResult.product.name}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Calculator */}
              <Card className="p-6 border-border">
                <h2 className="text-xl font-semibold mb-6">Paramètres</h2>

                <div className="space-y-6">
                  <div>
                    <Label className="mb-2 block">Durée</Label>
                    <Select value={duration.toString()} onValueChange={(v) => handleDurationChange(parseInt(v))}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="12">12 mois</SelectItem>
                        <SelectItem value="24">24 mois</SelectItem>
                        <SelectItem value="36">36 mois</SelectItem>
                        <SelectItem value="48">48 mois</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="mb-2 block">Acompte</Label>
                    <Input
                      type="number"
                      value={downPayment}
                      onChange={(e) => handleDownPaymentChange(parseInt(e.target.value) || 0)}
                      placeholder="0 FCFA"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Maximum: {formatPrice(simulationResult.product.price * 0.5)}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Prix du bien</span>
                      <span className="font-medium">{formatPrice(simulationResult.product.price)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">- Acompte</span>
                      <span className="font-medium">- {formatPrice(downPayment)}</span>
                    </div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">- Valeur résiduelle</span>
                      <span className="font-medium">- {formatPrice(simulationResult.residualValue)}</span>
                    </div>
                    <div className="flex justify-between text-sm pt-2 border-t border-border">
                      <span className="text-muted-foreground">Capital financé</span>
                      <span className="font-medium">{formatPrice(simulationResult.financedCapital)}</span>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Results */}
              <Card className="p-6 border-border bg-secondary/50">
                <h2 className="text-xl font-semibold mb-6">Votre mensualité</h2>

                <div className="text-center mb-6">
                  <div className="text-4xl font-bold text-black mb-2">
                    {formatPrice(simulationResult.monthlyPayment)}
                  </div>
                  <div className="text-muted-foreground">par mois</div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Durée</span>
                    <span className="font-medium">{duration} mois</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Acompte</span>
                    <span className="font-medium">{formatPrice(downPayment)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Coût total</span>
                    <span className="font-medium">{formatPrice(simulationResult.totalAmount)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Taux annuel</span>
                    <span className="font-medium">{simulationResult.annualRate}%</span>
                  </div>
                </div>

                <div className="bg-white p-4 rounded-lg border border-border">
                  <p className="text-xs text-muted-foreground text-center">
                    {simulationResult.disclaimer}
                  </p>
                </div>
              </Card>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                onClick={() => {
                  setCustomerData({ ...customerData, simulationId: simulationResult.id })
                  setScreen('customer-form')
                  window.scrollTo(0, 0)
                }}
                size="lg"
                className="flex-1 h-14 text-base font-medium bg-black text-white hover:bg-neutral-900"
              >
                Continuer
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Customer Form Screen */}
        {screen === 'customer-form' && simulationResult && (
          <div className="py-8 md:py-12 max-w-3xl mx-auto">
            <Button
              onClick={() => setScreen('simulation')}
              variant="ghost"
              className="mb-6"
            >
              <ChevronRight className="mr-2 h-4 w-4 rotate-180" />
              Retour
            </Button>

            <div className="mb-8">
              <h1 className="text-3xl font-semibold mb-2">Vos informations</h1>
              <p className="text-muted-foreground">
                Dernière étape avant de soumettre votre demande
              </p>
            </div>

            {formErrors.submit && (
              <div className="mb-6 p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
                <p className="text-sm text-destructive">{formErrors.submit}</p>
              </div>
            )}

            <Card className="p-6 md:p-8 border-border">
              <div className="space-y-6">
                {/* Personal Info */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Informations personnelles</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">Prénom *</Label>
                      <Input
                        id="firstName"
                        value={customerData.firstName}
                        onChange={(e) => setCustomerData({ ...customerData, firstName: e.target.value })}
                        className={formErrors.firstName ? 'border-destructive' : ''}
                      />
                      {formErrors.firstName && (
                        <p className="text-xs text-destructive mt-1">{formErrors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="lastName">Nom *</Label>
                      <Input
                        id="lastName"
                        value={customerData.lastName}
                        onChange={(e) => setCustomerData({ ...customerData, lastName: e.target.value })}
                        className={formErrors.lastName ? 'border-destructive' : ''}
                      />
                      {formErrors.lastName && (
                        <p className="text-xs text-destructive mt-1">{formErrors.lastName}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={customerData.email}
                        onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Téléphone (Wave) *</Label>
                      <Input
                        id="phone"
                        value={customerData.phone}
                        onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                        className={formErrors.phone ? 'border-destructive' : ''}
                      />
                      {formErrors.phone && (
                        <p className="text-xs text-destructive mt-1">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Adresse</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Adresse *</Label>
                      <Input
                        id="address"
                        value={customerData.address}
                        onChange={(e) => setCustomerData({ ...customerData, address: e.target.value })}
                        className={formErrors.address ? 'border-destructive' : ''}
                      />
                      {formErrors.address && (
                        <p className="text-xs text-destructive mt-1">{formErrors.address}</p>
                      )}
                    </div>
                    <div>
                      <Label htmlFor="neighborhood">Quartier</Label>
                      <Input
                        id="neighborhood"
                        value={customerData.neighborhood}
                        onChange={(e) => setCustomerData({ ...customerData, neighborhood: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Identification */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Identification</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="idType">Type de pièce d'identité</Label>
                      <Select
                        value={customerData.idType}
                        onValueChange={(value) => setCustomerData({ ...customerData, idType: value })}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="CNI">CNI</SelectItem>
                          <SelectItem value="Passport">Passport</SelectItem>
                          <SelectItem value="Carte consulaire">Carte consulaire</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="idNumber">Numéro de pièce</Label>
                      <Input
                        id="idNumber"
                        value={customerData.idNumber}
                        onChange={(e) => setCustomerData({ ...customerData, idNumber: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Professional */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Informations professionnelles</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="occupation">Profession</Label>
                      <Input
                        id="occupation"
                        value={customerData.occupation}
                        onChange={(e) => setCustomerData({ ...customerData, occupation: e.target.value })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="monthlyIncome">Revenu mensuel (FCFA)</Label>
                      <Input
                        id="monthlyIncome"
                        type="number"
                        value={customerData.monthlyIncome}
                        onChange={(e) => setCustomerData({ ...customerData, monthlyIncome: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div>
                  <h2 className="text-lg font-semibold mb-4">Méthode de paiement Wave</h2>
                  <div className="space-y-3">
                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        customerData.waveMethod === 'wave_mobile_money'
                          ? 'border-black bg-secondary'
                          : 'border-border hover:border-black'
                      }`}
                      onClick={() => setCustomerData({ ...customerData, waveMethod: 'wave_mobile_money' })}
                    >
                      <div className="flex items-center gap-3">
                        <Smartphone className="h-5 w-5" />
                        <div>
                          <div className="font-medium">Wave Mobile Money</div>
                          <div className="text-sm text-muted-foreground">Paiement via votre compte Wave</div>
                        </div>
                      </div>
                    </div>

                    <div
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                        customerData.waveMethod === 'wave_card'
                          ? 'border-black bg-secondary'
                          : 'border-border hover:border-black'
                      }`}
                      onClick={() => setCustomerData({ ...customerData, waveMethod: 'wave_card' })}
                    >
                      <div className="flex items-center gap-3">
                        <CreditCard className="h-5 w-5" />
                        <div>
                          <div className="font-medium">Carte bancaire Wave</div>
                          <div className="text-sm text-muted-foreground">Carte virtuelle ou physique</div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {formErrors.waveMethod && (
                    <p className="text-xs text-destructive mt-2">{formErrors.waveMethod}</p>
                  )}
                </div>

                {/* Terms */}
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground">
                    En soumettant cette demande, vous acceptez nos{' '}
                    <a href="/terms" className="underline hover:text-black">conditions d'utilisation</a>
                    {' '}et notre{' '}
                    <a href="/privacy" className="underline hover:text-black">politique de confidentialité</a>.
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Avant signature : annulation libre. Après signature : résiliation possible sous conditions.
                    Restitution du bien obligatoire en cas d'arrêt.
                  </p>
                </div>

                <Button
                  onClick={handleSubmitRequest}
                  disabled={submitting}
                  size="lg"
                  className="w-full h-14 text-base font-medium bg-black text-white hover:bg-neutral-900"
                >
                  {submitting ? 'Envoi en cours...' : 'Soumettre ma demande'}
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </Card>
          </div>
        )}

        {/* Confirmation Screen */}
        {screen === 'confirmation' && (
          <div className="py-16 md:py-24 max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="h-10 w-10 text-green-600" />
              </div>
              <h1 className="text-3xl md:text-4xl font-semibold mb-4">
                Demande enregistrée
              </h1>
              <p className="text-lg text-muted-foreground">
                Votre demande a été soumise avec succès.
              </p>
            </div>

            <Card className="p-6 md:p-8 border-border mb-8 text-left">
              <h2 className="text-lg font-semibold mb-4">Prochaines étapes</h2>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">1</span>
                  <span>Nous allons examiner votre demande sous 24-48h.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">2</span>
                  <span>Vous recevrez une confirmation par WhatsApp ou SMS.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">3</span>
                  <span>Après validation, vous pourrez signer le contrat électroniquement.</span>
                </li>
                <li className="flex gap-3">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">4</span>
                  <span>Votre équipement sera livré à votre adresse.</span>
                </li>
              </ol>
            </Card>

            <div className="space-y-4">
              <Button
                onClick={() => setScreen('home')}
                size="lg"
                className="h-14 px-8 text-base font-medium bg-black text-white hover:bg-neutral-900"
              >
                Retour à l'accueil
              </Button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2025 MOVIBLE. Tous droits réservés.
            </p>
            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <a href="/privacy" className="hover:text-black transition-colors">Confidentialité</a>
              <a href="/terms" className="hover:text-black transition-colors">Conditions</a>
              <a href="/about" className="hover:text-black transition-colors">À propos</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
