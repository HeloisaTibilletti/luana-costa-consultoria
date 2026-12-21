export function Architecture() {
  return (
    <svg aria-hidden="true" viewBox="0 0 520 580" className="mx-auto mt-8 w-3/4 max-w-sm self-end lg:mt-14 lg:w-full lg:max-w-none">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#41483E" />
          <stop offset="1" stopColor="#253127" />
        </linearGradient>
        <linearGradient id="light">
          <stop stopColor="#80652E" />
          <stop offset="1" stopColor="#D9CFB5" />
        </linearGradient>
        <clipPath id="arch">
          <path d="M60 580V260a200 200 0 0 1 400 0v320Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="#B49A5D">
        {[220, 230, 240].map(r => (
          <path key={r} d={`M${260-r} 580V260a${r} ${r} 0 0 1 ${2*r} 0v320`} />
        ))}
      </g>
      <g clipPath="url(#arch)">
        <path fill="url(#sky)" d="M0 0h520v580H0z" />
        <circle cx="193" cy="193" r="66" fill="#D9CFB5" />
        <path fill="url(#light)" d="M95 580V334L370 146v434Z" />
        <path fill="#253127" d="M370 146l100 68v366H370Z" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} stroke="#41483E" strokeWidth="5" d={`M${110+i*16} ${344-i*11}V580`} />
        ))}
        <path fill="#D9CFB5" d="M40 306l240 140v134H40Z" />
        <path fill="#80652E" d="M280 446l200-134v268H280Z" />
        <path fill="#41483E" d="M40 347l188 110v123H40Z" />
        <path fill="#253127" d="M40 378l145 85v117H40Z" />
        <path fill="#253127" d="M304 463l175-118v235H304Z" />
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} stroke="#B49A5D" d={`M${312+i*16} ${458-i*10.8}V580`} />
        ))}
      </g>
    </svg>
  )
}
