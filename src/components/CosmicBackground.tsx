export default function CosmicBackground() {
  // Dua komet saja, mulai dari luar layar dan muncul berkala
  const comets = [
    { top: '-60px', right: '15%', duration: '11s', delay: '1s', width: '130px' },
    { top: '22%', right: '-60px', duration: '15s', delay: '6.5s', width: '120px' },
  ];

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="starfield absolute inset-0" />
      {comets.map((comet) => (
        <div
          key={comet.top + comet.right}
          className="comet-trail"
          style={{
            top: comet.top,
            right: comet.right,
            width: comet.width,
            animationDuration: comet.duration,
            animationDelay: comet.delay,
          }}
        />
      ))}
    </div>
  );
}
