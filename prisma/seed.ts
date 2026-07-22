import { PrismaClient, MachineCategory, MachineStatus } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: passwordHash,
      name: "Administrateur",
    },
  });

  const machines: {
    code: string;
    category: MachineCategory;
    brand: string;
    model: string;
    status: MachineStatus;
    year: number;
    hours: number;
    purchasePrice: number;
    dailyRate: number;
    weeklyRate: number;
    monthlyRate: number;
  }[] = [
    {
      code: "TEL-001",
      category: MachineCategory.TELESCOPIQUE,
      brand: "JCB",
      model: "540-140",
      status: MachineStatus.DISPONIBLE,
      year: 2021,
      hours: 1240,
      purchasePrice: 65000,
      dailyRate: 220,
      weeklyRate: 900,
      monthlyRate: 2800,
    },
    {
      code: "MP-001",
      category: MachineCategory.MINI_PELLE,
      brand: "Kubota",
      model: "U27",
      status: MachineStatus.LOUEE,
      year: 2022,
      hours: 560,
      purchasePrice: 32000,
      dailyRate: 140,
      weeklyRate: 560,
      monthlyRate: 1700,
    },
    {
      code: "MP-002",
      category: MachineCategory.MINI_PELLE,
      brand: "Bobcat",
      model: "E19",
      status: MachineStatus.ATELIER,
      year: 2020,
      hours: 1890,
      purchasePrice: 24000,
      dailyRate: 110,
      weeklyRate: 440,
      monthlyRate: 1300,
    },
    {
      code: "CAM-001",
      category: MachineCategory.CAMION_BENNE,
      brand: "Iveco",
      model: "Daily Benne",
      status: MachineStatus.DISPONIBLE,
      year: 2019,
      hours: 45000,
      purchasePrice: 48000,
      dailyRate: 180,
      weeklyRate: 720,
      monthlyRate: 2200,
    },
    {
      code: "SSV-001",
      category: MachineCategory.SSV,
      brand: "Polaris",
      model: "Ranger",
      status: MachineStatus.LOUEE,
      year: 2023,
      hours: 320,
      purchasePrice: 18000,
      dailyRate: 90,
      weeklyRate: 360,
      monthlyRate: 1100,
    },
    {
      code: "CPR-001",
      category: MachineCategory.COMPRESSEUR,
      brand: "Atlas Copco",
      model: "XAS",
      status: MachineStatus.DISPONIBLE,
      year: 2021,
      hours: 780,
      purchasePrice: 12000,
      dailyRate: 60,
      weeklyRate: 240,
      monthlyRate: 700,
    },
  ];

  for (const machine of machines) {
    await prisma.machine.upsert({
      where: { code: machine.code },
      update: {},
      create: machine,
    });
  }

  const clients = [
    {
      company: "Martin TP",
      contactName: "Julien Martin",
      phone: "0549123456",
      email: "contact@martin-tp.fr",
      city: "Civray",
      postalCode: "86400",
    },
    {
      company: "Dupont Terrassement",
      contactName: "Marc Dupont",
      phone: "0549234567",
      email: "contact@dupont-terrassement.fr",
      city: "Poitiers",
      postalCode: "86000",
    },
    {
      company: "SARL Moreau Bâtiment",
      contactName: "Sophie Moreau",
      phone: "0549345678",
      email: "contact@moreau-batiment.fr",
      city: "Charroux",
      postalCode: "86250",
    },
    {
      company: "Commune de Civray",
      contactName: "Service Technique",
      phone: "0549456789",
      email: "services-techniques@civray.fr",
      city: "Civray",
      postalCode: "86400",
    },
    {
      company: "GAEC Les Chênes",
      contactName: "Pierre Chêne",
      phone: "0549567890",
      email: "contact@gaec-leschenes.fr",
      city: "Availles-Limouzine",
      postalCode: "86460",
    },
  ];

  for (const client of clients) {
    const existing = await prisma.client.findFirst({
      where: { company: client.company },
    });
    if (!existing) {
      await prisma.client.create({ data: client });
    }
  }

  console.log("Seed terminé.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
