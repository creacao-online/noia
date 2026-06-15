import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Film, Download, Trophy, ArrowLeft } from "lucide-react";

export default function Editions() {
  const [, params] = useRoute("/edicoes/:year");
  const [, navigate] = useLocation();
  const year = params?.year ? parseInt(params.year) : null;

  // Fetch editions list
  const { data: editions = [] } = trpc.editions.list.useQuery({ limit: 50 });

  // Fetch specific edition if year is provided
  const { data: edition } = trpc.editions.getByYear.useQuery(year || 0, {
    enabled: !!year,
  });

  // Fetch films for this edition
  const { data: films = [] } = trpc.films.list.useQuery({
    editionId: edition?.id,
    limit: 100,
  }, {
    enabled: !!edition,
  });

  if (year && !edition) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Edição não encontrada</h1>
          <Button onClick={() => navigate("/edicoes")} variant="outline">
            Voltar às Edições
          </Button>
        </div>
      </div>
    );
  }

  // Detail view
  if (year && edition) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
          <div className="container flex items-center justify-between h-16">
            <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition">
              <Film className="w-8 h-8 text-accent" />
              <span className="text-xl font-bold text-foreground hidden sm:inline">Festival Cinema Global</span>
            </button>
            <button onClick={() => navigate("/edicoes")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Voltar</span>
            </button>
          </div>
        </header>

        <main className="pt-24 pb-16">
          <div className="container space-y-12">
            {/* Edition Header */}
            <div className="space-y-6">
              <div className="space-y-2">
                <h1 className="text-5xl font-bold text-accent">{edition.year}</h1>
                <h2 className="text-3xl font-semibold">{edition.theme}</h2>
              </div>

              {/* Trailer */}
              {edition.trailerUrl && (
                <div className="aspect-video rounded-lg overflow-hidden border border-border">
                  <iframe
                    src={edition.trailerUrl}
                    className="w-full h-full"
                    allowFullScreen
                    allow="autoplay; encrypted-media"
                  />
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap gap-4">
                {edition.catalogPdfUrl && (
                  <Button
                    className="bg-accent text-accent-foreground hover:bg-accent/90 group"
                    onClick={() => edition.catalogPdfUrl && window.open(edition.catalogPdfUrl, "_blank")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Catálogo
                  </Button>
                )}
              </div>
            </div>

            {/* Films Grid */}
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold mb-2">Filmes ({films.length})</h3>
                <p className="text-muted-foreground">Todos os filmes exibidos nesta edição</p>
              </div>

              {films.length === 0 ? (
                <div className="text-center py-12">
                  <Film className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">Nenhum filme disponível para esta edição</p>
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
                        <h4 className="font-semibold text-sm line-clamp-2 group-hover:text-accent transition">{film.title}</h4>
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
            <h1 className="text-4xl font-bold">Edições Históricas</h1>
            <p className="text-muted-foreground max-w-2xl">
              Explore todas as edições do Festival Internacional de Cinema Universitário e reviva os melhores momentos.
            </p>
          </div>

          {editions.length === 0 ? (
            <div className="text-center py-12">
              <Trophy className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
              <p className="text-muted-foreground">Nenhuma edição disponível</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {editions.map((ed) => (
                <button
                  key={ed.id}
                  onClick={() => navigate(`/edicoes/${ed.year}`)}
                  className="group bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition cursor-pointer text-left"
                >
                  <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-6xl font-bold text-accent mb-2">{ed.year}</div>
                      <Trophy className="w-12 h-12 text-accent/50 mx-auto" />
                    </div>
                  </div>
                  <div className="p-6 space-y-3">
                    <h3 className="text-2xl font-bold group-hover:text-accent transition">{ed.theme}</h3>
                    <p className="text-sm text-muted-foreground">Clique para explorar todos os filmes desta edição</p>
                    <div className="flex items-center gap-2 text-accent text-sm font-medium group-hover:gap-3 transition">
                      Ver Edição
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
