# Scaffold Landing Page

Create a marketing landing page section or full landing page following Axiomic-ai design standards.

## Input Required
- **Product name**
- **Value proposition** (1-2 sentences)
- **Target audience**
- **Key features** (3-5)
- **Sections needed**: hero, features, how-it-works, social-proof, CTA, footer

## Component Structure

Place all landing components in `web/components/landing/`.

### Hero Section
```typescript
'use client';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-bold tracking-tight"
        >
          {/* Headline */}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          {/* Subheadline */}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 flex gap-4 justify-center"
        >
          <Button size="lg">Get Started</Button>
          <Button size="lg" variant="outline">Learn More</Button>
        </motion.div>
      </div>
    </section>
  );
}
```

### Feature Showcase (Tab-based demos)
```typescript
'use client';
import { useState, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const features = [
  { id: 'feature-1', label: 'Feature 1', component: <Demo1 /> },
  { id: 'feature-2', label: 'Feature 2', component: <Demo2 /> },
];

export function FeatureShowcase() {
  const [active, setActive] = useState(features[0].id);

  // Auto-advance every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => {
        const idx = features.findIndex(f => f.id === prev);
        return features[(idx + 1) % features.length].id;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-4">
      <Tabs value={active} onValueChange={setActive}>
        <TabsList className="mx-auto">
          {features.map(f => (
            <TabsTrigger key={f.id} value={f.id}>{f.label}</TabsTrigger>
          ))}
        </TabsList>
        {features.map(f => (
          <TabsContent key={f.id} value={f.id}>{f.component}</TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
```

### Page Assembly — `web/app/page.tsx`
```typescript
import { LandingNav } from '@/components/landing/LandingNav';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeatureShowcase } from '@/components/landing/FeatureShowcase';
import { HowItWorks } from '@/components/landing/HowItWorks';
import { SocialProof } from '@/components/landing/SocialProof';
import { CTASection } from '@/components/landing/CTASection';
import { LandingFooter } from '@/components/landing/LandingFooter';

export default function LandingPage() {
  return (
    <main className="min-h-screen">
      <LandingNav />
      <HeroSection />
      <FeatureShowcase />
      <HowItWorks />
      <SocialProof />
      <CTASection />
      <LandingFooter />
    </main>
  );
}
```

## Design Rules
- Use Motion (framer-motion) for entrance animations
- Mobile-first responsive design
- Dark/light theme support via CSS variables
- Interactive demo components that showcase the product
- Auto-advancing tabs pause on user interaction
- Use magicui components for special effects (meteors, shimmer buttons)
- Fonts: Plus Jakarta Sans (body), JetBrains Mono (code)
