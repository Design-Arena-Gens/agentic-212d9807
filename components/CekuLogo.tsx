type CekuLogoProps = {
  className?: string;
};

export function CekuLogo({ className }: CekuLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 240 240"
      role="img"
      aria-labelledby="cekuLogoTitle"
    >
      <title id="cekuLogoTitle">Ceku Logo</title>
      <defs>
        <linearGradient
          id="cekuGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#31FFF7" />
          <stop offset="45%" stopColor="#1E6BFF" />
          <stop offset="100%" stopColor="#1920FF" />
        </linearGradient>
        <linearGradient
          id="haloGradient"
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#31FFF7" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#1920FF" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      <circle
        cx="120"
        cy="120"
        r="112"
        fill="#07132E"
        stroke="url(#haloGradient)"
        strokeWidth="8"
      />

      <g transform="translate(40 50)">
        <path
          d="M140.5 52.6c0 38.7-31.8 70.1-71.1 70.1-33 0-60.6-22.5-68.5-52.7 9.6 31.3 38.5 54.1 72.4 54.1 41.4 0 74.9-33.5 74.9-74.8 0-4.5-.4-9-1.3-13.3 2.4 7.3 3.6 15.1 3.6 23.1Z"
          fill="url(#cekuGradient)"
        />

        <path
          d="M101.3 30.7c23.2 0 42.2 18.5 42.2 41.4 0 5.3-.9 10.4-2.7 15.1 4.6-7.3 7.3-15.9 7.3-25.3 0-26.3-21.9-47.7-48.9-47.7-13.5 0-25.8 5.5-34.6 14.3 8.3-6.4 18.7-10.1 30-10.1Z"
          fill="url(#cekuGradient)"
          opacity="0.7"
        />

        <path
          d="M44.3 98.5c-17.4-6.7-29.5-23.4-29.5-42.8 0-25.5 20.8-46.2 46.5-46.2 3.2 0 6.3.3 9.3.9-3.1-.6-6.3-.9-9.6-.9-27.2 0-49.3 21.9-49.3 48.7 0 17 8.9 31.9 22.6 40.3Z"
          fill="url(#cekuGradient)"
          opacity="0.5"
        />
      </g>

      <path
        d="M80 150c18 24.5 62 24.5 80 0"
        stroke="#0EF0FF"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M154 96c0 18.5-14.9 33.5-33.2 33.5S87.5 114.5 87.5 96c0-18.5 14.9-33.5 33.3-33.5S154 77.5 154 96Z"
        fill="#021429"
      />
      <path
        d="M138 96.5c0 9.7-7.8 17.6-17.2 17.6s-17.2-7.9-17.2-17.6 7.7-17.5 17.2-17.5S138 86.9 138 96.5Z"
        fill="url(#cekuGradient)"
      />
      <circle cx="121.5" cy="88" r="7.2" fill="white" opacity="0.9" />
    </svg>
  );
}
