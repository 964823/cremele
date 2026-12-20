"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Heart,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { CremeleLogo } from "@/components/cremele/cremele-logo";
import {
  type CategoryId,
  formatBRL,
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuItem,
} from "@/lib/data/menu";
import { cn } from "@/lib/utils";

interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export function StorefrontClient() {
  const [activeCategory, setActiveCategory] = useState<CategoryId | "todos">(
    "mais-pedidos",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [cart, setCart] = useState<Record<string, CartEntry>>({});
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAddressOpen, setIsAddressOpen] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [addressDraft, setAddressDraft] = useState("");

  const totalItems = useMemo(
    () => Object.values(cart).reduce((sum, entry) => sum + entry.quantity, 0),
    [cart],
  );

  const subtotal = useMemo(
    () =>
      Object.values(cart).reduce(
        (sum, entry) => sum + entry.item.price * entry.quantity,
        0,
      ),
    [cart],
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        activeCategory === "todos" ||
        item.categories.includes(activeCategory);
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const sectionHeading = useMemo(() => {
    if (searchQuery.trim()) {
      return `Resultados para "${searchQuery.trim()}"`;
    }
    if (activeCategory === "todos") {
      return "Todos os pratos da Cremelê";
    }
    if (activeCategory === "mais-pedidos") {
      return "Mais pedidos na Cremelê";
    }
    const found = MENU_CATEGORIES.find((cat) => cat.id === activeCategory);
    return found ? `${found.label} na Cremelê` : "Mais pedidos na Cremelê";
  }, [activeCategory, searchQuery]);

  function addToCart(item: MenuItem) {
    setCart((prev) => {
      const existing = prev[item.id];
      return {
        ...prev,
        [item.id]: {
          item,
          quantity: existing ? existing.quantity + 1 : 1,
        },
      };
    });
  }

  function updateQuantity(itemId: string, delta: number) {
    setCart((prev) => {
      const existing = prev[itemId];
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) {
        const rest = { ...prev };
        delete rest[itemId];
        return rest;
      }
      return {
        ...prev,
        [itemId]: { ...existing, quantity: nextQty },
      };
    });
  }

  function scrollToSection(id: string) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function handleSaveAddress(e: React.FormEvent) {
    e.preventDefault();
    setDeliveryAddress(addressDraft.trim());
    setIsAddressOpen(false);
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#241418]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#EFE7DE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Página inicial Cremelê"
          >
            <CremeleLogo variant="light" className="h-11" />
          </Link>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm"
          >
            <button
              type="button"
              onClick={() => {
                setActiveCategory("mais-pedidos");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="font-bold text-[#241418] hover:text-[#630D26] transition"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("todos");
                scrollToSection("cardapio");
              }}
              className="font-medium text-[#5A4C4F] hover:text-[#630D26] transition"
            >
              Cardápio
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveCategory("combos");
                scrollToSection("cardapio");
              }}
              className="font-medium text-[#5A4C4F] hover:text-[#630D26] transition"
            >
              Combos
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("sobre-nos")}
              className="font-medium text-[#5A4C4F] hover:text-[#630D26] transition"
            >
              Sobre nós
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <label className="relative flex items-center bg-[#FAF6F0] border border-[#EDE3D8] rounded-full px-3.5 py-2 w-40 sm:w-60 focus-within:border-[#630D26]/40 transition">
              <Search className="h-4 w-4 text-[#8C7B7E] shrink-0 mr-2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar no cardápio"
                aria-label="Buscar no cardápio"
                className="w-full bg-transparent text-xs sm:text-sm text-[#241418] placeholder:text-[#8C7B7E] focus:outline-none"
              />
            </label>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Abrir sacola com ${totalItems} itens`}
              className="bg-[#630D26] hover:bg-[#520A1F] text-white rounded-xl h-10 px-3 flex items-center gap-2.5 shadow-sm transition shrink-0"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="bg-[#F79400] text-[#241418] font-extrabold text-xs min-w-6 h-6 px-1.5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Sub-header endereço + status */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <span className="block text-[10px] font-bold tracking-[0.12em] uppercase text-[#8C7B7E]">
              Entregar em
            </span>
            <button
              type="button"
              onClick={() => {
                setAddressDraft(deliveryAddress);
                setIsAddressOpen(true);
              }}
              className="mt-0.5 inline-flex items-center gap-1.5 text-sm font-bold text-[#241418] hover:text-[#630D26] transition"
            >
              <MapPin className="h-4 w-4 text-[#630D26] shrink-0" />
              <span>
                {deliveryAddress || "Informe seu endereço para ver a entrega"}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-[#786B6E]" />
            </button>
          </div>

          <div className="inline-flex items-center gap-2 text-xs text-[#6B5D60]">
            <span
              className="h-2 w-2 rounded-full bg-emerald-500 shrink-0"
              aria-hidden="true"
            />
            <span>Aberto hoje • Consulte o horário de funcionamento</span>
          </div>
        </div>

        {/* Hero Banner */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#630D26] rounded-[24px] p-6 sm:p-10 lg:px-12 lg:py-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-lg">
            <div className="lg:col-span-6 space-y-5">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.14em] uppercase text-[#F79400]">
                O sabor que abraça
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-white leading-[1.12] tracking-tight">
                Seu momento merece uma massa Cremelê.
              </h1>
              <p className="text-sm sm:text-base text-white/80 max-w-md leading-relaxed">
                Massas cremosas e molhos especiais, preparados com carinho para
                você.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategory("todos");
                    scrollToSection("cardapio");
                  }}
                  className="bg-[#F79400] hover:bg-[#E08600] text-[#241418] font-bold text-sm px-6 py-3 rounded-full inline-flex items-center gap-2 shadow-md transition"
                >
                  <span>Explorar cardápio</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#4A081B] shadow-2xl ring-1 ring-white/10">
                <Image
                  src="/images/fettuccine-cremele.jpg"
                  alt="Fettuccine Cremelê servido em molho cremoso especial"
                  fill
                  preload
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Seção de Categorias */}
        <section
          id="cardapio"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 scroll-mt-24"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="text-2xl font-extrabold text-[#241418] tracking-tight">
                Escolha seu próximo favorito
              </h2>
              <p className="text-sm text-[#786B6E] mt-1">
                Feita na hora, com aquele toque especial da Cremelê.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveCategory("todos")}
              className="text-sm font-bold text-[#F79400] hover:text-[#D98200] inline-flex items-center gap-1 self-start sm:self-auto transition"
            >
              <span>Ver todas as categorias</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Categorias do cardápio"
            className="flex flex-wrap items-center gap-2.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={cn(
                    "px-5 py-2.5 rounded-xl text-sm transition",
                    isActive
                      ? "bg-[#630D26] text-white font-semibold shadow-sm"
                      : "bg-white text-[#241418] font-medium border border-[#EDE3D8] hover:border-[#630D26]/40",
                  )}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Seção de Pratos / Cards */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h3 className="text-xl font-extrabold text-[#241418] tracking-tight">
              {sectionHeading}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("todos");
              }}
              className="text-sm font-bold text-[#F79400] hover:text-[#D98200] inline-flex items-center gap-1 shrink-0 transition"
            >
              <span>Confira todos os pratos</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {filteredItems.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#EFE7DE] p-10 text-center">
              <p className="text-base font-bold text-[#241418]">
                Nenhum prato encontrado
              </p>
              <p className="text-sm text-[#786B6E] mt-1">
                Tente buscar por outro termo ou limpar os filtros.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("mais-pedidos");
                }}
                className="mt-4 bg-[#630D26] text-white text-sm font-semibold px-5 py-2 rounded-full hover:bg-[#520A1F] transition"
              >
                Voltar aos mais pedidos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const qtyInCart = cart[item.id]?.quantity ?? 0;
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#EFE7DE] p-4 shadow-[0_2px_14px_rgba(36,20,24,0.04)] hover:shadow-[0_10px_28px_rgba(99,13,38,0.08)] transition flex flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#F5EFE8] mb-4">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition duration-300 hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <h4 className="text-lg font-extrabold text-[#241418] leading-snug">
                        {item.name}
                      </h4>
                      {item.badge && (
                        <span className="text-[10px] font-extrabold tracking-[0.08em] uppercase text-[#F79400] shrink-0 pt-1">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <p className="text-xs sm:text-sm text-[#786B6E] leading-relaxed mb-4 flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center gap-3 pt-1">
                      <span className="text-lg font-extrabold text-[#241418] tabular-nums">
                        {formatBRL(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="bg-[#F79400] hover:bg-[#E08600] text-[#241418] font-bold text-xs px-4 py-2 rounded-full inline-flex items-center gap-1.5 shadow-sm transition"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>
                          {qtyInCart > 0
                            ? `Adicionar (${qtyInCart})`
                            : "Adicionar"}
                        </span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer id="sobre-nos" className="w-full bg-[#630D26] text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <CremeleLogo variant="dark" className="h-10" />
          <p className="text-xs sm:text-sm text-white/90 inline-flex items-center gap-1.5">
            <span>Feito com carinho. Bom apetite!</span>
            <Heart className="h-3.5 w-3.5 text-[#F79400] fill-[#F79400]" />
          </p>
        </div>
      </footer>

      {/* Modal de Endereço de Entrega */}
      {isAddressOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="address-modal-title"
        >
          <div className="bg-white rounded-2xl border border-[#EFE7DE] w-full max-w-md p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2
                id="address-modal-title"
                className="text-lg font-extrabold text-[#241418]"
              >
                Endereço de entrega
              </h2>
              <button
                type="button"
                onClick={() => setIsAddressOpen(false)}
                aria-label="Fechar janela de endereço"
                className="p-1.5 rounded-lg text-[#786B6E] hover:bg-[#FAF6F0]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveAddress} className="space-y-4">
              <div>
                <label
                  htmlFor="delivery-address-input"
                  className="block text-xs font-bold text-[#5A4C4F] mb-1.5"
                >
                  Rua, número e bairro
                </label>
                <input
                  id="delivery-address-input"
                  type="text"
                  value={addressDraft}
                  onChange={(e) => setAddressDraft(e.target.value)}
                  placeholder="Ex.: Av. Paulista, 1000 — Bela Vista"
                  className="w-full rounded-xl border border-[#EDE3D8] bg-[#FAF6F0] px-3.5 py-2.5 text-sm text-[#241418] placeholder:text-[#8C7B7E] focus:outline-none focus:border-[#630D26]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddressOpen(false)}
                  className="px-4 py-2 rounded-full text-sm font-medium text-[#5A4C4F] hover:bg-[#FAF6F0]"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full text-sm font-bold bg-[#630D26] text-white hover:bg-[#520A1F] transition"
                >
                  Confirmar endereço
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Drawer da Sacola */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl">
            <div className="px-6 py-5 border-b border-[#EFE7DE] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#630D26]" />
                <h2
                  id="cart-drawer-title"
                  className="text-lg font-extrabold text-[#241418]"
                >
                  Sua sacola
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Fechar sacola"
                className="p-1.5 rounded-lg text-[#786B6E] hover:bg-[#FAF6F0]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {Object.values(cart).length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm font-bold text-[#241418]">
                    Sua sacola está vazia
                  </p>
                  <p className="text-xs text-[#786B6E] mt-1">
                    Adicione uma massa Cremelê para começar seu pedido.
                  </p>
                </div>
              ) : (
                Object.values(cart).map(({ item, quantity }) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 p-3 rounded-xl border border-[#EFE7DE] bg-[#FAF6F0]/60"
                  >
                    <div className="relative h-14 w-16 rounded-lg overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#241418] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs font-semibold text-[#630D26] mt-0.5 tabular-nums">
                        {formatBRL(item.price * quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, -1)}
                        aria-label={`Remover uma unidade de ${item.name}`}
                        className="h-7 w-7 rounded-full border border-[#EDE3D8] bg-white flex items-center justify-center hover:border-[#630D26]"
                      >
                        {quantity === 1 ? (
                          <Trash2 className="h-3.5 w-3.5 text-[#630D26]" />
                        ) : (
                          <Minus className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <span className="w-5 text-center text-xs font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, 1)}
                        aria-label={`Adicionar uma unidade de ${item.name}`}
                        className="h-7 w-7 rounded-full bg-[#F79400] text-[#241418] flex items-center justify-center hover:bg-[#E08600]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-[#EFE7DE] bg-[#FAF6F0]/60 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#786B6E] font-medium">Subtotal</span>
                <span className="text-lg font-extrabold text-[#241418] tabular-nums">
                  {formatBRL(subtotal)}
                </span>
              </div>
              <button
                type="button"
                disabled={totalItems === 0}
                onClick={() => setIsCartOpen(false)}
                className="w-full bg-[#630D26] hover:bg-[#520A1F] disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm py-3 rounded-full transition"
              >
                Continuar pedido
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
