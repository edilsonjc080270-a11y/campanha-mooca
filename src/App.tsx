import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { ArchitecturalImage } from './components/ArchitecturalImage';
import { FloorplanSchematic } from './components/FloorplanSchematic';
import {
  FLOORPLANS,
  GALLERY_ITEMS,
  INTEREST_FORM_URL,
  PROXIMITY_LIST,
  formatBRL,
  type FloorplanType,
} from './data/apartmentData';

const DOWN_PAYMENT_OPTIONS = [20, 30, 40] as const;

export default function App() {
  const [selectedPlanId, setSelectedPlanId] = useState<FloorplanType['id']>('3-suites');
  const [downPaymentPercent, setDownPaymentPercent] = useState<(typeof DOWN_PAYMENT_OPTIONS)[number]>(20);
  const [activeGalleryIndex, setActiveGalleryIndex] = useState<number>(0);

  const selectedPlan = FLOORPLANS.find((plan) => plan.id === selectedPlanId) ?? FLOORPLANS[0];
  const activeGalleryItem = GALLERY_ITEMS[activeGalleryIndex] ?? GALLERY_ITEMS[0];

  const downPaymentValue = Math.round(selectedPlan.startingPrice * (downPaymentPercent / 100));
  const constructionInstallmentsTotal = Math.round(selectedPlan.startingPrice * 0.15);
  const monthlyDuringConstruction = Math.round(constructionInstallmentsTotal / 24);
  const deliveryBalance = selectedPlan.startingPrice - downPaymentValue - constructionInstallmentsTotal;

  const handlePrevGallery = () => {
    setActiveGalleryIndex((prev) => (prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1));
  };

  const handleNextGallery = () => {
    setActiveGalleryIndex((prev) => (prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#F8F8F6] text-[#161614]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-[#E2E2DC] bg-[#F8F8F6]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 md:px-10">
          <a
            href="#topo"
            className="font-display text-2xl font-semibold tracking-tight text-[#161614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
          >
            Mirante Jardins
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C5C56]"
          >
            <a
              href="#plantas"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#161614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              Plantas
            </a>
            <a
              href="#diferenciais"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#161614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              Diferenciais
            </a>
            <a
              href="#galeria"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#161614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              Galeria
            </a>
            <a
              href="#localizacao"
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#161614] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
            >
              Localização
            </a>
          </nav>

          <div className="shrink-0">
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#1B4332] px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#143326] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
            >
              <span>Tenho interesse</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <main id="topo">
        {/* Hero Section: 2-Column Split + Full-Width 4-Column Specification Bar */}
        <section className="mx-auto max-w-[1320px] px-6 pt-10 pb-14 md:px-10 lg:pt-14 lg:pb-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-between py-2 lg:col-span-5">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-[13px] font-medium text-[#5C5C56]">
                  <span>Jardins, São Paulo</span>
                  <span aria-hidden="true">·</span>
                  <span>Entrega prevista em dez. de 2027</span>
                </div>

                <h1 className="font-display text-[clamp(2.5rem,4.2vw,3.75rem)] leading-[1.05] font-medium tracking-tight text-[#161614] [text-wrap:balance]">
                  Luz natural, concreto aparente e vista livre para o verde.
                </h1>

                <p className="max-w-lg text-[16px] leading-[1.65] text-[#4A4A44]">
                  Apartamentos de 78 a 142 m² com 2 ou 3 suítes, varanda gourmet nivelada sem
                  desnível e apenas duas unidades por andar na Rua dos Pinheiros.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5 pt-4 lg:mt-10">
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-[#1B4332] px-7 py-3.5 text-sm font-medium text-white transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#143326] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <span>Tenho interesse</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href="#plantas"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#161614] underline decoration-[#C8C7BF] underline-offset-4 transition-colors duration-150 hover:decoration-[#161614] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4332]"
                >
                  Explorar plantas e valores
                </a>
              </div>
            </div>

            <div className="relative min-h-[340px] overflow-hidden rounded-lg bg-[#EAE9E3] lg:col-span-7 lg:min-h-[520px]">
              <ArchitecturalImage
                src="/src/assets/images/hero_apartment_facade_1796947281371.jpg"
                alt="Fachada do Edifício Mirante Jardins ao entardecer com concreto aparente, brises de madeira e varandas com vegetação"
                fallbackTitle="Fachada Mirante Jardins"
                priority
                className="h-full w-full object-cover lg:h-full"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-4 p-6 text-white">
                <p className="text-sm font-medium tracking-[0.01em]">
                  Fachada Leste-Norte · Torre única com 14 pavimentos
                </p>
                <span className="font-mono text-xs tabular-nums text-white/85">
                  36 unidades
                </span>
              </div>
            </div>
          </div>

          {/* 4-column Key Specs Strip */}
          <div className="mt-12 grid grid-cols-2 border-y border-[#E2E2DC] lg:grid-cols-4">
            <div className="border-r border-b border-[#E2E2DC] py-6 pr-6 lg:border-b-0">
              <div className="text-[13px] text-[#5C5C56]">Área privativa</div>
              <div className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#161614]">
                78 a 142 m²
              </div>
            </div>
            <div className="border-b border-[#E2E2DC] py-6 pl-6 lg:border-r lg:border-b-0 lg:px-6">
              <div className="text-[13px] text-[#5C5C56]">Tipologias</div>
              <div className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#161614]">
                2 e 3 suítes
              </div>
            </div>
            <div className="border-r border-[#E2E2DC] py-6 pr-6 lg:px-6">
              <div className="text-[13px] text-[#5C5C56]">Garagem coberta</div>
              <div className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#161614]">
                2 a 3 vagas EV
              </div>
            </div>
            <div className="py-6 pl-6">
              <div className="text-[13px] text-[#5C5C56]">Unidades a partir de</div>
              <div className="mt-1.5 font-mono text-xl font-medium tabular-nums text-[#161614]">
                R$ 1.480.000
              </div>
            </div>
          </div>
        </section>

        {/* Section 1: Interactive Floorplans & Payment Simulation */}
        <section id="plantas" className="border-t border-[#E2E2DC] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2E2DC] pb-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-[13px] font-medium text-[#5C5C56]">
                  01. Plantas e Tipologias
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-[#161614] [text-wrap:balance]">
                  Proporções pensadas para fluidez e iluminação cruzada.
                </h2>
              </div>

              {/* Interactive Segmented Selector */}
              <div
                role="tablist"
                aria-label="Selecionar tipologia de apartamento"
                className="flex flex-wrap items-center gap-1.5 rounded-lg bg-[#EFEFEA] p-1.5"
              >
                {FLOORPLANS.map((plan) => {
                  const isActive = plan.id === selectedPlan.id;
                  return (
                    <button
                      key={plan.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`min-h-[44px] rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                        isActive
                          ? 'bg-[#161614] text-white'
                          : 'text-[#5C5C56] hover:text-[#161614]'
                      }`}
                    >
                      {plan.tabLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Schematic Blueprint + Room Dimensions */}
              <div className="flex flex-col justify-between rounded-lg border border-[#E2E2DC] bg-[#F8F8F6] p-6 md:p-8 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E2DC] pb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-[#161614]">{selectedPlan.title}</h3>
                    <p className="mt-0.5 text-sm text-[#5C5C56]">
                      {selectedPlan.sunOrientation} · Pé-direito {selectedPlan.ceiling}
                    </p>
                  </div>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#1B4332]">
                    {selectedPlan.unitsAvailable} unidades disponíveis
                  </span>
                </div>

                <div className="my-6 aspect-[16/10] w-full rounded border border-[#E2E2DC] bg-white p-4">
                  <FloorplanSchematic planId={selectedPlan.id} />
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-3 border-t border-[#E2E2DC] pt-5 sm:grid-cols-2">
                  {selectedPlan.rooms.map((room) => (
                    <div
                      key={room.name}
                      className="flex items-baseline justify-between gap-4 border-b border-[#E2E2DC]/60 pb-2 text-sm"
                    >
                      <span className="text-[#4A4A44]">{room.name}</span>
                      <span className="font-mono text-xs font-medium tabular-nums text-[#161614] whitespace-nowrap shrink-0">
                        {room.dimensions}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Specifications & Interactive Payment Flow */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div className="space-y-6">
                  <p className="text-[15px] leading-[1.65] text-[#4A4A44]">{selectedPlan.summary}</p>

                  <div className="grid grid-cols-3 border-y border-[#E2E2DC] py-4">
                    <div>
                      <div className="text-xs text-[#5C5C56]">Privativa</div>
                      <div className="mt-1 font-mono text-base font-medium tabular-nums text-[#161614]">
                        {selectedPlan.area}
                      </div>
                    </div>
                    <div className="border-l border-[#E2E2DC] pl-4">
                      <div className="text-xs text-[#5C5C56]">Dormitórios</div>
                      <div className="mt-1 text-sm font-medium text-[#161614]">
                        {selectedPlan.suites}
                      </div>
                    </div>
                    <div className="border-l border-[#E2E2DC] pl-4">
                      <div className="text-xs text-[#5C5C56]">Vagas</div>
                      <div className="mt-1 text-sm font-medium text-[#161614]">
                        {selectedPlan.parking}
                      </div>
                    </div>
                  </div>

                  <ul className="space-y-2.5">
                    {selectedPlan.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#4A4A44]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4332]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Payment Conditions Preview */}
                  <div className="border-t border-[#E2E2DC] pt-6">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-sm font-semibold text-[#161614]">
                        Simulação direta durante a obra
                      </span>
                      <div className="flex items-center gap-1 rounded-md bg-[#EFEFEA] p-1">
                        {DOWN_PAYMENT_OPTIONS.map((pct) => (
                          <button
                            key={pct}
                            type="button"
                            onClick={() => setDownPaymentPercent(pct)}
                            className={`min-h-[36px] rounded px-2.5 font-mono text-xs font-medium tabular-nums transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                              downPaymentPercent === pct
                                ? 'bg-white text-[#161614] shadow-xs'
                                : 'text-[#5C5C56] hover:text-[#161614]'
                            }`}
                          >
                            {pct}% entrada
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 space-y-2.5 text-sm">
                      <div className="flex items-baseline justify-between">
                        <span className="text-[#5C5C56]">Valor base da unidade</span>
                        <span className="font-mono font-medium tabular-nums text-[#161614]">
                          {formatBRL(selectedPlan.startingPrice)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[#5C5C56]">
                          Sinal e entrada ({downPaymentPercent}%)
                        </span>
                        <span className="font-mono tabular-nums text-[#161614]">
                          {formatBRL(downPaymentValue)}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between">
                        <span className="text-[#5C5C56]">24 parcelas mensais (15% na obra)</span>
                        <span className="font-mono tabular-nums text-[#161614]">
                          {formatBRL(monthlyDuringConstruction)}/mês
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between border-t border-[#E2E2DC] pt-2.5">
                        <span className="font-medium text-[#161614]">
                          Saldo na entrega das chaves
                        </span>
                        <span className="font-mono font-semibold tabular-nums text-[#1B4332]">
                          {formatBRL(deliveryBalance)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-2">
                  <a
                    href={INTEREST_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-[#1B4332] px-6 py-3.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#143326] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                  >
                    <span>Tenho interesse nesta planta</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Asymmetric Bento-Grid of Architectural Differentials */}
        <section id="diferenciais" className="border-t border-[#E2E2DC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#5C5C56]">
                02. Arquitetura e Lazer
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-[#161614] [text-wrap:balance]">
                Acabamentos naturais e lazer elevado acima da copa das árvores.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
              {/* Bento Item 1 (Col Span 7) */}
              <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E2E2DC] bg-white lg:col-span-7">
                <div className="aspect-[16/9] w-full overflow-hidden bg-[#EAE9E3]">
                  <ArchitecturalImage
                    src="/src/assets/images/interior_living_balcony_1796947282645.jpg"
                    alt="Living amplo integrado à varanda gourmet com churrasqueira e vista verde"
                    fallbackTitle="Varanda Gourmet Integrada"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-[#161614]">
                    01. Varanda Gourmet Nivelada e Contínua
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#4A4A44]">
                    Esquadrias de alumínio minimalistas com abertura ampla integram totalmente o
                    living ao terraço coberto, entregue com ponto de gás para churrasqueira e
                    guarda-corpo em vidro laminado.
                  </p>
                </div>
              </article>

              {/* Bento Item 2 (Col Span 5) */}
              <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E2E2DC] bg-white lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE9E3]">
                  <ArchitecturalImage
                    src="/src/assets/images/amenity_rooftop_pool_1796947283707.jpg"
                    alt="Piscina aquecida com raia de 25 metros e deck em madeira cumaru na cobertura"
                    fallbackTitle="Raia Aquecida no Rooftop"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-[#161614]">
                    02. Piscina com Raia de 25 m no Rooftop
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4A4A44]">
                    No 15º pavimento, piscina climatizada com borda em pedra natural, deck em cumaru
                    certificado, sauna seca e sala de treinamento funcional com vista panorâmica.
                  </p>
                </div>
              </article>

              {/* Bento Item 3 (Col Span 5) */}
              <article className="flex flex-col justify-between overflow-hidden rounded-lg border border-[#E2E2DC] bg-white lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#EAE9E3]">
                  <ArchitecturalImage
                    src="/src/assets/images/interior_kitchen_dining_1796947282705.jpg"
                    alt="Cozinha integrada com ilha em mármore travertino e marcenaria fosca"
                    fallbackTitle="Cozinha em Travertino"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <h3 className="text-lg font-semibold text-[#161614]">
                    03. Cozinha Aberta com Ilha Central
                  </h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-[#4A4A44]">
                    Bancadas preparadas para ilha em pedra natural, exaustão mecânica dedicada e
                    ventilação natural na área de serviço.
                  </p>
                </div>
              </article>

              {/* Bento Item 4 (Col Span 7 - Clean Typographic Architectural Specs) */}
              <article className="flex flex-col justify-between rounded-lg border border-[#E2E2DC] bg-white p-6 md:p-8 lg:col-span-7">
                <div>
                  <h3 className="text-lg font-semibold text-[#161614]">
                    04. Desempenho Acústico, Térmico e Sustentabilidade
                  </h3>
                  <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[#4A4A44]">
                    Especificações construtivas dimensionadas acima da norma de desempenho NBR
                    15575 para garantir silêncio urbano e baixo custo condominial.
                  </p>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E2DC] pt-6 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-lg font-medium tabular-nums text-[#1B4332]">
                      -36 dB
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#161614]">
                      Esquadrias acústicas piso-teto
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C56]">
                      Vidro duplo laminado nas suítes com câmara isolante e persianas blackout
                      motorizadas.
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-lg font-medium tabular-nums text-[#1B4332]">
                      22 kW / vaga
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#161614]">
                      Recarga individual para elétricos
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C56]">
                      Infraestrutura dedicada vinculada diretamente ao medidor de energia de cada
                      apartamento.
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-lg font-medium tabular-nums text-[#1B4332]">
                      100% LED + Solar
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#161614]">
                      Aquecimento solar de água
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C56]">
                      Placas solares na cobertura atendem 45% da demanda térmica das áreas comuns e
                      chuveiros.
                    </p>
                  </div>

                  <div>
                    <div className="font-mono text-lg font-medium tabular-nums text-[#1B4332]">
                      Irrigação Pluvial
                    </div>
                    <div className="mt-1 text-sm font-medium text-[#161614]">
                      Floreiras automatizadas
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#5C5C56]">
                      Captação e filtragem de água da chuva mantêm o paisagismo vertical da fachada
                      sempre verde.
                    </p>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Section 3: Interactive Gallery Showcase */}
        <section id="galeria" className="border-t border-[#E2E2DC] bg-white py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[13px] font-medium text-[#5C5C56]">
                  03. Galeria de Ambientes
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-[#161614]">
                  Cada ambiente em detalhe.
                </h2>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrevGallery}
                  aria-label="Imagem anterior da galeria"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E2E2DC] bg-[#F8F8F6] px-3 text-[#161614] transition-colors duration-150 hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="font-mono text-xs tabular-nums text-[#5C5C56]">
                  {String(activeGalleryIndex + 1).padStart(2, '0')} /{' '}
                  {String(GALLERY_ITEMS.length).padStart(2, '0')}
                </span>
                <button
                  type="button"
                  onClick={handleNextGallery}
                  aria-label="Próxima imagem da galeria"
                  className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#E2E2DC] bg-[#F8F8F6] px-3 text-[#161614] transition-colors duration-150 hover:bg-[#EFEFEA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-lg border border-[#E2E2DC] bg-[#EAE9E3]">
              <div className="relative aspect-[16/9] max-h-[600px] w-full">
                <ArchitecturalImage
                  key={activeGalleryItem.id}
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  fallbackTitle={activeGalleryItem.label}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-6 text-white md:flex-row md:items-end md:p-8">
                  <div>
                    <div className="text-xs font-medium tracking-[0.01em] text-white/80">
                      {activeGalleryItem.areaTag}
                    </div>
                    <h3 className="mt-1 font-display text-2xl font-medium tracking-tight md:text-3xl">
                      {activeGalleryItem.label}
                    </h3>
                    <p className="mt-1 max-w-2xl text-sm text-white/90">
                      {activeGalleryItem.caption}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {GALLERY_ITEMS.map((item, idx) => {
                const isSelected = idx === activeGalleryIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`min-h-[44px] rounded-md border px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4332] ${
                      isSelected
                        ? 'border-[#161614] bg-[#161614] text-white'
                        : 'border-[#E2E2DC] bg-[#F8F8F6] text-[#5C5C56] hover:border-[#161614] hover:text-[#161614]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 4: Neighborhood Walkability, Credentials & Final CTA */}
        <section id="localizacao" className="border-t border-[#E2E2DC] py-16 lg:py-24">
          <div className="mx-auto max-w-[1320px] px-6 md:px-10">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-[13px] font-medium text-[#5C5C56]">
                  04. Localização · Rua dos Pinheiros, 1240
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1.1] font-medium tracking-tight text-[#161614] [text-wrap:balance]">
                  Mobilidade a pé entre os Jardins e Pinheiros.
                </h2>

                <div className="mt-8 border-t border-[#E2E2DC]">
                  {PROXIMITY_LIST.map((item) => (
                    <div
                      key={item.place}
                      className="flex flex-wrap items-baseline justify-between gap-4 border-b border-[#E2E2DC] py-4"
                    >
                      <div>
                        <div className="text-[15px] font-medium text-[#161614]">{item.place}</div>
                        <div className="text-xs text-[#5C5C56]">{item.category}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono text-sm font-medium tabular-nums text-[#161614]">
                          {item.time}
                        </div>
                        <div className="font-mono text-xs tabular-nums text-[#5C5C56]">
                          {item.distance}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Project Accountability & Architect Signature */}
              <div className="flex flex-col justify-between rounded-lg border border-[#E2E2DC] bg-white p-8 lg:col-span-6">
                <div>
                  <p className="text-[13px] font-medium text-[#5C5C56]">
                    Memorial e Autoria Arquitetônica
                  </p>
                  <blockquote className="mt-4 font-display text-2xl leading-[1.35] font-medium text-[#161614]">
                    “Projetamos cada apartamento como uma casa suspensa: vãos livres sem pilares
                    internos, iluminação natural nas três fachadas e materiais que envelhecem com
                    dignidade.”
                  </blockquote>
                  <div className="mt-4 text-sm text-[#5C5C56]">
                    <span className="font-medium text-[#161614]">Henrique Vasconcelos</span>
                    <span aria-hidden="true"> · </span>
                    <span>Arquiteto Titular, Estúdio Plano Urbano (CAU A41890-2)</span>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#E2E2DC] pt-6">
                  <div>
                    <div className="font-mono text-2xl font-medium tabular-nums text-[#161614]">
                      2 / andar
                    </div>
                    <div className="mt-1 text-xs text-[#5C5C56]">Baixa densidade residencial</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium tabular-nums text-[#161614]">
                      100%
                    </div>
                    <div className="mt-1 text-xs text-[#5C5C56]">Unidades com varanda gourmet</div>
                  </div>
                  <div>
                    <div className="font-mono text-2xl font-medium tabular-nums text-[#161614]">
                      Dez. 2027
                    </div>
                    <div className="mt-1 text-xs text-[#5C5C56]">Previsão de entrega</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Final Conversion Band */}
            <div className="mt-16 rounded-lg bg-[#161614] p-8 text-[#F8F8F6] md:p-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
              <div className="max-w-2xl">
                <h2 className="font-display text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.1] font-medium tracking-[0.01em] [text-wrap:balance]">
                  Receba o book digital e consulte as unidades disponíveis.
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed tracking-[0.01em] text-[#D6D5CE]">
                  Informe seu contato no formulário oficial para receber a tabela atualizada de
                  preços, plantas em alta resolução e agendar visita ao apartamento modelo.
                </p>
              </div>

              <div className="mt-8 shrink-0 lg:mt-0">
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-md bg-white px-8 py-4 text-sm font-semibold text-[#161614] transition-colors duration-150 hover:bg-[#EFEFEA] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Tenho interesse</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E2DC] bg-[#F8F8F6] py-12">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 px-6 md:flex-row md:items-end md:px-10">
          <div className="space-y-2">
            <div className="font-display text-xl font-semibold text-[#161614]">
              Mirante Jardins
            </div>
            <p className="text-sm text-[#5C5C56]">
              Estande e decorado: Rua dos Pinheiros, 1240 — Jardins, São Paulo · SP
            </p>
            <p className="text-xs text-[#707068]">
              Incorporação registrada sob matrícula nº 48.210 no 4º Oficial de Registro de
              Imóveis. Imagens arquitetônicas ilustrativas.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#5C5C56]">
            <a href="#plantas" className="hover:text-[#161614] whitespace-nowrap shrink-0">
              Plantas
            </a>
            <a href="#diferenciais" className="hover:text-[#161614] whitespace-nowrap shrink-0">
              Diferenciais
            </a>
            <a href="#galeria" className="hover:text-[#161614] whitespace-nowrap shrink-0">
              Galeria
            </a>
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#1B4332] hover:underline whitespace-nowrap shrink-0"
            >
              Tenho interesse
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
