import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, AlertTriangle } from "lucide-react";

export default function HygienePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>

            <h1 className="text-3xl font-bold mb-6">Hygiène & Sécurité</h1>
            <p className="text-muted-foreground mb-8">
              Page d'informations sur l'hygiène alimentaire et la sécurité en cuisine.
            </p>

            <Card className="text-left">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Conseils importants
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Lavez-vous toujours les mains avant de cuisiner</li>
                  <li>• Respectez la chaîne du froid</li>
                  <li>• Évitez la contamination croisée</li>
                  <li>• Vérifiez les dates de péremption</li>
                  <li>• Cuisez bien les viandes et poissons</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
