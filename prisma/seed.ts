import { prisma } from "../src/lib/prisma";

async function main() {
  console.log("Start seeding of databse...");

  // --- Dados do Cardápio ---
  const pizzasToSeed = [
    {
      name: "Margherita",
      description:
        "Clássica e irresistível: Molho de tomate fresco, mussarela de búfala e folhas de manjericão.",
      price: 42.0,
    },
    {
      name: "Calabresa",
      description:
        "A favorita da casa: Fatias generosas de calabresa premium com anéis de cebola roxa.",
      price: 45.5,
    },
    {
      name: "Quatro Queijos",
      description:
        "Para os amantes de queijo: Mussarela, provolone defumado, parmesão e um toque cremoso de gorgonzola.",
      price: 51.0,
    },
    {
      name: "Portuguesa Completa",
      description:
        "Uma refeição completa: Presunto, ovos cozidos, cebola, ervilha, pimentão e azeitonas pretas.",
      price: 49.75,
    },
    {
      name: "Frango com Catupiry",
      description:
        "Cremosa na medida certa: Pedaços de frango desfiado e temperado, cobertos com Catupiry Original.",
      price: 52.0,
    },
  ];

  const drinksToSeed = [
    {
      name: "Coca-Cola Lata",
      description: "350ml, gelada para acompanhar sua pizza.",
      price: 6.5,
    },
    {
      name: "Guaraná Antarctica Lata",
      description: "350ml, o sabor original do Brasil.",
      price: 6.0,
    },
    {
      name: "Suco de Laranja Natural",
      description: "500ml, feito na hora com laranjas frescas.",
      price: 9.0,
    },
    {
      name: "Coca Loca 1L",
      description: "1 litro, gelada e de vidro.",
      price: 9.0,
    },
  ];

  const dessertsToSeed = [
    {
      name: "Brownie com Sorvete de Creme",
      description:
        "Brownie de chocolate meio amargo quentinho com uma bola de sorvete de creme.",
      price: 18.0,
    },
    {
      name: "Mousse de Maracujá",
      description:
        "Leve, cremoso e com a acidez perfeita para finalizar a refeição.",
      price: 12.5,
    },
  ];

  for (const p of pizzasToSeed) {
    await prisma.pizza.upsert({
      where: { name: p.name },
      update: {
        description: p.description,
        price: p.price,
      },
      create: {
        name: p.name,
        description: p.description,
        price: p.price,
      },
    });
  }

  for (const d of drinksToSeed) {
    await prisma.drinks.upsert({
      where: { name: d.name },
      update: {
        description: d.description,
        price: d.price,
      },
      create: {
        name: d.name,
        description: d.description,
        price: d.price,
      },
    });
  }

  for (const d of dessertsToSeed) {
    await prisma.dessert.upsert({
      where: { name: d.name },
      update: {
        description: d.description,
        price: d.price,
      },
      create: {
        name: d.name,
        description: d.description,
        price: d.price,
      },
    });
  }

  console.log("Seeding finished successfully!");
}

main()
  .catch((e) => {
    console.error("An error occurred while seeding the database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
