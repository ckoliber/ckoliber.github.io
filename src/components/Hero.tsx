export interface HeroProps {
  children?: React.ReactNode;
  height?: string;
  image: string;
  id?: string;
  // Header link to highlight for this page
  nav?: string;
}

export default function Component(props: HeroProps) {
  return (
    <section
      id={props.id}
      data-nav={props.nav}
      className="hero relative overflow-hidden bg-cover bg-center"
      style={{ backgroundImage: `url(${props.image})`, minHeight: props.height ?? "100svh" }}
    >
      <div className="hero-overlay bg-transparent bg-gradient-to-b from-base-100/60 via-base-100/30 to-base-100" />
      {/* Perspective grid floor */}
      <div className="grid-floor absolute inset-x-[-50%] bottom-0 h-1/2 origin-bottom opacity-20 [transform:perspective(500px)_rotateX(60deg)]" />
      <div className="hero-content flex-col gap-6 text-center">{props.children}</div>
    </section>
  );
}
