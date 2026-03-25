import { config } from "dotenv";
config({ path: ".env.local" });
import { getDb } from "./db";
import { coaches, sponsors, photos } from "./schema";
import { sql } from "drizzle-orm";

async function seed() {
  console.log("Creating tables...");

  // Create tables if they don't exist
  await getDb().run(sql`
    CREATE TABLE IF NOT EXISTS coaches (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      level TEXT NOT NULL,
      title TEXT NOT NULL,
      bio TEXT NOT NULL,
      image_url TEXT,
      "order" INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await getDb().run(sql`
    CREATE TABLE IF NOT EXISTS sponsors (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      year INTEGER NOT NULL,
      logo_url TEXT,
      website_url TEXT,
      "order" INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await getDb().run(sql`
    CREATE TABLE IF NOT EXISTS photos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      caption TEXT NOT NULL,
      image_url TEXT NOT NULL,
      year INTEGER,
      category TEXT,
      "order" INTEGER NOT NULL DEFAULT 0,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  console.log("Seeding database...");

  // Coaches
  await getDb().delete(coaches);
  await getDb().insert(coaches).values([
    {
      name: "Aaron Majors",
      level: "Level 3",
      title: "Head Coach",
      bio: "Passionate about cycling with sons Tyler and Jacob. Retired from the landscape industry after 27 years to focus on parenting, coaching, riding and enjoying life. A fierce advocate for #morekidsonbikes.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0SSzK_JWjxTBuHzftS_JeM8BtHKdSKcmEXLA_eD6URUGDz5yRd6hVv9vnxjpbMt94s1GOCfcDUp777neN5iEJyEupaJieq2l8TfPXFoR-0heKqnukTHc5YwBS4aG7_uEHBeIeTOT-cEg0uRON_7lbkQRHM3VGExLxbWS38Gm7g9-cqgCEKwdREf7hZdFnqiPrsObk4lNw-UhLrOm0nGGxlS1C1trX3iPuUxCQVU=w1280",
      order: 1,
    },
    {
      name: "Thomas Dodsworth",
      level: "Level 3",
      title: "Coach",
      bio: "25+ years of cycling experience. Nurse Practitioner at UCSF Emergency Department. Coaches Jr Devo and HS athletes; enjoys bikepacking and long-distance adventures.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0SQUDfHOcM1ldMgyZ_GX_FvA0D447UKYPI6FFLa1s7Hmn8KyrKq3xCSB_gc52-KDniQKVSt0nIqAAP7yr1P0SP9mqEUHIvWstyCPddDf8wrtmWNVcob4Zl6nW143g7TPtjrmIdmUj2V1F_E72BoPU0YUX3DuiZQmW541AzE-LEW3Um3NrBCCcvw42vXXbMXcDfp51IgPhA1i9wdUBQXejECGPP21U9LQbw=w1280",
      order: 2,
    },
    {
      name: "Tyler Brandt",
      level: "Level 2",
      title: "Coach",
      bio: "Began racing through the NorCal HS MTB League at Drake High. Raced for the National Team in 2012. Currently a Firefighter/Paramedic. Joined Petaluma Composite in 2021.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0SRToxQ7CJtNH7g0sEbMLXKZ-erYGIAjVuAUVQelopOlMNRxPPr7mPWSDqH4KlRNLwl1g7Wb05SBz6Cydni5N_0X08rvkeV0r62OwK56v1yucAmsKDPO9vfA_ui8H8lxY10j456RDyP1YRKBufaP-0ZQTObwZMNsiMSVuZDom_WSPOt6VLYphi-T0ruQzLvn2XHnSzhxvGu8pZTlWMljmkSkdu_sKmdTzbGq1iE=w1280",
      order: 3,
    },
    {
      name: "Jessica Moser",
      level: "Level 1",
      title: "Coach",
      bio: "Raced in the NorCal league in high school, achieving varsity status and podium finishes. Enthusiastic about encouraging more girls into cycling and growing the sport.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0STkcpa76xo-SIn4ukn_n_ZdfilbgR5pS8EsHYbzZUbJX2Z5pR-wHGXA-9jFC9fYRkCLhlWB1de6erf9IT5oYbWwYbW1joD-kitUYbr0KIyzV5pzGkcUDtrinGRFITq5L0QtFQJ6xd4CdDF9kKxzpw4AQQ3CPORonsQ-MmHe7YUyM84lW2dtoWaDnMiqY1_XiCrT7-5mZ3NHqPn7ux8fb5lAo42ZqU6G9dlsYDcI=w1280",
      order: 4,
    },
    {
      name: "Scot Wigert",
      level: "Level 3",
      title: "Founding Coach",
      bio: "Teaches Statistics and Physics at Casa Grande High School. In his 30th year teaching and 18th as a NorCal head coach. Co-founded the Casa Grande Bike Team in 2007 with Vanessa Hauswald.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0SR6vRGp6RToqxdKpWPIpDta-ie80gCQGsBFggX8TebvBOB4KeiFLn_xv3Vfi6MxNUIECKxhvP8CNZDH2ac6RuA9A2_tubPvMrDM1Sa21lFT4xdaVpm1qWCnPV3rogWm6sfbDQ0zVG567YeAFGgyzLK4qImbpLf_66V1zgF4bf25dRRpSRnkR2BPZnhaE1ha0d71fRlUcbLgqGRJejYQtCvJtlThDrhhoKaK=w1280",
      order: 5,
    },
    {
      name: "Nick Tribble",
      level: "Level 2",
      title: "Coach",
      bio: "Finished last in his first Casa Grande race (junior year) but never stopped competing — through college and beyond. Bike mechanic since age 15. Became a consistent coach in 2023.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0SSYOcT_4xFMs_UV6PzGsAMdKLs1LP8SXqp7NeUe5carS5OxGsDrg4gazTxuvc-GPX07BrV5I2Swilt-Kh_UHWwlg6sSBqqJwubbRraQqliaeK6NW3iDn9bEZXsADhbfstiLL3i1bBwUdmQNzu6hc2ylxw7K97hctnEocnQ-lN7sJeYqiaYDYSfMNjil5WXFSPyzSlEFkuvqZeS4Qvp7XQjTTmU_uVA8uDhvDfc=w1280",
      order: 6,
    },
    {
      name: "Jordan Epstein",
      level: "Level 1",
      title: "Coach",
      bio: "Grew up riding on Mt. Tamalpais. Shares his passion for the sport with his son and supports the entire NorCal League community through coaching and mentorship.",
      imageUrl:
        "https://lh3.googleusercontent.com/sitesv/APaQ0ST0IKJOPHkG1wFaSoStSAsQOsh-FEqL9Y_Clbc0wTSSqsFGCrnEvkegofSXa13txN4DPyaNenuckQXBCmzlbLMpcscTyXL7AuLxgh6BkQ9mqw1Qcp6YRbA-JzfRo_fZRHvlLxviVhaj1w5t32_6dqrVfcoYATsN0Q3AqyeMr2TiExmipXwrim0jBn2CmLGO5bmb1uIxi0f4QBAG65t9EfIK4edRl_Btb2CDlKE=w1280",
      order: 7,
    },
  ]);

  // Sponsors
  await getDb().delete(sponsors);
  await getDb().insert(sponsors).values([
    { name: "Ohzone Inc", year: 2025, websiteUrl: "https://www.ohzoneinc.com/", order: 1 },
    { name: "Wasden Clay Works", year: 2025, websiteUrl: "https://www.instagram.com/wasden_clay_works/", order: 2 },
    { name: "Trails Alliance", year: 2025, websiteUrl: "https://trailsalliance.org/", order: 3 },
    { name: "Lee's Body Shop", year: 2025, websiteUrl: "https://www.yelp.com/biz/lees-body-shop-petaluma", order: 4 },
    { name: "Dunaway Paints", year: 2025, websiteUrl: "https://dunawaypaints.com/", order: 5 },
    { name: "Jay and Bill's Tire Service", year: 2025, websiteUrl: "https://www.yelp.com/biz/jay-and-bills-tire-service-petaluma", order: 6 },
    { name: "Big Bowl Bike Shop", year: 2024, websiteUrl: "https://bigbowlbikeshop.com/", order: 7 },
    { name: "Trails Alliance", year: 2024, websiteUrl: "https://trailsalliance.org/", order: 8 },
    { name: "Debel Roofing Supply", year: 2023, websiteUrl: "https://www.debelroofingsupply.com/", order: 9 },
  ]);

  // Photos — empty by default, real team photos should be added via the upload form
  await getDb().delete(photos);

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((e) => {
  console.error(e);
  process.exit(1);
});
