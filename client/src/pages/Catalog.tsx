import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Film, Search, Filter } from "lucide-react";
import { useLocation } from "wouter";

export default function Catalog() {
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [country, setCountry] = useState<string | undefined>();
  const [language, setLanguage] = useState<string | undefined>();
  const [editionId, setEditionId] = useState<number | undefined>();

  // Fetch films with filters
  const { data: films = [], isLoading: filmsLoading } = trpc.films.list.useQuery({
    search: search || undefined,
    country: country || undefined,
    language: language || undefined,
    editionId: editionId || undefined,
    limit: 50,
  });

  // Fetch editions for filter
  const { data: editions = [] } = trpc.editions.list.useQuery({ limit: 10 });

  // Extract unique countries and languages from films
  const countries = useMemo(() => {
    const unique = new Set(films.map(f => f.country));
    return Array.from(unique).sort();
  }, [films]);

  const languages = useMemo(() => {
    const unique = new Set(films.map(f => f.language));
    return Array.from(unique).sort();
  }, [films]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition">
            <Film className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold text-foreground">Festival Cinema Global</span>
          </button>
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Filmes
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Edições
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Universidades
            </a>
          </nav>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container space-y-8">
          {/* Title */}
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Catálogo de Filmes</h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore filmes de universidades de todo o mundo. Use os filtros para encontrar exatamente o que procura.
            </p>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-lg p-6 space-y-4">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-5 h-5 text-accent" />
              <h2 className="font-semibold">Filtros Avançados</h2>
            </div>

            <div className="grid md:grid-cols-5 gap-4">
              {/* Search */}
              <div className="md:col-span-2">
                <label className="text-sm text-muted-foreground mb-2 block">Buscar por título</label>
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Digite o título do filme..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Country */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">País</label>
                <Select value={country || ""} onValueChange={(v) => setCountry(v || undefined)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos</SelectItem>
                    {countries.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Language */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Idioma</label>
                <Select value={language || ""} onValueChange={(v) => setLanguage(v || undefined)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todos" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todos</SelectItem>
                    {languages.map((l) => (
                      <SelectItem key={l} value={l}>
                        {l}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Edition */}
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">Edição</label>
                <Select value={editionId?.toString() || ""} onValueChange={(v) => setEditionId(v ? parseInt(v) : undefined)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Todas" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Todas</SelectItem>
                    {editions.map((e) => (
                      <SelectItem key={e.id} value={e.id.toString()}>
                        {e.year}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* Films Grid */}
          {filmsLoading ? (
            <div className="grid md:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="bg-card border border-border rounded-lg overflow-hidden animate-pulse">
                  <div className="aspect-video bg-muted" />
                  <div className="p-4 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : films.length === 0 ? (
            <div className="text-center py-16">
              <Film className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-semibold text-muted-foreground">Nenhum filme encontrado</h3>
              <p className="text-sm text-muted-foreground mt-2">Tente ajustar seus filtros</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-4 gap-6">
              {films.map((film) => (
                <button
                  key={film.id}
                  onClick={() => navigate(`/filme/${film.id}`)}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition cursor-pointer"
                >
                  <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center overflow-hidden">
                    {film.thumbnail ? (
                      <img src={film.thumbnail} alt={film.title} className="w-full h-full object-cover group-hover:scale-105 transition" />
                    ) : (
                      <Film className="w-12 h-12 text-accent/50 group-hover:text-accent transition" />
                    )}
                  </div>
                  <div className="p-4 space-y-2">
                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition">{film.title}</h3>
                    <p className="text-xs text-muted-foreground">{film.director}</p>
                    <div className="flex flex-wrap gap-1">
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">{film.language}</span>
                      <span className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded">{film.country}</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
