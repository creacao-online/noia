import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { getLoginUrl } from "@/const";
import { ArrowRight, Film, Globe, Users } from "lucide-react";

export default function Home() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Film className="w-8 h-8 text-accent" />
            <span className="text-xl font-bold text-foreground">Festival Cinema Global</span>
          </div>
          <nav className="hidden md:flex items-center gap-8">
            <a href="/catalogo" className="text-sm text-muted-foreground hover:text-foreground transition">
              Filmes
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Edições
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Universidades
            </a>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition">
              Sobre
            </a>
          </nav>
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{user?.name}</span>
                <Button variant="outline" size="sm">
                  Meu Perfil
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                onClick={() => (window.location.href = getLoginUrl())}
              >
                Entrar
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-accent/10 via-background to-background" />

        {/* Decorative elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

        {/* Content */}
        <div className="relative z-10 container text-center space-y-8 max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Festival Internacional de Cinema Universitário
          </h1>

          <p className="text-xl text-muted-foreground leading-relaxed">
            Conectando talentos emergentes do audiovisual de todo o mundo. Exiba sua obra, ganhe reconhecimento e faça parte de uma comunidade global de cineastas universitários.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 group"
            >
              Enviar Filme
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition" />
            </Button>
            <a href="/catalogo">
              <Button
                size="lg"
                variant="outline"
                className="border-border hover:bg-card"
              >
                Explorar Catálogo
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 pt-16 border-t border-border">
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">150+</div>
              <div className="text-sm text-muted-foreground">Universidades Parceiras</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">45</div>
              <div className="text-sm text-muted-foreground">Países Representados</div>
            </div>
            <div className="space-y-2">
              <div className="text-3xl font-bold text-accent">2000+</div>
              <div className="text-sm text-muted-foreground">Filmes Exibidos</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Editions Section */}
      <section className="py-20 border-t border-border">
        <div className="container space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold">Edições em Destaque</h2>
            <p className="text-muted-foreground max-w-2xl">
              Explore as edições históricas do festival e reviva os melhores momentos do audiovisual universitário.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { year: "2025", theme: "Vozes Emergentes", films: 450 },
              { year: "2024", theme: "Diversidade Global", films: 420 },
              { year: "2023", theme: "Inovação Técnica", films: 380 },
            ].map((edition) => (
              <div
                key={edition.year}
                className="group relative bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition cursor-pointer"
              >
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
                  <Film className="w-12 h-12 text-accent/50 group-hover:text-accent transition" />
                </div>
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-accent">{edition.year}</h3>
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {edition.films} filmes
                    </span>
                  </div>
                  <p className="text-muted-foreground">{edition.theme}</p>
                  <button className="text-accent text-sm font-medium hover:text-accent/80 transition flex items-center gap-2">
                    Ver Edição <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 border-t border-border bg-card/30">
        <div className="container space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl font-bold">Recursos Principais</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Tudo que você precisa para descobrir, compartilhar e celebrar o cinema universitário.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                icon: Film,
                title: "Catálogo Global",
                description: "Acesso a milhares de filmes de universidades em todo o mundo.",
              },
              {
                icon: Globe,
                title: "Rede Global",
                description: "Conecte-se com cineastas e instituições de 45+ países.",
              },
              {
                icon: Users,
                title: "Comunidade",
                description: "Participe de avaliações técnicas e discussões acadêmicas.",
              },
              {
                icon: ArrowRight,
                title: "Oportunidades",
                description: "Acesso a patrocínios, prêmios e oportunidades profissionais.",
              },
            ].map((feature, idx) => {
              const Icon = feature.icon;
              return (
                <div key={idx} className="space-y-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-border">
        <div className="container text-center space-y-8 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold">Pronto para Compartilhar Sua Obra?</h2>
          <p className="text-muted-foreground text-lg">
            Inscreva seu filme no Festival Internacional de Cinema Universitário e ganhe visibilidade global.
          </p>
          <a href="/catalogo">
            <Button
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 group"
            >
              Explorar Filmes
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition" />
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 py-12">
        <div className="container space-y-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <h3 className="font-semibold">Festival</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Sobre</a></li>
                <li><a href="#" className="hover:text-foreground transition">Edições</a></li>
                <li><a href="#" className="hover:text-foreground transition">Contato</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Comunidade</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Filmes</a></li>
                <li><a href="#" className="hover:text-foreground transition">Universidades</a></li>
                <li><a href="#" className="hover:text-foreground transition">Alumni</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Recursos</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Press Room</a></li>
                <li><a href="#" className="hover:text-foreground transition">Loja</a></li>
                <li><a href="#" className="hover:text-foreground transition">FAQ</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h3 className="font-semibold">Legal</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Privacidade</a></li>
                <li><a href="#" className="hover:text-foreground transition">Termos</a></li>
                <li><a href="#" className="hover:text-foreground transition">Cookies</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 Festival Internacional de Cinema Universitário. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
