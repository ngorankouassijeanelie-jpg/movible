import { Metadata } from 'next'
import { Card } from '@/components/ui/card'
import { Building2, Target, Users, Award, MapPin, Phone, Mail } from 'lucide-react'

export const metadata: Metadata = {
  title: 'À propos de MOVIBLE',
  description: 'Découvrez MOVIBLE - Location d\'équipements avec paiement mensuel via Wave',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            À propos de MOVIBLE
          </h1>
          <p className="text-lg text-muted-foreground">
            L'accès aux équipements essentiels, simplifié
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Building2 className="h-5 w-5" />
              Notre mission
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              MOVIBLE a pour mission de rendre les équipements essentiels accessibles à tous
              en Côte d'Ivoire. Nous croyons que tout le monde devrait pouvoir accéder à
              un réfrigérateur, une télévision ou du mobilier de qualité, sans avoir à payer
              la totalité du prix au comptant.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Grâce à notre modèle de location avec option d'achat (LOA), nous permettons aux
              ménages et aux professionnels d'étaler leurs paiements dans le temps, tout en
              profitant d'équipements de qualité.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Target className="h-5 w-5" />
              Notre vision
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Devenir la référence du leasing d'équipements en Afrique de l'Ouest en proposant
              des solutions simples, transparentes et accessibles. Nous voulons démocratiser
              l'accès aux biens de consommation durablement et responsablement.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Users className="h-5 w-5" />
              Nos valeurs
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h3 className="font-medium mb-2">Transparence</h3>
                <p className="text-muted-foreground text-sm">
                  Pas de frais cachés, pas de jargon financier. Tout est clair dès le début.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Accessibilité</h3>
                <p className="text-muted-foreground text-sm">
                  Des mensualités adaptées aux budgets de chacun, avec ou sans acompte.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Qualité</h3>
                <p className="text-muted-foreground text-sm">
                  Des produits neufs et reconditionnés soigneusement sélectionnés et testés.
                </p>
              </div>
              <div>
                <h3 className="font-medium mb-2">Simplicité</h3>
                <p className="text-muted-foreground text-sm">
                  Un parcours fluide, comme Uber, pour louer votre équipement en quelques clics.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Award className="h-5 w-5" />
              Pourquoi MOVIBLE ?
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-medium text-foreground mb-1">Pas une banque</h3>
                <p className="text-sm">
                  Nous sommes une entreprise de leasing, pas une banque. Nous ne prêtons pas de cash,
                  nous louons des équipements que nous possédons.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Paiement simple via Wave</h3>
                <p className="text-sm">
                  Nous utilisons Wave, le moyen de paiement mobile le plus adopté en Côte d'Ivoire,
                  pour des paiements mensuels simples et sécurisés.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Sans engagement au début</h3>
                <p className="text-sm">
                  Simulez gratuitement. Aucun paiement n'est déclenché sans votre accord explicite
                  et signature du contrat.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Équipements détenus par MOVIBLE</h3>
                <p className="text-sm">
                  Tous les équipements sont la propriété de MOVIBLE. Vous les louez avec une option
                  d'achat à la fin du contrat.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-1">Adapté au marché africain</h3>
                <p className="text-sm">
                  Conçu spécifiquement pour les usages et réalités de l'Afrique de l'Ouest,
                  avec une attention particulière pour Abidjan.
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Nos services</h2>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center p-4">
                <div className="text-2xl mb-2">🏠</div>
                <h3 className="font-medium mb-1">Maison</h3>
                <p className="text-sm text-muted-foreground">
                  Frigos, TV, meubles... tout pour votre confort
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl mb-2">💼</div>
                <h3 className="font-medium mb-1">Bureau</h3>
                <p className="text-sm text-muted-foreground">
                  Ordinateurs, imprimantes, chaises... pour votre activité
                </p>
              </div>
              <div className="text-center p-4">
                <div className="text-2xl mb-2">⚡</div>
                <h3 className="font-medium mb-1">Pro</h3>
                <p className="text-sm text-muted-foreground">
                  Équipements professionnels pour les commerces et restaurants
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Où sommes-nous ?
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                MOVIBLE est basé à Abidjan, Côte d'Ivoire, et dessert l'ensemble de la région
                d'Abidjan.
              </p>
              <div>
                <h3 className="font-medium text-foreground mb-2">Zone de couverture</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Abidjan (toutes les communes)</li>
                  <li>Bassam, Bingerville</li>
                  <li>Extension prévue dans d'autres villes ivoiriennes</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Comment ça marche ?</h2>
            <ol className="space-y-3 text-muted-foreground">
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">1</span>
                <span>Parcourez notre catalogue et choisissez votre équipement</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">2</span>
                <span>Simulez votre mensualité en choisissant la durée et l'acompte</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">3</span>
                <span>Remplissez vos informations et choisissez votre méthode de paiement Wave</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">4</span>
                <span>Validez votre demande et signez le contrat électroniquement</span>
              </li>
              <li className="flex gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-medium">5</span>
                <span>Recevez votre équipement et payez chaque mois via Wave</span>
              </li>
            </ol>
          </Card>

          <Card className="p-6 md:p-8 border-border bg-secondary/50">
            <h2 className="text-xl font-semibold mb-4">Contactez-nous</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-muted-foreground" />
                <a href="mailto:contact@movible.ci" className="text-black underline">
                  contact@movible.ci
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground">+225 XX XX XX XX XX</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground">Abidjan, Côte d'Ivoire</span>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-muted-foreground mb-3">
                Suivez-nous sur les réseaux sociaux :
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-sm text-black underline">Facebook</a>
                <a href="#" className="text-sm text-black underline">Instagram</a>
                <a href="#" className="text-sm text-black underline">LinkedIn</a>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Rejoignez l'équipe</h2>
            <p className="text-muted-foreground">
              MOVIBLE recrute ! Si vous êtes passionné par l'innovation financière et souhaitez
              contribuer à rendre les équipements accessibles à tous, envoyez votre CV à{' '}
              <a href="mailto:jobs@movible.ci" className="text-black underline">
                jobs@movible.ci
              </a>
              .
            </p>
          </Card>
        </div>
      </div>
    </div>
  )
}
