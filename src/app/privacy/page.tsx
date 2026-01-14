import { Metadata } from 'next'
import { Card } from '@/components/ui/card'
import { Shield, Eye, Mail, Lock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Politique de confidentialité - MOVIBLE',
  description: 'Politique de confidentialité de MOVIBLE',
}

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Politique de confidentialité
          </h1>
          <p className="text-muted-foreground">
            Dernière mise à jour : Janvier 2025
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Notre engagement
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              MOVIBLE s'engage à protéger votre vie privée et à traiter vos données personnelles
              de manière transparente et sécurisée. Cette politique explique quelles données nous
              collectons, pourquoi nous les collectons et comment nous les utilisons.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Données collectées
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-medium text-foreground mb-2">Informations personnelles</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Nom et prénom</li>
                  <li>Numéro de téléphone (Wave)</li>
                  <li>Email (optionnel)</li>
                  <li>Adresse et quartier</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-2">Informations d'identification</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Type de pièce d'identité (optionnel)</li>
                  <li>Numéro de pièce d'identité (optionnel)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-2">Informations professionnelles</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Profession (optionnel)</li>
                  <li>Revenu mensuel (optionnel)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-foreground mb-2">Données de transaction</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Historique des paiements Wave</li>
                  <li>Détails des contrats de location</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              Utilisation des données
            </h2>
            <p className="text-muted-foreground mb-4">
              Nous utilisons vos données pour :
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Traiter vos demandes de location</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Évaluer votre éligibilité aux services de leasing</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Gérer vos contrats et paiements</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Communiquer avec vous (WhatsApp, SMS, email)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Assurer la sécurité des transactions</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Respecter nos obligations légales</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Lock className="h-5 w-5" />
              Protection des données
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Nous mettons en œuvre des mesures de sécurité appropriées pour protéger vos données
                personnelles contre l'accès non autorisé, la modification, la divulgation ou la destruction.
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Chiffrement des données sensibles</li>
                <li>Accès restreint aux données personnelles</li>
                <li>Protocoles de sécurité pour les paiements</li>
                <li>Conformité aux normes de protection des données</li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Vos droits
            </h2>
            <p className="text-muted-foreground mb-4">
              Conformément à la réglementation ivoirienne sur la protection des données,
              vous disposez des droits suivants :
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Droit d'accès à vos données personnelles</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Droit de rectification des données inexactes</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Droit à l'effetacement de vos données</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Droit d'opposition au traitement</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Droit à la portabilité des données</span>
              </li>
            </ul>
            <p className="text-muted-foreground mt-4">
              Pour exercer ces droits, contactez-nous à :{' '}
              <a href="mailto:contact@movible.ci" className="text-black underline">
                contact@movible.ci
              </a>
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Partage des données</h2>
            <p className="text-muted-foreground mb-4">
              Nous ne vendons pas vos données personnelles. Nous pouvons les partager uniquement avec :
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Wave (pour le traitement des paiements)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Nos partenaires de livraison (pour la livraison des équipements)</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Les autorités compétentes (si requis par la loi)</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Conservation des données</h2>
            <p className="text-muted-foreground">
              Nous conservons vos données personnelles uniquement pendant la durée nécessaire
              pour atteindre les fins pour lesquelles elles ont été collectées, conformément à
              nos obligations légales et contractuelles.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <p className="text-muted-foreground mb-2">
              Pour toute question concernant cette politique de confidentialité ou le traitement
              de vos données personnelles :
            </p>
            <div className="space-y-1 text-foreground">
              <p>Email : <a href="mailto:contact@movible.ci" className="underline">contact@movible.ci</a></p>
              <p>Adresse : Abidjan, Côte d'Ivoire</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
