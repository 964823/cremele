import { cn } from "@/lib/utils";

interface CremeleLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Vetor fiel ao logotipo Cremelê (letra cursiva com "e" sorridente,
 * gotas douradas e traço de molho cremoso abaixo da marca).
 */
export function CremeleLogo({
  variant = "light",
  className,
}: CremeleLogoProps) {
  const wordColor = variant === "dark" ? "#FFFFFF" : "#630D26";
  const subtitleColor = variant === "dark" ? "#F5E9EC" : "#630D26";
  const accentColor = "#F79400";

  return (
    <svg
      viewBox="0 0 210 92"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-11 w-auto select-none", className)}
      role="img"
      aria-label="Cremelê — Massas Cremosas com Molhos Especiais"
    >
      {/* Três gotas douradas acima do rosto sorridente */}
      <path
        d="M127 20C125.5 14.5 123 11 120.5 12.2C118.4 13.2 121.8 18.8 125.2 21.5C126.1 22.2 127.3 21.2 127 20Z"
        fill={accentColor}
      />
      <path
        d="M135.5 18.2C135.5 11.2 133.2 6 130.6 6.2C128 6.4 129.6 13.8 133 18.8C133.8 19.9 135.5 19.5 135.5 18.2Z"
        fill={accentColor}
      />
      <path
        d="M142.2 21.8C145.6 17.4 148.5 13.2 146.5 11.6C144.4 10 140.4 14.8 139.8 20.5C139.6 21.9 141.3 22.9 142.2 21.8Z"
        fill={accentColor}
      />

      {/* Letra C */}
      <path
        d="M46.5 28.5C41.2 22.5 31.8 23.2 25.5 30.8C18.5 39.2 17.5 53.5 24.8 60.8C31.5 67.4 42.5 64.2 48.8 55.6"
        stroke={wordColor}
        strokeWidth="10.2"
        strokeLinecap="round"
      />
      {/* Letra r */}
      <path
        d="M52.5 41.5L51.5 59.5M52 46.5C54.8 40.5 60.8 39.5 64.5 42.5"
        stroke={wordColor}
        strokeWidth="7.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Letra e */}
      <path
        d="M68.5 50.8C73.5 51.2 80.5 48.6 80.8 43.8C81.1 39.8 77.2 38.2 73.2 39.8C67.8 42 66.2 51.5 70.8 56.8C74.8 61.3 82.2 59.8 86.2 54.8"
        stroke={wordColor}
        strokeWidth="7.4"
        strokeLinecap="round"
      />
      {/* Letra m */}
      <path
        d="M90.5 57.5L92.2 42.2C92.5 39.5 97.5 38.5 99.5 43.2L100.8 56.5M100.5 44.5C102.5 39.2 108.5 38.5 110.5 43.5L111.8 55.5C112.5 58.2 115.5 58.5 118.2 55.8"
        stroke={wordColor}
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sorridente "e/o" */}
      <circle cx="129.5" cy="32.5" r="3.4" fill={wordColor} />
      <circle cx="140.5" cy="32.5" r="3.4" fill={wordColor} />
      <path
        d="M123.5 38.8C124.2 46.8 130.2 50.8 135.5 50.5C141.2 50.2 146.5 45.8 147.2 38.5"
        stroke={wordColor}
        strokeWidth="7.2"
        strokeLinecap="round"
      />

      {/* Letra l */}
      <path
        d="M161.5 17.5C159.2 31.5 157.8 43.5 158.8 52.8C159.4 56.8 162.8 57.8 166.5 54.5"
        stroke={wordColor}
        strokeWidth="7.8"
        strokeLinecap="round"
      />

      {/* Acento circunflexo do ê */}
      <path
        d="M174.5 28.2L181.2 21.8L187.2 28.2"
        stroke={wordColor}
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Letra ê */}
      <path
        d="M171.2 48.2C176.5 48.6 183.8 46 184 41.2C184.2 37.2 180.2 35.6 176.2 37.2C170.8 39.4 169.2 48.9 173.8 54.2C177.8 58.7 185.2 57.2 189.2 52.2"
        stroke={wordColor}
        strokeWidth="7.4"
        strokeLinecap="round"
      />

      {/* Traço de molho cremoso dourado com gota */}
      <path
        d="M66 71.5C93 69.5 114 60.5 139 58.5C155.5 57.2 167.5 60.2 172.5 64.5C175.2 66.8 172.5 70.5 168.8 68.5C165.5 66.7 161.5 66.8 159.5 70.2C157.8 73.2 158 79.5 153.8 81.2C149.8 82.8 147.8 77.5 147.5 73.5C147.2 69.8 144.2 68.5 141.5 70.8C139.2 72.8 136.5 73.2 134.8 70.8C133.2 68.5 129.5 68.2 123.5 70.2C107.5 75.5 85.5 76.5 66 73.8C64.2 73.5 64.2 71.6 66 71.5Z"
        fill={accentColor}
      />

      {/* Subtítulo abaixo do C */}
      <text
        x="24"
        y="78"
        fill={subtitleColor}
        fontSize="5.4"
        fontWeight="700"
        letterSpacing="0.7"
        fontFamily="sans-serif"
      >
        MASSAS CREMOSAS
      </text>
      <text
        x="21"
        y="86"
        fill={subtitleColor}
        fontSize="5.1"
        fontWeight="600"
        letterSpacing="0.5"
        fontFamily="sans-serif"
      >
        COM MOLHOS ESPECIAIS
      </text>
    </svg>
  );
}
