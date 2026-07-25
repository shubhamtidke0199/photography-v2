export default function Testimonial() {
  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-6 py-24 text-center md:px-10">
      <img
        src="/images/wedding_03.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/65" />

      <blockquote className="relative z-10 max-w-4xl">
        <p className="headline-xl text-[clamp(1.5rem,4vw,3.5rem)] leading-snug text-studio-ivory">
          &ldquo;WE EXPECTED
          <br />
          BEAUTIFUL PHOTOGRAPHS.
          <br />
          <br />
          WE DIDN&apos;T EXPECT
          <br />
          TO FEEL THE ENTIRE
          <br />
          WEDDING AGAIN.&rdquo;
        </p>
        <footer className="label-xs mt-12 text-studio-muted">
          RHEA & ARJUN · MUMBAI
        </footer>
      </blockquote>
    </section>
  );
}
