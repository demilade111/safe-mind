import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  decimal,
  timestamp,
} from "drizzle-orm/pg-core";
import * as bcrypt from "bcrypt";
import * as fs from "fs";
import * as path from "path";

const envFile = path.join(__dirname, "../.env");
if (fs.existsSync(envFile)) {
  for (const line of fs.readFileSync(envFile, "utf-8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

const DATABASE_URL =
  process.env.DATABASE_URL ||
  `postgresql://${process.env.POSTGRES_USER}:${process.env.POSTGRES_PASSWORD}@localhost:${process.env.POSTGRES_PORT ?? 5432}/${process.env.POSTGRES_DB}`;

const roleEnum = pgEnum("role", ["student", "peer_mentor", "counselor", "admin"]);
const programTypeEnum = pgEnum("program_type", ["undergraduate", "postgraduate", "phd"]);

const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  role: roleEnum("role").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

const profiles = pgTable("profiles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().unique(),
  role: roleEnum("role").notNull(),
  fullName: varchar("full_name", { length: 255 }).notNull(),
  displayName: varchar("display_name", { length: 100 }),
  homeCountry: varchar("home_country", { length: 100 }).notNull(),
  hostUniversity: varchar("host_university", { length: 255 }),
  programType: programTypeEnum("program_type"),
  arrivalYear: integer("arrival_year"),
  isAvailableAsMentor: boolean("is_available_as_mentor").default(false).notNull(),
  languages: text("languages").array().notNull(),
  bio: text("bio"),
  specialties: text("specialties").array(),
  yearsOfExperience: integer("years_of_experience"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

const NAMES = [
  "Fatima Bello", "Chidi Okonkwo", "Amara Osei", "Ngozi Adeyemi", "Emeka Eze",
  "Yemi Adesanya", "Tunde Bakare", "Chioma Nwosu", "Bayo Adeleke", "Nnenna Okafor",
  "Kwame Asante", "Abena Mensah", "Kofi Boateng", "Akosua Owusu", "Yaw Darko",
  "Wanjiku Kamau", "Otieno Ochieng", "Amina Hassan", "Kipsang Rotich", "Zawadi Mwangi",
  "Tigist Haile", "Dawit Bekele", "Meron Alemu", "Yonas Tadesse",
  "Priya Sharma", "Arjun Patel", "Kavya Nair", "Rahul Singh", "Ananya Gupta",
  "Vikram Reddy", "Pooja Iyer", "Siddharth Kumar", "Deepika Rao", "Aditya Verma",
  "Wei Chen", "Xiao Liu", "Ming Zhang", "Yan Wang", "Jing Li",
  "Hao Wu", "Ling Zhao", "Tao Huang", "Mei Zhou", "Fang Sun",
  "Ana Silva", "Pedro Costa", "Mariana Santos", "Lucas Oliveira", "Beatriz Souza",
  "Carlos Garcia", "Sofia Hernandez", "Miguel Lopez", "Valentina Martinez", "Diego Ramirez",
  "Fatima Khan", "Ahmed Malik", "Zara Ali", "Usman Butt", "Ayesha Siddiqui",
  "Maria Santos", "Jose Reyes", "Ana Cruz", "Carlo Diaz", "Rosa Flores",
  "Nguyen Thi Lan", "Tran Van Nam", "Le Thi Hoa", "Pham Van Duc",
  "Budi Santoso", "Siti Rahayu", "Dian Wahyuni", "Ahmad Fauzi",
  "Ji-Woo Kim", "Min-Ji Park", "Hyun-Soo Lee", "Seo-Yeon Choi", "Jae-Won Jung",
  "Layla Hassan", "Omar Ibrahim", "Nour Khalil", "Tarek Mansour",
  "Ayse Yilmaz", "Mehmet Demir", "Zeynep Kaya", "Emre Ozturk",
  "Sipho Ndlovu", "Zanele Dlamini", "Thabo Mokoena", "Nomsa Khumalo",
  "Rodrigo Fernandez", "Isabella Gomez", "Santiago Torres", "Camila Vargas",
  "Amir Hosseini", "Sara Moradi", "Reza Ahmadi", "Maryam Karimi",
  "Khalid Al-Rashid", "Noura Al-Mansouri", "Tariq Qureshi", "Hana Aziz",
];

const COUNTRIES = [
  "Nigeria", "Nigeria", "Ghana", "Kenya", "Ethiopia",
  "India", "India", "China", "China", "Brazil",
  "Mexico", "Pakistan", "Philippines", "Vietnam", "Indonesia",
  "South Korea", "Egypt", "Turkey", "South Africa", "Colombia",
  "Iran", "Saudi Arabia",
];

const COUNTRY_LANGUAGES: Record<string, string[]> = {
  "Nigeria": ["English", "Yoruba"],
  "Ghana": ["English", "Twi"],
  "Kenya": ["English", "Swahili"],
  "Ethiopia": ["Amharic", "English"],
  "South Africa": ["English", "Zulu"],
  "India": ["English", "Hindi"],
  "China": ["Chinese", "English"],
  "Brazil": ["Portuguese", "English"],
  "Mexico": ["Spanish", "English"],
  "Colombia": ["Spanish", "English"],
  "Pakistan": ["Urdu", "English"],
  "Philippines": ["Filipino", "English"],
  "Vietnam": ["Vietnamese", "English"],
  "Indonesia": ["Indonesian", "English"],
  "South Korea": ["Korean", "English"],
  "Egypt": ["Arabic", "English"],
  "Turkey": ["Turkish", "English"],
  "Iran": ["Farsi", "English"],
  "Saudi Arabia": ["Arabic", "English"],
};

const UNIVERSITIES = [
  "University of British Columbia",
  "University of Toronto",
  "McGill University",
  "University of Waterloo",
  "Queen's University",
  "University of Alberta",
  "Simon Fraser University",
  "Dalhousie University",
];

const PROGRAMS = ["undergraduate", "postgraduate", "phd"] as const;
const ARRIVAL_YEARS = [2022, 2023, 2024, 2025];

const COUNSELOR_SPECIALTIES = [
  ["Cultural adjustment", "Academic stress"],
  ["Anxiety", "Depression"],
  ["Identity", "Belonging"],
  ["Trauma", "PTSD"],
  ["Relationships", "Social anxiety"],
  ["Grief", "Life transitions"],
  ["Multicultural counselling", "Isolation"],
  ["Career stress", "Academic pressure"],
];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

async function seed() {
  const pool = new Pool({ connectionString: DATABASE_URL });
  const db = drizzle(pool);

  console.log("connecting to database...");
  await pool.query("SELECT 1");
  console.log("connected");

  const passwordHash = await bcrypt.hash("Test1234!", 12);
  console.log("password hashed");

  const userRows: (typeof users.$inferInsert)[] = [];
  const profileRows: (typeof profiles.$inferInsert)[] = [];

  for (let i = 0; i < 100; i++) {
    const name = pick(NAMES, i);
    const slug = name.toLowerCase().replace(/\s+/g, ".").replace(/[^a-z.]/g, "");
    const email = `${slug}.${i}@seed.dev`;
    const country = pick(COUNTRIES, i);
    const university = pick(UNIVERSITIES, i);
    const languages = COUNTRY_LANGUAGES[country] ?? ["English"];

    let role: "student" | "peer_mentor" | "counselor" | "admin";
    let isAvailableAsMentor = false;
    let specialties: string[] | null = null;
    let yearsOfExperience: number | null = null;
    let programType: "undergraduate" | "postgraduate" | "phd" | null = pick(PROGRAMS, i);
    let arrivalYear: number | null = pick(ARRIVAL_YEARS, i);

    if (i < 60) {
      role = "student";
    } else if (i < 90) {
      role = "peer_mentor";
      isAvailableAsMentor = true;
      arrivalYear = pick([2022, 2023, 2024], i);
    } else if (i < 98) {
      role = "counselor";
      specialties = pick(COUNSELOR_SPECIALTIES, i - 90);
      yearsOfExperience = 2 + ((i - 90) % 8);
      programType = null;
      arrivalYear = null;
      isAvailableAsMentor = false;
    } else {
      role = "admin";
      programType = null;
      arrivalYear = null;
    }

    const userId = crypto.randomUUID();

    userRows.push({ id: userId, email, passwordHash, role });
    profileRows.push({
      userId,
      role,
      fullName: name,
      displayName: name.split(" ")[0],
      homeCountry: country,
      hostUniversity: university,
      programType,
      arrivalYear,
      isAvailableAsMentor,
      languages,
      bio: role === "counselor"
        ? `Licensed counsellor specialising in ${specialties?.[0]?.toLowerCase()}.`
        : `${name.split(" ")[0]} is a ${role} at ${university}.`,
      specialties,
      yearsOfExperience,
    });
  }

  console.log("inserting 100 users...");
  await db.insert(users).values(userRows);

  console.log("inserting 100 profiles...");
  await db.insert(profiles).values(profileRows);

  console.log("done — seeded 60 students, 30 peer mentors, 8 counselors, 2 admins");
  console.log("password for all accounts: Test1234!");

  await pool.end();
}

seed().catch((err) => {
  console.error("seed failed:", err);
  process.exit(1);
});
