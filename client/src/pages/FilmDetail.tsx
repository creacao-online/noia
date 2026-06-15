import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { Film, Heart, Share2, ArrowLeft, Star } from "lucide-react";

export default function FilmDetail() {
  const [, params] = useRoute("/filme/:id");
  const [, navigate] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const filmId = params?.id ? parseInt(params.id) : 0;

  const [rating, setRating] = useState<{ light: number; sound: number; editing: number } | null>(null);
  const [isFav, setIsFav] = useState(false);
  const [showRatingForm, setShowRatingForm] = useState(false);

  // Fetch film details
  const { data: film, isLoading: filmLoading } = trpc.films.getById.useQuery(filmId, {
    enabled: filmId > 0,
  });

  // Fetch ratings
  const { data: ratings = [] } = trpc.films.getRatings.useQuery(filmId, {
    enabled: filmId > 0,
  });

  // Fetch user rating
  const { data: userRating } = trpc.films.getUserRating.useQuery(filmId, {
    enabled: isAuthenticated && filmId > 0,
  });

  // Check if favorited
  const { data: isFavorited } = trpc.films.isFavorited.useQuery(filmId, {
    enabled: isAuthenticated && filmId > 0,
  });

  if (filmLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <Film className="w-16 h-16 text-muted-foreground mx-auto animate-pulse" />
          <p className="text-muted-foreground">Carregando filme...</p>
        </div>
      </div>
    );
  }

  if (!film) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Filme não encontrado</h1>
          <Button onClick={() => navigate("/catalogo")} variant="outline">
            Voltar ao Catálogo
          </Button>
        </div>
      </div>
    );
  }

  const avgRating = ratings.length > 0
    ? (ratings.reduce((sum, r) => sum + (r.overallRating || 0), 0) / ratings.length).toFixed(1)
    : null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <button onClick={() => navigate("/")} className="flex items-center gap-2 hover:opacity-80 transition">
            <Film className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold text-foreground hidden sm:inline">Festival Cinema Global</span>
          </button>
          <button onClick={() => navigate("/catalogo")} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
            <ArrowLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Voltar</span>
          </button>
        </div>
      </header>

      <main className="pt-24 pb-16">
        <div className="container space-y-8">
          {/* Player Section */}
          <div className="space-y-4">
            <div className="aspect-video bg-muted rounded-lg overflow-hidden border border-border">
              {film.videoUrl ? (
                <iframe
                  src={film.videoUrl}
                  className="w-full h-full"
                  allowFullScreen
                  allow="autoplay; encrypted-media"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent/5">
                  <Film className="w-16 h-16 text-accent/50" />
                </div>
              )}
            </div>

            {/* Film Info */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <div>
                  <h1 className="text-4xl font-bold mb-2">{film.title}</h1>
                  <p className="text-muted-foreground text-lg">Diretor: {film.director}</p>
                </div>

                {/* Metadata */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-xs text-muted-foreground mb-1">País</p>
                    <p className="font-semibold">{film.country}</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-xs text-muted-foreground mb-1">Idioma</p>
                    <p className="font-semibold">{film.language}</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-xs text-muted-foreground mb-1">Duração</p>
                    <p className="font-semibold">{film.duration ? `${Math.floor(film.duration / 60)}m` : "N/A"}</p>
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <p className="text-xs text-muted-foreground mb-1">Avaliações</p>
                    <p className="font-semibold">{ratings.length}</p>
                  </div>
                </div>

                {/* Synopsis */}
                {film.synopsis && (
                  <div>
                    <h2 className="text-xl font-semibold mb-3">Sinopse</h2>
                    <p className="text-muted-foreground leading-relaxed">{film.synopsis}</p>
                  </div>
                )}

                {/* Ratings Section */}
                <div>
                  <h2 className="text-xl font-semibold mb-4">Avaliações Técnicas</h2>
                  {ratings.length > 0 ? (
                    <div className="space-y-3">
                      {ratings.slice(0, 5).map((r, idx) => (
                        <div key={idx} className="bg-card border border-border rounded-lg p-4">
                          <div className="flex gap-4">
                            <div className="flex-1">
                              <div className="flex gap-2 mb-2">
                                {r.lightRating && (
                                  <span className="text-xs bg-muted px-2 py-1 rounded">Luz: {r.lightRating}/5</span>
                                )}
                                {r.soundRating && (
                                  <span className="text-xs bg-muted px-2 py-1 rounded">Som: {r.soundRating}/5</span>
                                )}
                                {r.editingRating && (
                                  <span className="text-xs bg-muted px-2 py-1 rounded">Edição: {r.editingRating}/5</span>
                                )}
                              </div>
                              {r.comment && <p className="text-sm text-muted-foreground">{r.comment}</p>}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Nenhuma avaliação ainda. Seja o primeiro a avaliar!</p>
                  )}
                </div>
              </div>

              {/* Sidebar Actions */}
              <div className="space-y-4">
                {/* Average Rating */}
                {avgRating && (
                  <div className="bg-card border border-border rounded-lg p-6 text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Star className="w-5 h-5 text-accent fill-accent" />
                      <span className="text-3xl font-bold text-accent">{avgRating}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">Avaliação média</p>
                  </div>
                )}

                {/* Action Buttons */}
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <Button
                      size="lg"
                      className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                      onClick={() => setShowRatingForm(!showRatingForm)}
                    >
                      Avaliar Filme
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full"
                      onClick={() => setIsFav(!isFav)}
                    >
                      <Heart className={`w-4 h-4 mr-2 ${isFav ? "fill-current text-accent" : ""}`} />
                      {isFav ? "Favorito" : "Adicionar aos Favoritos"}
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        const url = window.location.href;
                        if (navigator.share) {
                          navigator.share({
                            title: film.title,
                            text: `Confira este filme: ${film.title}`,
                            url,
                          });
                        } else {
                          navigator.clipboard.writeText(url);
                          alert("Link copiado!");
                        }
                      }}
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Compartilhar
                    </Button>
                  </div>
                ) : (
                  <Button
                    size="lg"
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={() => (window.location.href = getLoginUrl())}
                  >
                    Entrar para Avaliar
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
