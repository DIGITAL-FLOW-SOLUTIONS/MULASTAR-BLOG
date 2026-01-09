import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { ArticleCard } from "@/components/ArticleCard";
import { Skeleton } from "@/components/ui/skeleton";
import type { Article } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { Headphones, Users, MessageSquare } from "lucide-react";
import posterImage from "@assets/mulastar15_1767512899367.jpeg";

export default function HomePage() {
  const { data: articles, isLoading } = useQuery<Article[]>({
    queryKey: ["/api/articles"],
  });

  // Update page title and meta tags
  useEffect(() => {
    document.title =
      "MULASTAR AGENCIES - Leading Online Earning Platform 2026";

    // Update meta keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.setAttribute(
        "content",
        "MULASTAR AGENCIES, mulastaragencies.co.ke, online earning 2026, make money online Kenya, digital side hustle, earn from home Africa",
      );
    }
  }, []);

  // Add Organization Schema to homepage
  useEffect(() => {
    const schema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "MULASTAR Agencies",
      url: "https://mulastaragencies.co.ke",
      logo: `${window.location.origin}/favicon.png`,
      description:
        "Earn money online with MULASTAR. Multiple earning opportunities through surveys, videos, games, and affiliate programs.",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "Customer Service",
        telephone: "+254756349511",
        availableLanguage: "English",
      },
      sameAs: [
        "https://api.whatsapp.com/send?phone=254756349511&text=Im+interested+to+join+Mulastar.+Kindly+guide+me",
      ],
    };

    const targetScript =
      document.getElementById("org-schema") || document.createElement("script");
    if (!targetScript.id) {
      targetScript.id = "org-schema";
      targetScript.setAttribute("type", "application/ld+json");
      document.head.appendChild(targetScript);
    }
    targetScript.textContent = JSON.stringify(schema);
  }, []);

  return (
    <div className="min-h-screen">
      <section
        className="relative bg-cover bg-center py-16 md:py-24 overflow-hidden"
        style={{ backgroundImage: `url(${posterImage})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="text-accent">MULASTAR AGENCIES</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              ​🏛️ Registered and Verified Across Multiple Countries ​MULASTAR
              operates under officially registered business entities in several
              African nations. The platform has submitted and received business
              name certificates
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://mulastar.com/register.php?ref=Abbiekhan254"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-hero-create-account"
              >
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-8 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg hover:shadow-xl">
                  Get Started Now
                </button>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=254756349511&text=I'm+interested+to+join+Mulastar.+Kindly+guide+me"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-hero-contact"
              >
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-8 border border-white bg-white/10 hover:bg-white/20 text-white transition-colors backdrop-blur-sm">
                  Contact Us on WhatsApp
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20 bg-background" id="articles">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Mulastar Agencies Articles</h2>
            <p className="text-lg text-muted-foreground">Mulastar is your gateway to online earning, offering multiple ways to make money from your smartphone or computer. Users can start with a free spin for instant rewards, try the Bet Spin to win up to 10× their stake, or watch Facebook reels and Instagram reels blogs and get paid for trending articles. You can also earn by viewing TikTok and YouTube videos, clicking short ads, playing online games, or watching Instagram and Facebook reels.  Discover our official summaries.</p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="aspect-video w-full" />
                  <div className="p-6 space-y-4">
                    <Skeleton className="h-4 w-24" />
                    <Skeleton className="h-6 w-full" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </Card>
              ))}
            </div>
          ) : articles && articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...articles]
                .sort((a, b) => Number(b.id) - Number(a.id))
                .map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No articles found. Check back soon!
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="py-16 md:py-20 bg-gradient-to-br from-primary/5 to-secondary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Ready to Start Earning?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Join thousands of people across Africa who are earning money
              online with MULASTAR. Multiple earning methods, instant
              withdrawals, and 24/7 customer support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="https://mulastar.com/register.php?ref=Abbiekhan254"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-cta-create-account"
              >
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-12 px-10 bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:scale-105">
                  Create Your Account Today
                </button>
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=254756349511&text=Hello+I+want+to+know+more+about+Mulastar"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="button-cta-whatsapp"
              >
                <button className="inline-flex items-center justify-center rounded-md text-sm font-medium h-12 px-10 border border-primary text-primary hover:bg-primary/5 transition-all shadow-md hover:shadow-lg hover:scale-105 gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Whatsapp Us
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
