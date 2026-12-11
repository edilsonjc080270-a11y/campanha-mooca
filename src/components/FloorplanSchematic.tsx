import type { FloorplanType } from '../data/apartmentData';

interface FloorplanSchematicProps {
  planId: FloorplanType['id'];
}

export function FloorplanSchematic({ planId }: FloorplanSchematicProps) {
  if (planId === '2-suites') {
    return (
      <svg
        viewBox="0 0 420 260"
        className="h-full w-full"
        role="img"
        aria-label="Esquema arquitetônico da planta de 2 suítes com 78 m²"
      >
        <rect x="12" y="12" width="396" height="236" fill="#FAF9F6" stroke="#161614" strokeWidth="1.5" />
        {/* Varanda Gourmet */}
        <rect x="12" y="12" width="240" height="58" fill="#EFEFEA" stroke="#9A9A90" strokeWidth="1" strokeDasharray="4 3" />
        <text x="132" y="44" textAnchor="middle" className="fill-[#5C5C56] text-[11px] font-medium">
          Varanda Gourmet · 10,9 m²
        </text>
        {/* Living e Jantar */}
        <rect x="12" y="70" width="240" height="114" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="132" y="124" textAnchor="middle" className="fill-[#161614] text-[12px] font-semibold">
          Living e Jantar
        </text>
        <text x="132" y="142" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          6,40 × 3,85 m
        </text>
        {/* Cozinha e Serviço */}
        <rect x="12" y="184" width="170" height="64" fill="#F4F3EE" stroke="#161614" strokeWidth="1" />
        <text x="97" y="220" textAnchor="middle" className="fill-[#161614] text-[11px] font-medium">
          Cozinha + Serviço
        </text>
        {/* Lavabo & Hall */}
        <rect x="182" y="184" width="70" height="64" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="217" y="220" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          Hall / Lavabo
        </text>
        {/* Suíte Master */}
        <rect x="252" y="12" width="156" height="122" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="330" y="68" textAnchor="middle" className="fill-[#161614] text-[12px] font-semibold">
          Suíte Principal
        </text>
        <text x="330" y="85" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          4,10 × 3,45 m
        </text>
        {/* Segunda Suíte */}
        <rect x="252" y="134" width="156" height="114" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="330" y="188" textAnchor="middle" className="fill-[#161614] text-[12px] font-semibold">
          Suíte 2
        </text>
        <text x="330" y="205" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          3,60 × 3,15 m
        </text>
      </svg>
    );
  }

  if (planId === '3-suites') {
    return (
      <svg
        viewBox="0 0 420 260"
        className="h-full w-full"
        role="img"
        aria-label="Esquema arquitetônico da planta de 3 suítes com 112 m²"
      >
        <rect x="12" y="12" width="396" height="236" fill="#FAF9F6" stroke="#161614" strokeWidth="1.5" />
        {/* Terraço Panorâmico */}
        <rect x="12" y="12" width="256" height="60" fill="#EFEFEA" stroke="#9A9A90" strokeWidth="1" strokeDasharray="4 3" />
        <text x="140" y="45" textAnchor="middle" className="fill-[#5C5C56] text-[11px] font-medium">
          Terraço Gourmet Panorâmico · 16,5 m²
        </text>
        {/* Living 3 Ambientes */}
        <rect x="12" y="72" width="256" height="108" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="140" y="124" textAnchor="middle" className="fill-[#161614] text-[12px] font-semibold">
          Living 3 Ambientes
        </text>
        <text x="140" y="142" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          7,80 × 4,20 m
        </text>
        {/* Cozinha Ilha */}
        <rect x="12" y="180" width="184" height="68" fill="#F4F3EE" stroke="#161614" strokeWidth="1" />
        <text x="104" y="218" textAnchor="middle" className="fill-[#161614] text-[11px] font-medium">
          Cozinha Aberta com Ilha
        </text>
        {/* Hall Privativo */}
        <rect x="196" y="180" width="72" height="68" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="232" y="218" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          Hall Privativo
        </text>
        {/* 3 Suítes */}
        <rect x="268" y="12" width="140" height="86" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="338" y="54" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
          Suíte Master
        </text>
        <text x="338" y="70" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
          4,70 × 3,80 m
        </text>
        <rect x="268" y="98" width="140" height="75" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="338" y="138" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
          Suíte 2 · 3,75 × 3,30 m
        </text>
        <rect x="268" y="173" width="140" height="75" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
        <text x="338" y="214" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
          Suíte 3 · 3,75 × 3,30 m
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 420 260"
      className="h-full w-full"
      role="img"
      aria-label="Esquema arquitetônico da cobertura linear com 142 m²"
    >
      <rect x="12" y="12" width="396" height="236" fill="#FAF9F6" stroke="#161614" strokeWidth="1.5" />
      {/* Terraço Deck Descoberto */}
      <rect x="12" y="12" width="268" height="76" fill="#E5EAE6" stroke="#1B4332" strokeWidth="1" strokeDasharray="4 3" />
      <text x="146" y="48" textAnchor="middle" className="fill-[#1B4332] text-[11px] font-semibold">
        Terraço Descoberto com Deck &amp; Spa · 31,0 m²
      </text>
      <text x="146" y="64" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
        8,60 × 3,60 m
      </text>
      {/* Salão Panorâmico */}
      <rect x="12" y="88" width="268" height="96" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
      <text x="146" y="134" textAnchor="middle" className="fill-[#161614] text-[12px] font-semibold">
        Salão Social Panorâmico
      </text>
      <text x="146" y="150" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
        8,60 × 4,50 m · Pé-direito 3,20 m
      </text>
      {/* Cozinha Travertino */}
      <rect x="12" y="184" width="196" height="64" fill="#F4F3EE" stroke="#161614" strokeWidth="1" />
      <text x="110" y="220" textAnchor="middle" className="fill-[#161614] text-[11px] font-medium">
        Cozinha Travertino + Lavanderia
      </text>
      <rect x="208" y="184" width="72" height="64" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
      <text x="244" y="220" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
        Hall Social
      </text>
      {/* 3 Suítes */}
      <rect x="280" y="12" width="128" height="92" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
      <text x="344" y="56" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
        Suíte Master
      </text>
      <text x="344" y="72" textAnchor="middle" className="fill-[#5C5C56] text-[10px]">
        5,10 × 4,00 m
      </text>
      <rect x="280" y="104" width="128" height="72" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
      <text x="344" y="143" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
        Suíte 2
      </text>
      <rect x="280" y="176" width="128" height="72" fill="#FFFFFF" stroke="#161614" strokeWidth="1" />
      <text x="344" y="216" textAnchor="middle" className="fill-[#161614] text-[11px] font-semibold">
        Suíte 3
      </text>
    </svg>
  );
}
