"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { workshops, videoContent, mediaFeatures, testimonials } from "@/lib/weli-data";

export default function WELIHomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-stone-100">
      {/* Hero Section - Minimalist Ariana Grande Style */}
      <section className="relative min-h-screen flex items-center justify-center px-4">
        <div className="absolute inset-0 bg-gradient-to-br from-white/80 to-stone-50/60" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
          {/* Main Title */}
          <div className="space-y-4">
            <h1 className="text-6xl md:text-8xl font-thin tracking-tight text-neutral-900">
              WELI
            </h1>
            <div className="h-px w-32 bg-neutral-300 mx-auto" />
            <p className="text-xl md:text-2xl font-light text-neutral-600 tracking-wide">
              Artist · Scientist · Educator
            </p>
          </div>

          {/* Subtitle */}
          <div className="max-w-2xl mx-auto">
            <p className="text-lg font-light text-neutral-700 leading-relaxed">
              Bridging science and creativity through transdisciplinary workshops, 
              performances, and collaborative research translation.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              size="lg" 
              className="bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-4 rounded-full font-light text-lg tracking-wide"
              asChild
            >
              <Link href="#workshops">Explore Workshops</Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-neutral-300 text-neutral-700 hover:bg-neutral-50 px-8 py-4 rounded-full font-light text-lg tracking-wide"
              asChild
            >
              <Link href="#videos">Watch Videos</Link>
            </Button>
          </div>

          {/* Recognition Badge */}
          <div className="pt-8">
            <Badge variant="outline" className="text-sm px-4 py-2 rounded-full border-amber-200 text-amber-700 bg-amber-50">
              Top 30 Global Science Engagement · Falling Walls 2025
            </Badge>
          </div>
        </div>
      </section>

      {/* Featured Video Section */}
      <section id="videos" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Featured Work
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
            <p className="text-lg font-light text-neutral-600 max-w-2xl mx-auto">
              Creative research translation through music, dance, and multimedia storytelling
            </p>
          </div>

          {/* Featured Videos Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {videoContent.filter(video => video.featured).map((video) => (
              <Card key={video.id} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  <Button
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-16 h-16 bg-white/90 hover:bg-white text-neutral-900"
                    asChild
                  >
                    <a
                      href={`https://youtube.com/watch?v=${video.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </a>
                  </Button>
                </div>
                <CardContent className="p-6 space-y-3">
                  <Badge variant="outline" className="text-xs">
                    {video.category}
                  </Badge>
                  <h3 className="text-xl font-light text-neutral-900">
                    {video.title}
                  </h3>
                  <p className="text-neutral-600 font-light">
                    {video.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              className="rounded-full px-8 py-3 font-light"
              asChild
            >
              <Link href="/videos">View All Videos</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Workshops Section */}
      <section id="workshops" className="py-20 bg-gradient-to-br from-neutral-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Workshops
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
            <p className="text-lg font-light text-neutral-600 max-w-2xl mx-auto">
              Transdisciplinary learning experiences that bridge science, art, and community engagement
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workshops.map((workshop) => (
              <Card key={workshop.id} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <div className="relative overflow-hidden">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/90 text-neutral-700 hover:bg-white">
                      {workshop.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-xl font-light text-neutral-900 group-hover:text-neutral-700 transition-colors">
                      {workshop.title}
                    </h3>
                    <p className="text-neutral-600 font-light text-sm leading-relaxed">
                      {workshop.description}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm text-neutral-500 font-light">
                    <span>{workshop.duration}</span>
                    <span>{workshop.level}</span>
                  </div>
                  
                  <Button 
                    className="w-full bg-neutral-900 hover:bg-neutral-800 rounded-full font-light"
                    asChild
                  >
                    <Link href={`/workshops/${workshop.id}`}>Learn More</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button 
              variant="outline" 
              className="rounded-full px-8 py-3 font-light"
              asChild
            >
              <Link href="/workshops">View All Workshops</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Media Recognition */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Recognition
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
            <p className="text-lg font-light text-neutral-600 max-w-2xl mx-auto">
              Featured in leading media outlets worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mediaFeatures.filter(feature => feature.featured).map((feature) => (
              <Card key={feature.id} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
                <CardContent className="p-6 space-y-4">
                  <div className="space-y-2">
                    <Badge variant="outline" className="text-xs font-light">
                      {feature.outlet}
                    </Badge>
                    <h3 className="text-lg font-light text-neutral-900 group-hover:text-neutral-700 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-neutral-600 font-light text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                  
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="text-neutral-600 hover:text-neutral-900 p-0 h-auto font-light"
                    asChild
                  >
                    <a href={feature.url} target="_blank" rel="noopener noreferrer">
                      Read Article →
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-br from-neutral-50 to-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-4xl md:text-5xl font-thin text-neutral-900 tracking-tight">
              Testimonials
            </h2>
            <div className="h-px w-24 bg-neutral-300 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg bg-white">
                <CardContent className="p-6 space-y-4">
                  <div className="flex space-x-1 text-amber-400">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-neutral-700 font-light italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-light text-neutral-900">{testimonial.name}</div>
                      <div className="text-xs text-neutral-500">{testimonial.role}</div>
                      <div className="text-xs text-neutral-400">{testimonial.company}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-neutral-900 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="text-4xl md:text-5xl font-thin tracking-tight">
            Let's Collaborate
          </h2>
          <div className="h-px w-24 bg-white/30 mx-auto" />
          <p className="text-xl font-light text-white/80 leading-relaxed">
            Interested in workshops, collaborations, or creative research translation? 
            Let's explore how we can work together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button 
              size="lg" 
              className="bg-white text-neutral-900 hover:bg-white/90 px-8 py-4 rounded-full font-light text-lg"
              asChild
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 rounded-full font-light text-lg"
              asChild
            >
              <a href="mailto:weli@weli.live">weli@weli.live</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}