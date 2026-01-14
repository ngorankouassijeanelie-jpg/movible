const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

async function main() {
  // Clear existing products
  await prisma.product.deleteMany()

  // Create products
  const products = [
    // Maison - Frigos
    {
      name: 'Réfrigérateur Nasco – 300 L – Argent',
      brand: 'Nasco',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Argent',
      price: 350000, // CFA
      imageUrl: '/products/fridge-nasco-300l.jpg',
      description: 'Réfrigérateur combiné 300L avec congélateur bas, classe énergétique A+, design moderne.',
      stock: 5,
      active: true,
    },
    {
      name: 'Réfrigérateur Samsung – 450 L – Inox',
      brand: 'Samsung',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Argent',
      price: 550000,
      imageUrl: '/products/fridge-samsung-450l.jpg',
      description: 'Réfrigérateur 4 portes 450L avec distributeur d\'eau, technologie No Frost.',
      stock: 3,
      active: true,
    },
    {
      name: 'Réfrigérateur LG – 250 L – Blanc',
      brand: 'LG',
      category: 'Maison',
      condition: 'Reconditionné',
      color: 'Blanc',
      price: 220000,
      imageUrl: '/products/fridge-lg-250l.jpg',
      description: 'Réfrigérateur combiné 250L, testé et garanti, état impeccable.',
      stock: 4,
      active: true,
    },

    // Maison - TV
    {
      name: 'TV Smart Hisense – 43 pouces – Noir',
      brand: 'Hisense',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Noir',
      price: 280000,
      imageUrl: '/products/tv-hisense-43.jpg',
      description: 'TV Smart 4K 43", Netflix et YouTube intégrés, HDR10.',
      stock: 8,
      active: true,
    },
    {
      name: 'TV Samsung – 55 pouces – Noir',
      brand: 'Samsung',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Noir',
      price: 450000,
      imageUrl: '/products/tv-samsung-55.jpg',
      description: 'TV QLED 4K 55", Crystal Processor 4K, Smart TV.',
      stock: 5,
      active: true,
    },
    {
      name: 'TV LG – 40 pouces – Gris',
      brand: 'LG',
      category: 'Maison',
      condition: 'Reconditionné',
      color: 'Gris',
      price: 180000,
      imageUrl: '/products/tv-lg-40.jpg',
      description: 'TV Full HD 40", Smart TV, testée et garantie.',
      stock: 6,
      active: true,
    },

    // Maison - Meubles
    {
      name: 'Canapé 3 places – Tissu gris',
      brand: 'Générique',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Gris',
      price: 180000,
      imageUrl: '/products/sofa-3-seater.jpg',
      description: 'Canapé 3 places en tissu, assise confortable, design contemporain.',
      stock: 4,
      active: true,
    },
    {
      name: 'Table à manger – 6 places – Bois',
      brand: 'Générique',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Anthracite',
      price: 150000,
      imageUrl: '/products/dining-table-6.jpg',
      description: 'Table à manger 6 places en bois massif, plateau robuste.',
      stock: 3,
      active: true,
    },
    {
      name: 'Lit double 140×190 – Tête de lit incluse',
      brand: 'Générique',
      category: 'Maison',
      condition: 'Neuf',
      color: 'Blanc',
      price: 120000,
      imageUrl: '/products/bed-double-140.jpg',
      description: 'Lit double 140x190cm avec sommier et tête de lit intégrée.',
      stock: 5,
      active: true,
    },

    // Bureau
    {
      name: 'Imprimante HP – Multifonction – Noir',
      brand: 'HP',
      category: 'Bureau',
      condition: 'Neuf',
      color: 'Noir',
      price: 85000,
      imageUrl: '/products/printer-hp-allinone.jpg',
      description: 'Imprimante multifonction jet d\'encre, impression, scan et copie.',
      stock: 10,
      active: true,
    },
    {
      name: 'Ordinateur portable Lenovo – 15.6 pouces – Gris',
      brand: 'Lenovo',
      category: 'Bureau',
      condition: 'Neuf',
      color: 'Gris',
      price: 350000,
      imageUrl: '/products/laptop-lenovo-15.jpg',
      description: 'PC portable 15.6", Intel i5, 8Go RAM, 256Go SSD, Windows 11.',
      stock: 5,
      active: true,
    },
    {
      name: 'Chaise de bureau – Ergonomique – Noir',
      brand: 'Générique',
      category: 'Bureau',
      condition: 'Neuf',
      color: 'Noir',
      price: 45000,
      imageUrl: '/products/office-chair-ergo.jpg',
      description: 'Chaise de bureau ergonomique avec support lombaire réglable.',
      stock: 15,
      active: true,
    },

    // Pro - Équipements professionnels
    {
      name: 'Machine à café professionnelle – 10 tasses',
      brand: 'Bosch',
      category: 'Pro',
      condition: 'Neuf',
      color: 'Noir',
      price: 200000,
      imageUrl: '/products/coffee-machine-pro.jpg',
      description: 'Machine à café professionnelle 10 tasses, idéale pour les bureaux.',
      stock: 4,
      active: true,
    },
    {
      name: 'Climatiseur mobile – 12000 BTU',
      brand: 'Whirlpool',
      category: 'Pro',
      condition: 'Neuf',
      color: 'Blanc',
      price: 300000,
      imageUrl: '/products/ac-portable-12k.jpg',
      description: 'Climatiseur mobile 12000 BTU, silencieux et efficace.',
      stock: 3,
      active: true,
    },
    {
      name: 'Four micro-ondes professionnel – 30L',
      brand: 'Samsung',
      category: 'Pro',
      condition: 'Reconditionné',
      color: 'Argent',
      price: 90000,
      imageUrl: '/products/microwave-pro-30l.jpg',
      description: 'Four micro-ondes 30L, testé et garanti, parfait pour les restaurants.',
      stock: 5,
      active: true,
    },
  ]

  for (const product of products) {
    await prisma.product.create({ data: product })
  }

  console.log(`✅ Created ${products.length} products`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
