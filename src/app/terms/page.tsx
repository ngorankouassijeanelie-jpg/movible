import { Metadata } from 'next'
import { Card } from '@/components/ui/card'
import { FileText, AlertCircle, CheckCircle, XCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: "Conditions d'utilisation - MOVIBLE",
  description: "Conditions d'utilisation de MOVIBLE",
}

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-4">
            Conditions d'utilisation
          </h1>
          <p className="text-muted-foreground">
            Dernière mise à jour : Janvier 2025
          </p>
        </div>

        <div className="space-y-8">
          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Introduction
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Bienvenue sur MOVIBLE. En utilisant notre application et nos services, vous acceptez
              les présentes conditions d'utilisation. Veuillez les lire attentivement avant de
              continuer.
            </p>
            <p className="text-muted-foreground mt-4">
              MOVIBLE est une entreprise de leasing d'équipements qui permet aux clients d'accéder
              à des biens essentiels (frigos, TV, meubles, équipements professionnels) via des
              contrats de location avec option d'achat (LOA).
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Services MOVIBLE</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                MOVIBLE propose les services suivants :
              </p>
              <ul className="list-disc list-inside space-y-1">
                <li>Location d'équipements avec option d'achat (LOA)</li>
                <li>Simulation de mensualités en ligne</li>
                <li>Paiement mensuel via Wave (Mobile Money ou carte bancaire)</li>
                <li>Livraison des équipements à domicile</li>
                <li>Service après-vente et maintenance</li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CheckCircle className="h-5 w-5" />
              Avant la signature du contrat
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Avant la signature de tout contrat :
              </p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Annulation libre :</strong> Vous pouvez annuler votre demande à tout moment sans frais.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Simulation gratuite :</strong> Les simulations sont indicatives et sans engagement.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Aucun paiement :</strong> Aucun prélèvement n'est effectué sans votre accord explicite et signature.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Vérification des informations :</strong> Vous devez fournir des informations exactes et complètes.</span>
                </li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <AlertCircle className="h-5 w-5" />
              Après la signature du contrat
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Après la signature du contrat de location :
              </p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Engagement de paiement :</strong> Vous vous engagez à payer les mensualités aux dates convenues.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Utilisation du bien :</strong> Le bien doit être utilisé conformément à sa destination normale et maintenu en bon état.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Assurance :</strong> Vous pouvez souscrire une assurance pour couvrir les dommages accidentels (recommandé).</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Interdiction de cession :</strong> Le bien ne peut être vendu, cédé ou donné à un tiers sans l'accord écrit de MOVIBLE.</span>
                </li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <XCircle className="h-5 w-5" />
              Résiliation et reprise du bien
            </h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                En cas de résiliation du contrat :
              </p>
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Résiliation possible :</strong> Vous pouvez résilier le contrat sous certaines conditions, avec des frais éventuels.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Restitution obligatoire :</strong> Le bien doit être restitué dans un état satisfaisant.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Impayés :</strong> En cas d'impayé, MOVIBLE se réserve le droit de reprendre le bien.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span><strong>Frais de reprise :</strong> Des frais de reprise et de remise en état peuvent être appliqués.</span>
                </li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Paiements</h2>
            <div className="space-y-4 text-muted-foreground">
              <ul className="space-y-2">
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span>Les paiements sont mensuels et effectués via Wave (Mobile Money ou carte bancaire).</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span>Les mensualités sont prélevées automatiquement aux dates convenues.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span>En cas de retard de paiement, des pénalités peuvent s'appliquer.</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-black">•</span>
                  <span>Des rappels sont envoyés via WhatsApp et SMS avant chaque échéance.</span>
                </li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Responsabilités</h2>
            <div className="space-y-4 text-muted-foreground">
              <h3 className="font-medium text-foreground">Responsabilités de MOVIBLE :</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Fournir un équipement en bon état de fonctionnement</li>
                <li>Assurer la livraison du bien à l'adresse indiquée</li>
                <li>Effectuer les réparations sous garantie (casse ou panne non imputable au client)</li>
                <li>Respecter les conditions contractuelles</li>
              </ul>

              <h3 className="font-medium text-foreground mt-4">Responsabilités du client :</h3>
              <ul className="list-disc list-inside space-y-1">
                <li>Payer les mensualités aux dates convenues</li>
                <li>Entretenir le bien et l'utiliser normalement</li>
                <li>Informer MOVIBLE en cas de problème ou de panne</li>
                <li>Permettre l'accès au bien pour maintenance ou inspection</li>
                <li>Ne pas modifier le bien sans l'accord de MOVIBLE</li>
              </ul>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Option d'achat</h2>
            <p className="text-muted-foreground mb-4">
              À la fin du contrat de location, vous avez l'option d'acheter le bien :
            </p>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>La valeur résiduelle est définie dans le contrat (5% à 20% du prix initial selon la durée).</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Si vous ne souhaitez pas acheter, le bien est restitué à MOVIBLE.</span>
              </li>
              <li className="flex gap-2">
                <span className="text-black">•</span>
                <span>Les modalités d'achat sont spécifiées dans votre contrat.</span>
              </li>
            </ul>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Protection des données</h2>
            <p className="text-muted-foreground">
              Vos données personnelles sont traitées conformément à notre{' '}
              <a href="/privacy" className="text-black underline">
                politique de confidentialité
              </a>
              . En utilisant nos services, vous consentez au traitement de vos données
              aux fins décrites dans cette politique.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Litiges et loi applicable</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Tout litige relatif à l'utilisation des services MOVIBLE sera soumis à la
                juridiction compétente en Côte d'Ivoire. Les présentes conditions sont
                régies par la loi ivoirienne.
              </p>
              <p>
                En cas de litige, MOVIBLE privilégie une résolution amiable par le dialogue.
                Contactez-nous à{' '}
                <a href="mailto:contact@movible.ci" className="text-black underline">
                  contact@movible.ci
                </a>
                {' '}avant toute action en justice.
              </p>
            </div>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Modification des conditions</h2>
            <p className="text-muted-foreground">
              MOVIBLE se réserve le droit de modifier les présentes conditions d'utilisation
              à tout moment. Les modifications seront notifiées aux utilisateurs par email ou
              via l'application. Continuer à utiliser les services après les modifications
              vaut acceptation des nouvelles conditions.
            </p>
          </Card>

          <Card className="p-6 md:p-8 border-border">
            <h2 className="text-xl font-semibold mb-4">Contact</h2>
            <p className="text-muted-foreground mb-2">
              Pour toute question concernant ces conditions d'utilisation :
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
