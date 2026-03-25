import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, Mail } from "lucide-react";

const LOGO_URL = "/logo.jpg";

export default function Footer() {
  return (
    <footer className="bg-[#0A0600] border-t border-white/5 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 flex-shrink-0">
                <Image
                  src={LOGO_URL}
                  alt="Petaluma Composite MTB Team"
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <div>
                <div className="text-sm font-bold text-white">PETALUMA COMPOSITE</div>
                <div className="text-[10px] text-[#F5A800] tracking-widest uppercase">Mountain Bike Team</div>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Building strong body, mind, character and community through inclusive interscholastic cycling.
              Grades 6–12.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[
                { href: "https://www.instagram.com/petalumamtb/", Icon: Instagram, label: "Instagram" },
                { href: "https://www.facebook.com/petalumamtb/", Icon: Facebook, label: "Facebook" },
                { href: "https://youtube.com/@PetalumaCompositeMTB", Icon: Youtube, label: "YouTube" },
                { href: "mailto:admin@petalumamtb.org", Icon: Mail, label: "Email" },
              ].map(({ href, Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                  className="w-9 h-9 bg-white/5 hover:bg-[#E85D04] rounded-lg flex items-center justify-center transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4 text-white/70" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Navigate</h3>
            <ul className="space-y-2.5">
              {[
                { href: "/about", label: "About & History" },
                { href: "/coaches", label: "Coach Bios" },
                { href: "/photos", label: "Photos & Videos" },
                { href: "/sponsors", label: "Sponsors" },
                { href: "/parents/costs", label: "Team Costs" },
                { href: "/parents/expectations", label: "Expectations" },
                { href: "/parents/gear", label: "Bike & Gear" },
                { href: "/parents/calendar", label: "Calendar" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get involved */}
          <div>
            <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-4">Get Involved</h3>
            <p className="text-sm text-white/50 mb-4 leading-relaxed">
              Riders in grades 6–12 are welcome. Register now for the 2025 season.
            </p>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-5 py-2.5 bg-[#E85D04] hover:bg-[#F5A800] text-white text-sm font-semibold rounded-xl transition-colors"
            >
              Register for 2025
            </a>
            <div className="mt-6">
              <h3 className="text-xs font-semibold text-white/30 uppercase tracking-widest mb-3">Contact</h3>
              <a href="mailto:admin@petalumamtb.org" className="text-sm text-white/50 hover:text-white transition-colors">
                admin@petalumamtb.org
              </a>
            </div>
            <div className="mt-4">
              <p className="text-xs text-white/30 mb-1">Part of the NorCal League / NICA</p>
              <p className="text-xs text-white/30">Repack Region · Petaluma, CA</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Petaluma Composite MTB Team. All rights reserved.
          </p>
          <p className="text-xs text-white/25">#morekidsonbikes #keepkidsonbikes</p>
        </div>
      </div>
    </footer>
  );
}
