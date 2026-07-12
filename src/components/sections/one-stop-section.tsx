"use client"

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Image from '@/components/compat/AppImage';

const tabs = ["FINTECH", "STAKING", "GADGET", "TRADING"];

export function OneStopSection() {
    const [activeTab, setActiveTab] = useState("FINTECH");

    return (
        <section className="container mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl md:text-4xl">Your One-Stop Solution</h2>
                    <div className="flex flex-wrap gap-2">
                        {tabs.map(tab => (
                            <Button
                                key={tab}
                                variant={activeTab === tab ? "default" : "outline"}
                                onClick={() => setActiveTab(tab)}
                                className={activeTab === tab ? 'bg-primary text-primary-foreground' : 'bg-transparent'}
                            >
                                {tab}
                            </Button>
                        ))}
                    </div>
                    <p className="text-muted-foreground font-ranade">
                        We are a team of passionate web developers, designers, and digital marketers who are dedicated to helping businesses grow and succeed online. We offer a wide range of services, including web design and development.
                    </p>
                </div>
                <div className="relative">
                    <Image src="https://placehold.co/600x450.png" alt="Abstract 3D shapes" width={600} height={450} className="rounded-lg mx-auto" data-ai-hint="abstract 3d shapes" />
                    <Card className="absolute -top-8 left-4 shadow-xl bg-card/80 backdrop-blur-sm">
                        <CardContent className="p-4">
                            <p className="text-sm">V2B, D2B, D2C</p>
                            <p className="text-xs text-muted-foreground font-ranade">All In One Solution</p>
                        </CardContent>
                    </Card>
                    <Card className="absolute -bottom-8 right-4 shadow-xl bg-card/80 backdrop-blur-sm">
                         <CardContent className="p-4">
                            <p className="text-sm">Marketplace</p>
                            <p className="text-xs text-muted-foreground font-ranade">Integrated With Mainnet</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
             <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
                <div className="md:col-span-1">
                    <p className="text-4xl text-primary">67.0K+</p>
                    <p className="text-muted-foreground mt-2 font-ranade">Satisfied clients</p>
                </div>
                <div className="md:col-span-1">
                    <p className="text-4xl text-primary">94.0K+</p>
                    <p className="text-muted-foreground mt-2 font-ranade">Completed projects</p>
                </div>
            </div>
        </section>
    );
}
