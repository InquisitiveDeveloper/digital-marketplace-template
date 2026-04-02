import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Search, Star, Download, TrendingUp, Sparkles, ArrowRight, BookOpen, Code2, Palette, Video } from "lucide-react";

const categories = [
  { icon: Code2, label: "UI Kits", count: "2.4k" },
  { icon: BookOpen, label: "eBooks", count: "1.8k" },
  { icon: Video, label: "Courses", count: "960" },
  { icon: Palette, label: "Templates", count: "3.1k" },
];

const featured = [
  {
    id: "1", title: "Next.js 15 Full-Stack Starter", creator: "webcraft.dev",
    price: 49, rating: 4.9, reviews: 348, downloads: 2100,
    category: "UI Kit", badge: "Bestseller",
    tags: ["Next.js", "TypeScript", "Tailwind"],
  },
  {
    id: "2", title: "The Complete Tailwind CSS 4 Guide", creator: "cssmaster",
    price: 29, rating: 4.8, reviews: 215, downloads: 1400,
    category: "eBook", badge: "New",
    tags: ["Tailwind CSS", "CSS", "Design"],
  },
  {
    id: "3", title: "SaaS Dashboard UI Kit — 60 Components", creator: "uiforge",
    price: 79, rating: 4.9, reviews: 512, downloads: 3200,
    category: "UI Kit", badge: "Top Rated",
    tags: ["React", "Figma", "shadcn/ui"],
  },
  {
    id: "4", title: "Build a SaaS from Scratch", creator: "indie.builder",
    price: 99, rating: 4.7, reviews: 189, downloads: 870,
    category: "Course", badge: null,
    tags: ["Business", "Development", "Launch"],
  },
  {
    id: "5", title: "Minimalist Portfolio Template", creator: "designcraft",
    price: 19, rating: 4.8, reviews: 94, downloads: 620,
    category: "Template", badge: null,
    tags: ["Next.js", "Portfolio", "Minimal"],
  },
  {
    id: "6", title: "E-Commerce Starter — Stripe + Next.js", creator: "shopify.dev",
    price: 59, rating: 4.9, reviews: 276, downloads: 1750,
    category: "UI Kit", badge: "Trending",
    tags: ["E-Commerce", "Stripe", "TypeScript"],
  },
];

const creators = [
  { handle: "webcraft.dev", sales: "12.4k", followers: "8.2k", rating: 4.9 },
  { handle: "uiforge", sales: "9.8k", followers: "6.1k", rating: 4.8 },
  { handle: "cssmaster", sales: "7.2k", followers: "5.4k", rating: 4.9 },
];

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <div className="h-7 w-7 rounded-md bg-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-bold">Gumcraft</span>
          </Link>
          <div className="flex-1 relative max-w-lg mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 h-8 text-sm" placeholder="Search templates, UI kits, courses..." />
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Button variant="ghost" size="sm">Browse</Button>
            <Button variant="ghost" size="sm">Sell</Button>
            <Button size="sm">Sign in</Button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 border-b">
          <div className="max-w-5xl mx-auto px-4 py-16 text-center space-y-6">
            <Badge variant="secondary" className="gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" /> 50,000+ creators selling on Gumcraft
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
              The marketplace for<br />
              <span className="text-primary">digital creators</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Discover and sell UI kits, templates, ebooks, and courses.
              Instant delivery, no middlemen.
            </p>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Button size="lg" className="gap-2">Browse products <ArrowRight className="h-4 w-4" /></Button>
              <Button size="lg" variant="outline">Start selling free</Button>
            </div>
            <div className="flex items-center justify-center gap-8 text-sm text-muted-foreground pt-2">
              {[["8,400+", "Products"], ["50k+", "Creators"], ["180k+", "Customers"]].map(([val, label]) => (
                <div key={label} className="text-center">
                  <p className="font-bold text-foreground text-lg">{val}</p>
                  <p className="text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Browse by category</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.label}
                href="#"
                className="group flex items-center gap-3 rounded-xl border p-4 hover:border-primary/50 hover:bg-primary/5 transition-all"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <cat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm">{cat.label}</p>
                  <p className="text-xs text-muted-foreground">{cat.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured products */}
        <section className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Featured products</h2>
            <Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-3.5 w-3.5" /></Button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((product) => (
              <Card key={product.id} className="group hover:shadow-md transition-shadow overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-amber-100 to-orange-100 relative flex items-center justify-center">
                  <Code2 className="h-10 w-10 text-primary/40" />
                  {product.badge && (
                    <Badge className="absolute top-3 left-3 text-xs">{product.badge}</Badge>
                  )}
                  <Badge variant="secondary" className="absolute top-3 right-3 text-xs">{product.category}</Badge>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors">
                      {product.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">by {product.creator}</p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {product.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs py-0">{tag}</Badge>
                    ))}
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <p className="font-bold text-lg">${product.price}</p>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-primary text-primary" /> {product.rating}
                        </span>
                        <span>({product.reviews})</span>
                        <span className="flex items-center gap-0.5">
                          <Download className="h-3 w-3" /> {product.downloads.toLocaleString()}
                        </span>
                      </div>
                    </div>
                    <Button size="sm">Buy now</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Top creators */}
        <section className="max-w-7xl mx-auto px-4 py-10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Top creators</h2>
            <Button variant="ghost" size="sm" className="gap-1">View all <ArrowRight className="h-3.5 w-3.5" /></Button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {creators.map((creator) => (
              <div key={creator.handle} className="flex items-center gap-4 p-4 rounded-xl border hover:border-primary/40 hover:shadow-sm transition-all">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-amber-300 to-orange-400 flex items-center justify-center font-bold text-white shrink-0">
                  {creator.handle[0].toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-sm truncate">@{creator.handle}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{creator.sales} sales</span>
                    <span>·</span>
                    <span className="flex items-center gap-0.5"><Star className="h-3 w-3 fill-primary text-primary" />{creator.rating}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="shrink-0">Follow</Button>
              </div>
            ))}
          </div>
        </section>

        {/* Sell CTA */}
        <section className="bg-primary text-primary-foreground py-16 mt-8">
          <div className="max-w-3xl mx-auto px-4 text-center space-y-4">
            <h2 className="text-3xl font-bold">Start selling your work today</h2>
            <p className="text-primary-foreground/80">
              Set up your store in minutes. Keep 92% of every sale. No monthly fees.
            </p>
            <Button size="lg" variant="secondary" className="gap-2">
              Create your store <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded bg-primary flex items-center justify-center">
              <Sparkles className="h-3 w-3 text-primary-foreground" />
            </div>
            <span className="font-bold text-foreground">Gumcraft</span>
          </div>
          <p>Built with Next.js 15 · Tailwind CSS 4 · shadcn/ui</p>
          <div className="flex gap-4">
            {["Privacy", "Terms", "Help"].map((l) => (
              <Link key={l} href="#" className="hover:text-foreground transition-colors">{l}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
