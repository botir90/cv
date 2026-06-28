'use client';

export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" aria-hidden>

      {/* Uniform dark-green base — single consistent colour across the whole page */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(160deg, #0a140a 0%, #070f07 40%, #050d05 100%)',
        }}
      />

      {/* Single very subtle green glow in the top-left corner only */}
      <div
        className="absolute"
        style={{
          width: '800px',
          height: '800px',
          top: '-200px',
          left: '-150px',
          background: 'radial-gradient(circle at 40% 40%, rgba(34,197,94,0.08) 0%, transparent 65%)',
          filter: 'blur(40px)',
        }}
      />

      {/* Faint grid lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(rgba(34,197,94,0.04) 1px, transparent 1px),' +
            'linear-gradient(90deg, rgba(34,197,94,0.04) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />
    </div>
  );
}
