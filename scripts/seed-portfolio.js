const { createClient } = require('@supabase/supabase-js');

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

async function seed() {
  const cases = [
    {
      title: "Nova E-Commerce",
      slug: "nova-ecommerce",
      category: "Commerce",
      summary: "A high-performance headless commerce platform built with Next.js and Shopify, achieving sub-second load times.",
      content: "Detailed case study coming soon...",
      published: true
    },
    {
      title: "FinTech Dashboard OS",
      slug: "fintech-os",
      category: "Web Application",
      summary: "A comprehensive internal operating system for a rapidly growing financial institution.",
      content: "Detailed case study coming soon...",
      published: true
    },
    {
      title: "Nexus Real Estate",
      slug: "nexus-real-estate",
      category: "Marketing",
      summary: "An immersive WebGL experience for a luxury real estate development firm in Dubai.",
      content: "Detailed case study coming soon...",
      published: true
    },
    {
      title: "Lumiere Fashion",
      slug: "lumiere-fashion",
      category: "Commerce",
      summary: "A modern, minimalist storefront for a boutique fashion brand.",
      content: "Detailed case study coming soon...",
      published: true
    },
    {
      title: "Healthcare Portal",
      slug: "healthcare-portal",
      category: "Web Application",
      summary: "A HIPAA-compliant patient and doctor portal with real-time messaging and appointment scheduling.",
      content: "Detailed case study coming soon...",
      published: true
    },
    {
      title: "SoriKyo Design System",
      slug: "sorikyo-design-system",
      category: "Design",
      summary: "The foundational design architecture powering all SoriKyo internal and external products.",
      content: "Detailed case study coming soon...",
      published: true
    }
  ];

  const { data, error } = await supabase
    .from('portfolio_cases')
    .upsert(cases, { onConflict: 'slug' });

  if (error) {
    console.error("Error seeding portfolio:", error);
  } else {
    console.log("Successfully seeded 6 portfolio cases.");
  }
}

seed();
