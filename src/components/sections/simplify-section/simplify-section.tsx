import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Image from "@/components/compat/AppImage"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function SimplifySection() {
  return (
    <section className="bg-black container mx-auto max-w-[1728px] px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <Image src="https://images.unsplash.com/photo-1575388902449-6bca946ad549?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxkYXNoYm9hcmQlMjBpbnRlcmZhY2V8ZW58MHx8fHwxNzUzMTM5OTA3fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Dashboard UI" width={600} height={600} className="rounded-lg mx-auto" data-ai-hint="dashboard interface" />
          <Card className="absolute -bottom-8 -left-8 shadow-xl w-60 bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <p className="text-sm">Clientes</p>
              <div className="flex items-center mt-2">
                 <div className="flex -space-x-2 mr-2">
                  <Avatar className="h-6 w-6 border-2 border-background">
                    <AvatarImage src="https://images.unsplash.com/photo-1750535135704-f9a5dba67e46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzUzMTM1NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080" data-ai-hint="person avatar"/>
                    <AvatarFallback>U1</AvatarFallback>
                  </Avatar>
                  <Avatar className="h-6 w-6 border-2 border-background">
                    <AvatarImage src="https://images.unsplash.com/photo-1623582854588-d60de57fa33f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwZXJzb24lMjBhdmF0YXJ8ZW58MHx8fHwxNzUzMTM1NzA0fDA&ixlib=rb-4.1.0&q=80&w=1080" data-ai-hint="person avatar"/>
                    <AvatarFallback>U2</AvatarFallback>
                  </Avatar>
                </div>
                <p className="text-xs text-muted-foreground font-ranade">Únete a nuestra comunidad</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl text-white">Simplificando las complejidades del negocio</h2>
          <p className="text-gray-300 font-ranade">Somos un equipo de apasionados desarrolladores web, diseñadores y especialistas en marketing digital que se dedican a ayudar a las empresas a crecer y tener éxito en línea.</p>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-foreground">Solución de negocio</span>
                <span className="text-sm text-muted-foreground">90%</span>
              </div>
              <Progress value={90} className="h-2 [&>div]:bg-primary" />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm text-foreground">Estrategia de marketing</span>
                <span className="text-sm text-muted-foreground">75%</span>
              </div>
              <Progress value={75} className="h-2 [&>div]:bg-primary" />
            </div>
          </div>
          <Card className="bg-gradient-purple text-white">
            <CardContent className="p-6">
                <p className="text-3xl">1.89 S</p>
                <p className="text-sm opacity-80 font-ranade">Marketplace</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
