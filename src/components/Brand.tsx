export function Brand() {
  return <span className="brand flex items-center gap-3">
    <svg width="46" height="36" viewBox="0 0 60 44" fill="currentColor" aria-hidden>
      <path d="M3 7h24l5 6H0zm1 9h18v5H1zm26-8h10l5 12 12 4v7h-3a7 7 0 0 0-14 0H24V14h6zm1 6v6h10l-3-6z" fillRule="evenodd"/>
      <path d="M2 24h20v3H2z"/><g fill="#4ee4bf"><circle cx="7" cy="32" r="4.5"/><circle cx="18" cy="32" r="4.5"/><circle cx="47" cy="32" r="5"/></g>
    </svg>
    <span>TTM <b>PRO</b></span>
  </span>
}

export function Andes() {
  return <svg preserveAspectRatio="xMaxYMax meet" viewBox="0 0 600 215" className="andes" aria-hidden="true">
    <defs>
      <linearGradient id="body" x2="0" y2="1"><stop stopColor="#f7fffb"/><stop offset="1" stopColor="#96cec6"/></linearGradient>
      <g id="wheel"><circle r="13" fill="#071a26" stroke="#45606a" strokeWidth="2"/><circle r="7" fill="#b8d6d7"/><circle r="4" fill="#3c5961"/></g>
    </defs>
    <circle cx="455" cy="84" r="60" fill="#ffb171"/>
    <path fill="#24515b" d="M0 164 90 87l22 8 75-59 63 56 48-29 20 7 42-34 64 51 31-17 24 10 59-43 62 51v110H0Z"/>
    <path fill="#143944" d="M0 173 94 99l46 34 64-52 29 15 44-21 71 52 60-53 77 41 69-46 46 32v114H0Z"/>
    <path fill="#0c2734" d="M0 185 85 140l107 34 94-44 111 17 52-23 29 7 122-45v129H0Z"/>
    <path d="M60 181h540M125 197h72m36 0h96m62 0h130" stroke="#72999b" strokeWidth="2"/>
    <path d="M105 73h273v74H105z" fill="url(#body)"/>
    {Array.from({length:32},(_,i)=><path key={i} d={`M${110+i*8.4} 77v66`} stroke="#4c8285" opacity=".21" strokeWidth="2"/>)}
    <path fill="#00a68d" d="M105 139h140l110-66h23v23l-86 51H105z"/>
    <path fill="#0a3944" d="M105 147h277v9H105zM347 152h159v14H347z"/>
    <path fill="#30d7b2" d="M384 152V92h39l7 8h20l14 26 52 9 5 22h-18q-11-16-25 0h-48v-5Z"/>
    <path fill="#10303e" d="M433 105h15l10 20h-25zm-42-6h20v17h-20zM469 132l36 6v4h-36z"/>
    <path d="M422 142V77m-3 3h6m-3 58v15" stroke="#c1dcdc" strokeWidth="5"/>
    <path d="M427 154h41v13h-41zM514 135h9v21h-9zM507 157h20v8h-20z" fill="url(#body)"/>
    <path d="M505 147h8v6h-8z" fill="#ffba68"/>
    {[136,166,196,365,396,489].map(x=><use key={x} href="#wheel" x={x} y="166"/>)}
  </svg>
}
