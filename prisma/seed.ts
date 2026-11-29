import { db } from "../lib/db";

async function main() {
  console.log("Seeding database with demo user, page, and widgets...");

  // Upsert demo user
  const user = await db.user.upsert({
    where: { email: "demo@linkdeck.dev" },
    update: {},
    create: {
      supabase_user_id: "demo-supabase-user-id",
      email: "demo@linkdeck.dev",
      name: "Deepak Mardi",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
    },
  });

  console.log(`User created or found: ${user.id} (${user.email})`);

  // Upsert demo page
  const page = await db.page.upsert({
    where: { username: "deepak" },
    update: {
      published: true,
      published_at: new Date(),
    },
    create: {
      user_id: user.id,
      username: "deepak",
      title: "Deepak Mardi — Engineering & Architecture",
      description: "Full-stack developer building modern web apps, distributed systems, and edge architectures.",
      theme: "clean",
      customization: {},
      published: true,
      published_at: new Date(),
    },
  });

  console.log(`Page created or found: ${page.id} (username: /${page.username})`);

  // Check if widgets already exist
  const existingWidgets = await db.widget.findMany({
    where: { page_id: page.id },
  });

  if (existingWidgets.length === 0) {
    console.log("Creating default widgets...");

    await db.widget.createMany({
      data: [
        {
          page_id: page.id,
          type: "profileHeader",
          position: 0,
          enabled: true,
          schema_version: 1,
          content: {
            name: "Deepak Mardi",
            bio: "Full-stack developer building modern web apps, distributed systems, and edge architectures.",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
            badgeText: "Available for projects",
          },
          settings: {
            align: "center",
            avatarSize: "medium",
          },
        },
        {
          page_id: page.id,
          type: "socialLinks",
          position: 1,
          enabled: true,
          schema_version: 1,
          content: {
            links: [
              { id: "s1", platform: "github", url: "https://github.com/iamdeepakmardi" },
              { id: "s2", platform: "twitter", url: "https://x.com/deepakmardi" },
              { id: "s3", platform: "linkedin", url: "https://linkedin.com/in/deepakmardi" },
            ],
          },
          settings: {
            size: "medium",
            style: "pill",
          },
        },
        {
          page_id: page.id,
          type: "linkButton",
          position: 2,
          enabled: true,
          schema_version: 1,
          content: {
            title: "Explore Linkdeck Repository",
            url: "https://github.com/iamdeepakmardi/Linkdeck",
            description: "Production-grade Next.js on Cloudflare Workers",
          },
          settings: {
            showChevron: true,
            openInNewTab: true,
            highlight: true,
            smartMode: false,
          },
        },
        {
          page_id: page.id,
          type: "linkButton",
          position: 3,
          enabled: true,
          schema_version: 1,
          content: {
            title: "Read Engineering Architecture Docs",
            url: "https://github.com/iamdeepakmardi/Linkdeck/blob/main/docs/DECISIONS.md",
            description: "ADRs, Cloudflare Workers runtime considerations & benchmark notes",
          },
          settings: {
            showChevron: true,
            openInNewTab: true,
            highlight: false,
            smartMode: false,
          },
        },
        {
          page_id: page.id,
          type: "services",
          position: 4,
          enabled: true,
          schema_version: 1,
          content: {
            sectionTitle: "Services & Consulting",
            services: [
              {
                id: "srv1",
                name: "Cloud Architecture & Edge Migration",
                description: "Design and implement scalable edge serverless architectures with Cloudflare Workers.",
                price: "Contact for pricing",
                deliverables: ["Edge latency audit", "Workers migration", "Caching strategy"],
                ctaUrl: "mailto:hello@example.com",
                ctaText: "Inquire",
              },
              {
                id: "srv2",
                name: "Fullstack Next.js Development",
                description: "End-to-end fullstack development with Next.js 15, TypeScript, Prisma, and Tailwind CSS.",
                price: "Contract / Project",
                deliverables: ["App Router architecture", "Type-safe APIs", "Design system"],
                ctaUrl: "mailto:hello@example.com",
                ctaText: "Get in touch",
              },
            ],
          },
          settings: {
            layout: "cards",
          },
        },
        {
          page_id: page.id,
          type: "contactForm",
          position: 5,
          enabled: true,
          schema_version: 1,
          content: {
            title: "Send a Message",
            description: "Have a project or opportunity? Send a direct message below.",
            successMessage: "Thank you for reaching out! I typically reply within 24 hours.",
          },
          settings: {
            buttonText: "Send Message",
          },
        },
      ],
    });
    console.log("Default widgets created successfully!");
  } else {
    console.log(`Page already has ${existingWidgets.length} widgets.`);
  }

  console.log("Seeding complete!");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
