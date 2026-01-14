import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      simulationId,
      firstName,
      lastName,
      email,
      phone,
      address,
      city = 'Abidjan',
      neighborhood,
      idType,
      idNumber,
      occupation,
      monthlyIncome,
      waveMethod,
    } = body

    // Validate required fields
    if (!simulationId || !firstName || !lastName || !phone || !address || !waveMethod) {
      return NextResponse.json(
        { error: 'Champs obligatoires manquants' },
        { status: 400 }
      )
    }

    // Validate Wave method
    const validWaveMethods = ['wave_mobile_money', 'wave_card']
    if (!validWaveMethods.includes(waveMethod)) {
      return NextResponse.json(
        { error: 'Méthode de paiement Wave invalide' },
        { status: 400 }
      )
    }

    // Get simulation
    const simulation = await db.simulation.findUnique({
      where: { id: simulationId },
      include: { product: true },
    })

    if (!simulation) {
      return NextResponse.json(
        { error: 'Simulation non trouvée' },
        { status: 404 }
      )
    }

    // Check if a request already exists for this simulation
    const existingRequest = await db.customerRequest.findUnique({
      where: { simulationId },
    })

    if (existingRequest) {
      return NextResponse.json(
        { error: 'Une demande existe déjà pour cette simulation' },
        { status: 400 }
      )
    }

    // Create customer request
    const customerRequest = await db.customerRequest.create({
      data: {
        simulationId,
        firstName,
        lastName,
        email,
        phone,
        address,
        city,
        neighborhood,
        idType,
        idNumber,
        occupation,
        monthlyIncome,
        waveMethod,
        status: 'pending',
      },
      include: {
        simulation: {
          include: {
            product: true,
          },
        },
      },
    })

    return NextResponse.json({
      id: customerRequest.id,
      status: customerRequest.status,
      message: 'Votre demande a été enregistrée avec succès.',
      summary: {
        product: customerRequest.simulation.product.name,
        monthlyPayment: customerRequest.simulation.monthlyPayment,
        duration: customerRequest.simulation.duration,
        totalAmount:
          customerRequest.simulation.monthlyPayment *
            customerRequest.simulation.duration +
          customerRequest.simulation.downPayment,
        downPayment: customerRequest.simulation.downPayment,
      },
    })
  } catch (error) {
    console.error('Error creating customer request:', error)
    return NextResponse.json(
      { error: 'Erreur lors de la création de la demande' },
      { status: 500 }
    )
  }
}
