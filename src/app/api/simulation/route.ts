import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Calculate monthly payment based on LOA (Location avec Option d'Achat) formula
function calculateLeasePayment(
  price: number,
  downPayment: number,
  duration: number,
  annualRate: number
) {
  // Residual value based on duration (as per MOVIBLE business rules)
  let residualPercentage = 0.20 // Default: 12 months = 20%
  if (duration === 24) residualPercentage = 0.15
  else if (duration === 36) residualPercentage = 0.10
  else if (duration === 48) residualPercentage = 0.05

  const residualValue = Math.round(price * residualPercentage)
  const financedCapital = price - downPayment - residualValue

  // Monthly interest rate
  const monthlyRate = annualRate / 12 / 100

  // Monthly payment calculation
  let monthlyPayment = 0
  if (monthlyRate > 0) {
    monthlyPayment =
      (financedCapital * monthlyRate) /
      (1 - Math.pow(1 + monthlyRate, -duration))
  } else {
    monthlyPayment = financedCapital / duration
  }

  return {
    residualValue,
    financedCapital,
    monthlyPayment: Math.round(monthlyPayment),
    totalAmount: Math.round(monthlyPayment * duration) + downPayment,
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, duration, downPayment } = body

    if (!productId || !duration || downPayment === undefined) {
      return NextResponse.json(
        { error: 'Paramètres manquants' },
        { status: 400 }
      )
    }

    // Validate duration
    const validDurations = [12, 24, 36, 48]
    if (!validDurations.includes(duration)) {
      return NextResponse.json(
        { error: 'Durée invalide. Valeurs possibles: 12, 24, 36, 48 mois' },
        { status: 400 }
      )
    }

    // Get product
    const product = await db.product.findUnique({
      where: { id: productId },
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Produit non trouvé' },
        { status: 404 }
      )
    }

    // Validate down payment
    if (downPayment < 0 || downPayment > product.price * 0.5) {
      return NextResponse.json(
        { error: 'L\'acompte ne peut pas dépasser 50% du prix' },
        { status: 400 }
      )
    }

    // Default annual interest rate (can be configured per product or globally)
    const annualRate = 12.0 // 12% annual rate

    // Calculate lease
    const calculation = calculateLeasePayment(
      product.price,
      downPayment,
      duration,
      annualRate
    )

    // Save simulation to database
    const simulation = await db.simulation.create({
      data: {
        productId,
        duration,
        downPayment,
        annualRate,
        residualValue: calculation.residualValue,
        monthlyPayment: calculation.monthlyPayment,
        financedCapital: calculation.financedCapital,
        status: 'draft',
      },
    })

    return NextResponse.json({
      id: simulation.id,
      product: {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        imageUrl: product.imageUrl,
      },
      duration,
      downPayment,
      residualValue: calculation.residualValue,
      financedCapital: calculation.financedCapital,
      monthlyPayment: calculation.monthlyPayment,
      totalAmount: calculation.totalAmount,
      annualRate,
      disclaimer: 'Simulation estimative, sous réserve de validation.',
    })
  } catch (error) {
    console.error('Error creating simulation:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la simulation' },
      { status: 500 }
    )
  }
}
