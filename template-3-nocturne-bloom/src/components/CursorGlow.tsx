import { useCursorGlow } from '../hooks/useCursorGlow';

export function CursorGlow() {
  const { pos, visible } = useCursorGlow();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] mix-blend-screen transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="absolute h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(232,213,196,0.18) 0%, rgba(155,123,143,0.08) 40%, transparent 70%)',
        }}
      />
    </div>
  );
}
