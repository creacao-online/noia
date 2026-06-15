import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Film, Globe, ArrowLeft, MapPin } from "lucide-react";

export default function Universities() {
  const [, params] = useRoute("/universidades/:id");
  const [, navigate] = useLocation();
  const universityId = params?.id ? parseInt(params.id) : null;

  // Fetch universities list
  const { data: universities = [] } = trpc.universities.list.useQuery({ limit: 200 });

  // Fetch specific university if id is provided
  const { data: university } = trpc.universities.getById.useQuery(universityId || 0, {
    enabled: !!universityId,
  });

  // Fetch films from this university
  const { data: films = [] } = trpc.films.list.useQuery({
    universityId: university?.id,
    limit: 100,
  }, {
    enabled: !!university,
  });

  if (universityId && !university) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Universidade não encontrada</h1>
          <Button onClick={() => navigate("/universidades")} variant="outline">
            Voltar às Universidades
          </Button>
        </div>
      </div>
    );
  }

  // Detail view
  if (universityId && university) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container flex items-center justify-between h-16">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition">
              <Film className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold text-foreground hidden sm:inline">Festival Cinema Global</span>
            </button>
            <button onClick={() => navigate("/universidades")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Voltar</span>
            </button>
          </div>
        </header>

        <main className="pt-24 pb-16">
          <div className="container space-y-12">
            {/* University Header */}
            <div className="space-y-6">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold">{university.name}</h1>
                <div className="flex flex-wrap gap-4 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span>{university.city}, {university.country}</span>
                  </div>
                  {university.department && (
                    <div className="flex items-center gap-2">
                      <Film className="w-5 h-5 text-accent" />
                      <span>{university.department}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* University Info Grid */}
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">País</p>
                  <p className="font-semibold text-lg">{university.country}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Cidade</p>
                  <p className="font-semibold text-lg">{university.city}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <p className="text-xs text-muted-foreground mb-1">Filmes Enviados</p>
                  <p className="font-semibold text-lg">{films.length}</p>
                </div>
              </div>

              {/* Links */}
              {university.website && (
                <Button
                  variant="outline"
                  onClick={() => university.website && window.open(university.website, "_blank")}
                  className="w-full"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Visitar Website
                </Button>
              )}
            </div>

            {/* Films Grid */}
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Filmes Enviados ({films.length})</h2>
                <p className="text-muted-foreground">Todos os filmes desta universidade no festival</p>
              </div>

              {films.length === 0 ? (
                <div className="text-center py-12">
                  <Film className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">Nenhum filme disponível desta universidade</p>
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
                          <Film className="w-12 h-12 text-accent/50" />
                        )}
                      </div>
                      <div className="p-4 space-y-2">
                        <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition">{film.title}</h3>
                        <p className="text-xs text-muted-foreground">{film.director}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    );
  }

  // List view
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
            <a href="/catalogo" className="text-sm text-muted-foreground hover:text-foreground transition">
              Filmes
            </a>
            <a href="/edicoes" className="text-sm text-muted-foreground hover:text-foreground transition">
              Edições
            </a>
            <a href="/universidades" className="text-sm text-muted-foreground hover:text-foreground transition">
              Universidades
            </a>
          </nav>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold">Universidades Parceiras</h1>
            <p className="text-muted-foreground max-w-2xl">
              Conheça as instituições de todo o mundo que participam do Festival Internacional de Cinema Universitário.
            </p>
          </div>

          {universities.length === 0 ? (
            <div className="text-center py-12">
              <Globe className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Nenhuma universidade disponível</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {universities.map((uni) => (
                <button
                  key={uni.id}
                  onClick={() => navigate(`/universidades/${uni.id}`)}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition cursor-pointer text-left"
                >
                  <div className="aspect-square bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <Globe className="w-16 h-16 text-accent/50 group-hover:text-accent transition" />
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-accent transition">{uni.name}</h3>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {uni.city}, {uni.country}
                      </p>
                      {uni.department && (
                        <p className="text-xs">{uni.department}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-accent text-sm font-medium group-hover:gap-3 transition">
                      Ver Perfil
                      <span>→</span>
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
