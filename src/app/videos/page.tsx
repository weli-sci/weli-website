"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { videoContent, videoCategories } from "@/lib/weli-data";

export default function VideosPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredVideos = selectedCategory === "All" 
    ? videoContent 
    : videoContent.filter(video => video.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-stone-100">
      {/* Header */}
      <section className="bg-white py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <h1 className="text-5xl md:text-6xl font-thin tracking-tight text-neutral-900">
              Creative Work
            </h1>
            <div className="h-px w-32 bg-neutral-300 mx-auto" />
            <p className="text-xl font-light text-neutral-600 max-w-2xl mx-auto leading-relaxed">
              Exploring the intersection of science, art, and education through multimedia storytelling
            </p>
            
            {/* Category Filter */}
            <div className="flex justify-center pt-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-64 rounded-full border-neutral-300 font-light">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  {videoCategories.map((category) => (
                    <SelectItem key={category} value={category} className="font-light">
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </section>

      {/* Videos Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="mb-12 text-center">
            <p className="text-neutral-600 font-light">
              Showing <span className="font-normal">{filteredVideos.length}</span> video{filteredVideos.length !== 1 ? 's' : ''}
              {selectedCategory !== "All" && (
                <span> in <span className="font-normal">{selectedCategory}</span></span>
              )}
            </p>
          </div>

          {/* Videos Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video) => (
              <Card key={video.id} className="group border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden bg-white">
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  
                  {video.featured && (
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-amber-100 text-amber-800 border-amber-200">
                        Featured
                      </Badge>
                    </div>
                  )}
                  
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-white/90 text-neutral-700 text-xs">
                      {video.category}
                    </Badge>
                  </div>

                  <Button
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full w-16 h-16 bg-white/90 hover:bg-white text-neutral-900 shadow-lg"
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
                  <div className="space-y-2">
                    <h3 className="text-lg font-light text-neutral-900 group-hover:text-neutral-700 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-neutral-600 font-light text-sm leading-relaxed">
                      {video.description}
                    </p>
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-neutral-500 font-light">
                    <span>{video.publishedAt}</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-neutral-600 hover:text-neutral-900 p-0 h-auto font-light"
                      asChild
                    >
                      <a
                        href={`https://youtube.com/watch?v=${video.youtubeId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Watch on YouTube →
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredVideos.length === 0 && (
            <div className="text-center py-16 space-y-6">
              <div className="w-16 h-16 bg-neutral-100 rounded-full flex items-center justify-center mx-auto">
                <svg className="w-8 h-8 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-light text-neutral-900">
                  No videos found
                </h3>
                <p className="text-neutral-600 font-light">
                  Try selecting a different category or browse all videos.
                </p>
              </div>
              <Button 
                onClick={() => setSelectedCategory("All")} 
                variant="outline" 
                className="rounded-full px-6 font-light"
              >
                Show All Videos
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* YouTube Channel CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-3xl md:text-4xl font-thin text-neutral-900">
            Subscribe for Updates
          </h2>
          <p className="text-lg font-light text-neutral-600">
            Stay connected with the latest creative research translations and workshop announcements
          </p>
          <Button 
            size="lg" 
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-light text-lg"
            asChild
          >
            <a 
              href="https://www.youtube.com/@welimusician/?sub_confirmation=1"
              target="_blank"
              rel="noopener noreferrer"
            >
              Subscribe on YouTube
            </a>
          </Button>
        </div>
      </section>
    </div>
  );
}