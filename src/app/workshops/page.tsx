"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { workshops, workshopCategories } from "@/lib/weli-data";

export default function WorkshopsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredWorkshops = selectedCategory === "All" 
    ? workshops 
    : workshops.filter(workshop => workshop.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-thin tracking-tight text-neutral-900">
              Workshops
            </h1>
            <div className="h-px w-32 bg-neutral-300 mx-auto" />
            <p className="text-xl font-light text-neutral-600 max-w-3xl mx-auto leading-relaxed">
              Transdisciplinary learning experiences bridging science, art, and community engagement
            </p>
            
            {/* Category Filter */}
            <div className="flex justify-center">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-64">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  {workshopCategories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Workshops Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-8">
            <p className="text-gray-600">
              Showing <span className="font-semibold">{filteredWorkshops.length}</span> workshop{filteredWorkshops.length !== 1 ? 's' : ''}
              {selectedCategory !== "All" && (
                <span> in <span className="font-semibold">{selectedCategory}</span></span>
              )}
            </p>
          </div>

          {/* Workshops Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredWorkshops.map((workshop) => (
              <Card key={workshop.id} className="group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={workshop.image}
                    alt={workshop.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {workshop.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                    {workshop.level}
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-blue-600 transition-colors line-clamp-2">
                    {workshop.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 line-clamp-3">
                    {workshop.description}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-4">
                    {/* Workshop Details */}
                    <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                      <div>
                        <div className="font-semibold text-gray-900">Duration</div>
                        <div>{workshop.duration}</div>
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Capacity</div>
                        <div>{workshop.capacity}</div>
                      </div>
                    </div>

                    {/* Key Outcomes Preview */}
                    <div>
                      <div className="font-semibold text-gray-900 text-sm mb-2">What you'll learn:</div>
                      <ul className="text-sm text-gray-600 space-y-1">
                        {workshop.outcomes.slice(0, 2).map((outcome, index) => (
                          <li key={index} className="flex items-start">
                            <svg className="w-4 h-4 text-green-500 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="line-clamp-2">{outcome}</span>
                          </li>
                        ))}
                        {workshop.outcomes.length > 2 && (
                          <li className="text-blue-600 text-sm">+{workshop.outcomes.length - 2} more outcomes</li>
                        )}
                      </ul>
                    </div>

                    {/* Price and CTA */}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="text-2xl font-bold text-blue-600">
                        {workshop.price}
                      </div>
                      <Button asChild>
                        <Link href={`/workshops/${workshop.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredWorkshops.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.54-.94-6.159-2.47C4.739 11.474 4 10.274 4 9c0-5.523 4.477-10 10-10s10 4.477 10 10c0 1.274-.739 2.474-1.841 3.53-1.619 1.53-3.819 2.47-6.159 2.47z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                No workshops found
              </h3>
              <p className="text-gray-600 mb-4">
                Try selecting a different category or browse all workshops.
              </p>
              <Button onClick={() => setSelectedCategory("All")} variant="outline">
                Show All Workshops
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Not Sure Which Workshop Is Right for You?
          </h2>
          <p className="text-xl mb-8 text-blue-100">
            Schedule a free consultation and we'll help you choose the perfect workshop 
            for your goals and experience level.
          </p>
          <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-blue-50 font-semibold py-4 px-8">
            <Link href="/contact">Schedule Free Consultation</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}