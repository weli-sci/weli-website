import Link from "next/link";
import { Badge } from "@/components/ui/badge";

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-3xl font-thin tracking-wider text-white mb-4">WELI</h3>
            <p className="text-neutral-300 font-light mb-4 leading-relaxed">
              Artist-Scientist creating transdisciplinary experiences that bridge 
              science communication, creative practice, and community engagement.
            </p>
            <div className="space-y-2">
              <p className="text-neutral-300 font-light">
                <span className="font-normal">Email:</span> weli@weli.live
              </p>
              <p className="text-neutral-300 font-light">
                <span className="font-normal">Location:</span> Sydney & Canberra, Australia
              </p>
              <p className="text-neutral-300 font-light">
                <span className="font-normal">Availability:</span> Global Virtual & On-site
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-light mb-4 text-white">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/workshops"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Workshops
                </Link>
              </li>
              <li>
                <Link
                  href="/videos"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Videos
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-lg font-light mb-4 text-white">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://www.youtube.com/@welimusician/?sub_confirmation=1"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  YouTube
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/weliton-menário-costa-21aa8b224/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://open.spotify.com/artist/50lLmw55L8IEvin7efZ063"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Spotify
                </a>
              </li>
              <li>
                <a
                  href="mailto:weli@weli.live"
                  className="text-neutral-300 hover:text-white transition-colors font-light"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-neutral-400 text-sm font-light">
              © 2024 Dr. Weliton Menário Costa (WELI). All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Badge variant="outline" className="text-xs border-amber-200 text-amber-300 bg-amber-900/20">
                Falling Walls Top 30
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}