import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-stone-100">
      {/* Hero Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl md:text-6xl font-thin tracking-tight text-neutral-900">
                  Dr. WELI
                </h1>
                <div className="h-px w-24 bg-neutral-300" />
                <p className="text-xl font-light text-neutral-600 leading-relaxed">
                  Artist-Scientist creating bridges between academic research, 
                  creative expression, and meaningful community engagement.
                </p>
              </div>
              
              <div className="flex flex-wrap gap-3">
                <Badge variant="outline" className="border-amber-200 text-amber-700 bg-amber-50">
                  Falling Walls Top 30
                </Badge>
                <Badge variant="outline" className="border-blue-200 text-blue-700 bg-blue-50">
                  Dance Your PhD Winner
                </Badge>
                <Badge variant="outline" className="border-green-200 text-green-700 bg-green-50">
                  145k+ Video Views
                </Badge>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-neutral-900 hover:bg-neutral-800 rounded-full font-light px-8"
                  asChild
                >
                  <Link href="/workshops">View Workshops</Link>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full font-light px-8"
                  asChild
                >
                  <Link href="/contact">Collaborate</Link>
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://placehold.co/600x700?text=Professional+portrait+of+Dr+WELI+in+academic+and+artistic+setting+with+research+materials"
                alt="Dr. WELI - Artist-Scientist portrait"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Biography
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
          </div>

          <div className="space-y-8 text-neutral-700 font-light leading-relaxed">
            <p className="text-lg">
              Dr. WELI has spent over a decade in Australia as a researcher, educator, and creative practitioner. 
              His award-winning project "Kangaroo Time"—which reinterpreted his PhD research on kangaroo behaviour 
              through music and dance—garnered over 145,000 views, media coverage in 250+ outlets, and enthusiastic 
              responses from schools, researchers, critics, and the public.
            </p>
            <p className="text-lg">
              This success revealed a critical cultural gap: when environmental knowledge is translated into 
              culturally resonant forms, people respond affectively. WELI's work demonstrates how creative 
              translation can make complex scientific concepts accessible and engaging to diverse audiences.
            </p>
            <p className="text-lg">
              Based at the Australian National University, WELI's research focuses on personality, social environment, 
              and maternal-level effects in wild kangaroo populations. His innovative approach to science communication 
              has earned recognition from institutions worldwide, including being shortlisted as one of the Top 30 
              international engagement initiatives at Falling Walls Engage 2025.
            </p>
            <p className="text-lg">
              Through workshops, performances, and collaborative projects, WELI continues to develop new methodologies 
              for transdisciplinary engagement, fostering inclusive dialogues on topics such as climate and sustainability 
              while strengthening partnerships between academia and the community.
            </p>
          </div>
        </div>
      </section>

      {/* Research & Creative Work */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-stone-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Research & Creative Practice
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-light text-neutral-900">Academic Research</h3>
              <p className="text-neutral-700 font-light leading-relaxed">
                PhD research on personality, social environment, and maternal-level effects 
                in wild kangaroo populations, resulting in peer-reviewed publications and 
                innovative research methodologies.
              </p>
              <div className="space-y-2">
                <h4 className="font-normal text-neutral-900">Key Publications:</h4>
                <ul className="space-y-1 text-sm text-neutral-600 font-light">
                  <li>• Behavioral Ecology (2023) - Early-life behavior and survival</li>
                  <li>• Pesquisa Veterinária Brasileira (2016) - Hematological parameters</li>
                  <li>• Archives of Veterinary Science (2015) - Environmental enrichment</li>
                  <li>• African Journal of Biotechnology (2014) - Stress indicators</li>
                </ul>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-light text-neutral-900">Creative Translation</h3>
              <p className="text-neutral-700 font-light leading-relaxed">
                Transforming complex research into accessible, engaging formats through music, 
                dance, performance, and multimedia storytelling that reaches diverse audiences 
                beyond traditional academic circles.
              </p>
              <div className="space-y-2">
                <h4 className="font-normal text-neutral-900">Creative Methods:</h4>
                <ul className="space-y-1 text-sm text-neutral-600 font-light">
                  <li>• Music composition and performance</li>
                  <li>• Choreography and dance interpretation</li>
                  <li>• Video production and editing</li>
                  <li>• Multimedia science communication</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="text-center pt-12">
            <blockquote className="text-lg font-light text-neutral-700 italic">
              "When environmental knowledge is translated into culturally resonant forms, 
              people respond affectively."
            </blockquote>
            <cite className="text-sm text-neutral-500 font-light mt-2 block">
              — Dr. WELI, on the power of creative science communication
            </cite>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-4xl md:text-5xl font-thin tracking-tight">
            Let's Create Together
          </h2>
          <div className="h-px w-24 bg-white/30 mx-auto" />
          <p className="text-xl font-light text-white/80 leading-relaxed">
            Ready to explore transdisciplinary collaboration? Let's discuss how 
            creative research translation can amplify your impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-white text-neutral-900 hover:bg-white/90 px-8 py-4 rounded-full font-light text-lg"
              asChild
            >
              <Link href="/workshops">View Workshops</Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-light text-lg"
              asChild
            >
              <Link href="/contact">Start Conversation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}