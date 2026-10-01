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
            displayName: "Deepak Mardi",
            bio: "Full-stack developer building modern web apps, distributed systems, and edge architectures.",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop",
            location: "Singapore",
            showBadge: true,
            badgeText: "Available for projects",
          },
          settings: {},
        },
        {
          page_id: page.id,
          type: "socialLinks",
          position: 1,
          enabled: true,
          schema_version: 1,
          content: {
            links: [
              { platform: "github", url: "https://github.com/belikedeep" },
              { platform: "twitter", url: "https://x.com/deepakmardi" },
              { platform: "linkedin", url: "https://linkedin.com/in/deepakmardi" },
            ],
            style: "filled",
            alignment: "center",
          },
          settings: {},
        },
        {
          page_id: page.id,
          type: "linkButton",
          position: 2,
          enabled: true,
          schema_version: 1,
          content: {
            title: "Explore Linkdeck Repository",
            url: "https://github.com/belikedeep/Linkdeck",
            description: "Production-grade Next.js on Cloudflare Workers",
            icon: "github",
            style: "solid",
            highlight: true,
          },
          settings: {},
        },
        {
          page_id: page.id,
          type: "linkButton",
          position: 3,
          enabled: true,
          schema_version: 1,
          content: {
            title: "Read Engineering Architecture Docs",
            url: "https://github.com/belikedeep/Linkdeck/blob/main/docs/DECISIONS.md",
            description: "ADRs, Cloudflare Workers runtime considerations & benchmark notes",
            icon: "book",
            style: "outline",
            highlight: false,
          },
          settings: {},
        },
        {
          page_id: page.id,
          type: "services",
          position: 4,
          enabled: true,
          schema_version: 1,
          content: {
            heading: "Services & Consulting",
            items: [
              {
                title: "Cloud Architecture & Edge Migration",
                description: "Design and implement scalable edge serverless architectures with Cloudflare Workers.",
                price: "Contact for pricing",
                actionUrl: "#contact",
                actionLabel: "Inquire",
              },
              {
                title: "Fullstack Next.js Development",
                description: "End-to-end fullstack development with Next.js 15, TypeScript, Prisma, and Tailwind CSS.",
                price: "Contract / Project",
                actionUrl: "#contact",
                actionLabel: "Get in touch",
              },
            ],
          },
          settings: {},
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
            buttonText: "Send Message",
            fields: [
              { name: "name", label: "Your Name", type: "text", required: true },
              { name: "email", label: "Email Address", type: "email", required: true },
              { name: "message", label: "Message", type: "textarea", required: true },
            ],
          },
          settings: {},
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
