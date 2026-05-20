interface LogoProps {
  size?: number
  className?: string
}

export function Logo({ size = 48, className = "" }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Círculo preto de fundo */}
      <circle cx="50" cy="50" r="48" fill="#000000" stroke="#ffffff" strokeWidth="2" />
      
      {/* Sombra/relevo para a direita - camada de profundidade */}
      <text
        x="52"
        y="62"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontSize="32"
        fontWeight="900"
        fill="#333333"
      >
        R3D
      </text>
      
      {/* Segunda camada de sombra */}
      <text
        x="51"
        y="61"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontSize="32"
        fontWeight="900"
        fill="#444444"
      >
        R3D
      </text>
      
      {/* Texto principal - branco com contorno preto */}
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontSize="32"
        fontWeight="900"
        fill="#ffffff"
        stroke="#000000"
        strokeWidth="1.5"
      >
        R3D
      </text>
      
      {/* Brilho/highlight para efeito 3D */}
      <text
        x="49"
        y="59"
        textAnchor="middle"
        fontFamily="Arial Black, sans-serif"
        fontSize="32"
        fontWeight="900"
        fill="none"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
      >
        R3D
      </text>
    </svg>
  )
}
