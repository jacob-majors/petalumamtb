import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Coaches",
  description: "Meet the certified coaches of the Petaluma Composite Mountain Bike Team.",
};

const levelColors: Record<string, string> = {
  "Level 1": "bg-[#3d2e1a] text-[#c4875a] border-[#c4875a]/30",
  "Level 2": "bg-[#0a1220] text-[#5a9ec4] border-[#5a9ec4]/30",
  "Level 3": "bg-[#120a00] text-[#F5A800] border-[#F5A800]/30",
};

const coaches = [
  {
    id: 1,
    name: "Aaron Majors",
    level: "Level 3",
    title: "Head Coach",
    bio: "Passionate about cycling with sons Tyler and Jacob. Retired from the landscape industry after 27 years to focus on parenting, coaching, riding and enjoying life. A fierce advocate for #morekidsonbikes.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0SSzK_JWjxTBuHzftS_JeM8BtHKdSKcmEXLA_eD6URUGDz5yRd6hVv9vnxjpbMt94s1GOCfcDUp777neN5iEJyEupaJieq2l8TfPXFoR-0heKqnukTHc5YwBS4aG7_uEHBeIeTOT-cEg0uRON_7lbkQRHM3VGExLxbWS38Gm7g9-cqgCEKwdREf7hZdFnqiPrsObk4lNw-UhLrOm0nGGxlS1C1trX3iPuUxCQVU=w1280",
  },
  {
    id: 2,
    name: "Thomas Dodsworth",
    level: "Level 3",
    title: "Coach",
    bio: "25+ years of cycling experience. Nurse Practitioner at UCSF Emergency Department. Coaches Jr Devo and HS athletes; enjoys bikepacking and long-distance adventures.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0SQUDfHOcM1ldMgyZ_GX_FvA0D447UKYPI6FFLa1s7Hmn8KyrKq3xCSB_gc52-KDniQKVSt0nIqAAP7yr1P0SP9mqEUHIvWstyCPddDf8wrtmWNVcob4Zl6nW143g7TPtjrmIdmUj2V1F_E72BoPU0YUX3DuiZQmW541AzE-LEW3Um3NrBCCcvw42vXXbMXcDfp51IgPhA1i9wdUBQXejECGPP21U9LQbw=w1280",
  },
  {
    id: 3,
    name: "Tyler Brandt",
    level: "Level 2",
    title: "Coach",
    bio: "Began racing through the NorCal HS MTB League at Drake High. Raced for the National Team in 2012. Currently a Firefighter/Paramedic. Joined Petaluma Composite in 2021.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0SRToxQ7CJtNH7g0sEbMLXKZ-erYGIAjVuAUVQelopOlMNRxPPr7mPWSDqH4KlRNLwl1g7Wb05SBz6Cydni5N_0X08rvkeV0r62OwK56v1yucAmsKDPO9vfA_ui8H8lxY10j456RDyP1YRKBufaP-0ZQTObwZMNsiMSVuZDom_WSPOt6VLYphi-T0ruQzLvn2XHnSzhxvGu8pZTlWMljmkSkdu_sKmdTzbGq1iE=w1280",
  },
  {
    id: 4,
    name: "Jessica Moser",
    level: "Level 1",
    title: "Coach",
    bio: "Raced in the NorCal league in high school, achieving varsity status and podium finishes. Enthusiastic about encouraging more girls into cycling and growing the sport.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0STkcpa76xo-SIn4ukn_n_ZdfilbgR5pS8EsHYbzZUbJX2Z5pR-wHGXA-9jFC9fYRkCLhlWB1de6erf9IT5oYbWwYbW1joD-kitUYbr0KIyzV5pzGkcUDtrinGRFITq5L0QtFQJ6xd4CdDF9kKxzpw4AQQ3CPORonsQ-MmHe7YUyM84lW2dtoWaDnMiqY1_XiCrT7-5mZ3NHqPn7ux8fb5lAo42ZqU6G9dlsYDcI=w1280",
  },
  {
    id: 5,
    name: "Scot Wigert",
    level: "Level 3",
    title: "Founding Coach",
    bio: "Teaches Statistics and Physics at Casa Grande High School. In his 30th year teaching and 18th as a NorCal head coach. Co-founded the Casa Grande Bike Team in 2007 with Vanessa Hauswald.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0SR6vRGp6RToqxdKpWPIpDta-ie80gCQGsBFggX8TebvBOB4KeiFLn_xv3Vfi6MxNUIECKxhvP8CNZDH2ac6RuA9A2_tubPvMrDM1Sa21lFT4xdaVpm1qWCnPV3rogWm6sfbDQ0zVG567YeAFGgyzLK4qImbpLf_66V1zgF4bf25dRRpSRnkR2BPZnhaE1ha0d71fRlUcbLgqGRJejYQtCvJtlThDrhhoKaK=w1280",
  },
  {
    id: 6,
    name: "Nick Tribble",
    level: "Level 2",
    title: "Coach",
    bio: "Finished last in his first Casa Grande race (junior year) but never stopped competing — through college and beyond. Bike mechanic since age 15. Became a consistent coach in 2023.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0SSYOcT_4xFMs_UV6PzGsAMdKLs1LP8SXqp7NeUe5carS5OxGsDrg4gazTxuvc-GPX07BrV5I2Swilt-Kh_UHWwlg6sSBqqJwubbRraQqliaeK6NW3iDn9bEZXsADhbfstiLL3i1bBwUdmQNzu6hc2ylxw7K97hctnEocnQ-lN7sJeYqiaYDYSfMNjil5WXFSPyzSlEFkuvqZeS4Qvp7XQjTTmU_uVA8uDhvDfc=w1280",
  },
  {
    id: 7,
    name: "Jordan Epstein",
    level: "Level 1",
    title: "Coach",
    bio: "Grew up riding on Mt. Tamalpais. Shares his passion for the sport with his son and supports the entire NorCal League community through coaching and mentorship.",
    imageUrl: "https://lh3.googleusercontent.com/sitesv/APaQ0ST0IKJOPHkG1wFaSoStSAsQOsh-FEqL9Y_Clbc0wTSSqsFGCrnEvkegofSXa13txN4DPyaNenuckQXBCmzlbLMpcscTyXL7AuLxgh6BkQ9mqw1Qcp6YRbA-JzfRo_fZRHvlLxviVhaj1w5t32_6dqrVfcoYATsN0Q3AqyeMr2TiExmipXwrim0jBn2CmLGO5bmb1uIxi0f4QBAG65t9EfIK4edRl_Btb2CDlKE=w1280",
  },
];

export default function CoachesPage() {
  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <div className="relative bg-gradient-to-b from-[#160A00] to-[#0E0A06] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #F5A800 0, #F5A800 1px, transparent 0, transparent 50%)`,
            backgroundSize: "20px 20px",
          }}
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="text-xs font-semibold text-[#E85D04] uppercase tracking-widest mb-3">NICA Certified Volunteers</p>
          <h1 className="text-4xl sm:text-6xl font-black text-white mb-5">Meet the Coaches</h1>
          <p className="text-lg text-white/50 max-w-2xl leading-relaxed">
            Our coaches are NICA-certified volunteers who give their time, expertise, and passion to develop
            the next generation of riders. 100% volunteer-run.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coaches.map((coach, i) => (
            <ScrollReveal key={coach.id} delay={i * 80}>
              <div className="bg-[#160A00] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-all duration-300 group h-full flex flex-col">
                {/* Photo */}
                <div className="relative h-56 bg-[#0E0A06] overflow-hidden">
                  {coach.imageUrl ? (
                    <Image
                      src={coach.imageUrl}
                      alt={coach.name}
                      fill
                      className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-20 h-20 rounded-full bg-[#E85D04]/20 flex items-center justify-center text-3xl font-black text-[#E85D04]">
                        {coach.name[0]}
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160A00] to-transparent" />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h2 className="text-lg font-black text-white leading-tight">{coach.name}</h2>
                      <p className="text-white/40 text-sm">{coach.title}</p>
                    </div>
                    <span
                      className={`flex-shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold border ${levelColors[coach.level] ?? "bg-white/5 text-white/40 border-white/10"}`}
                    >
                      {coach.level}
                    </span>
                  </div>
                  <p className="text-white/50 text-sm leading-relaxed flex-1">{coach.bio}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Want to Coach */}
        <ScrollReveal>
          <div className="mt-16 bg-[#160A00] border border-white/5 rounded-2xl p-8">
            <h3 className="text-lg font-black text-white mb-3">Want to Coach?</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-4">
              Petaluma Composite is 100% volunteer-run. Parents and community members are welcome to become
              certified ride leaders. Level 1 certification takes just 2–3 hours including risk management
              and on-bike skills training.
            </p>
            <a
              href="mailto:admin@petalumamtb.org"
              className="inline-flex items-center gap-2 text-[#F5A800] font-semibold text-sm hover:underline"
            >
              Contact us to get started →
            </a>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
