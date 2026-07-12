
"use client"

import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "@/components/compat/AppImage"

const CategoryIcon = () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary-foreground">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
    </svg>
);


const categories = [
  { name: "Categorías", icon: <CategoryIcon /> },
  { name: "Catálogo", icon: <CategoryIcon /> },
  { name: "Pendiente", icon: <CategoryIcon /> },
]

export function PartnerSection() {
  const [activeCategory, setActiveCategory] = useState("Catálogo");

  return (
    <section className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-6">
          <h2 className="text-3xl md:text-4xl">Socio para negocios a largo plazo</h2>
          <p className="text-muted-foreground font-ranade">Somos un equipo de apasionados desarrolladores web, diseñadores y especialistas en marketing digital dedicados a ayudar a las empresas a crecer y tener éxito en línea.</p>
          <div className="space-y-3">
            {categories.map((category) => (
              <Button
                key={category.name}
                variant={activeCategory === category.name ? "default" : "secondary"}
                className={`w-full justify-between ${activeCategory === category.name ? 'bg-primary text-primary-foreground' : ''}`}
                onClick={() => setActiveCategory(category.name)}
              >
                <span>{category.name}</span>
                <div className={`rounded-full p-2 ${activeCategory === category.name ? 'bg-white/20' : 'bg-primary/10'}`}>
                    {category.icon}
                </div>
              </Button>
            ))}
          </div>
        </div>
        <div className="relative">
          <Image src="https://images.unsplash.com/photo-1730382624761-af8112d26209?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxidXNpbmVzcyUyMGNoYXJ0fGVufDB8fHx8MTc1MzE0MDM3N3ww&ixlib=rb-4.1.0&q=80&w=1080" alt="Business charts" width={600} height={400} className="rounded-lg mx-auto" data-ai-hint="business chart" />
          <Card className="absolute -top-8 right-8 shadow-xl bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4">
              <p className="text-2xl">78.0</p>
              <p className="text-sm text-muted-foreground font-ranade">Tu negocio está creciendo</p>
            </CardContent>
          </Card>
           <Card className="absolute -bottom-8 left-8 shadow-xl bg-card/80 backdrop-blur-sm">
            <CardContent className="p-4">
                <p>Consultoría</p>
                <p className="text-xs text-muted-foreground mt-1 font-ranade">Obtén consejos de nuestros expertos</p>
                <Button variant="link" className="mt-2 text-primary">Ver más</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
