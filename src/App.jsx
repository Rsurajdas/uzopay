import Hero from "./Sections/Hero";
import Payout from "./Sections/Payout";
import Process from "./Sections/Process";
import TextReveal from "./components/TextReveal/TextReveal";
import NavBar from "./components/NavBar/NavBar";

function App() {
  return (
    <>
      <section className="mx-auto max-w-2xl">
        <NavBar />
        <main>
          <Hero />
          <Process />
          <section className="p-[9.6rem]">
            <TextReveal
              baseOpacity={0.1}
              enableBlur={false}
              baseRotation={1}
              blurStrength={10}
              textClassName="drop-shadow-text-reveal"
            >
              We focus on your finances, you focus on what matters most. Your
              finance our pride, Always Safe & Reliable.
            </TextReveal>
          </section>
          <Payout />
        </main>
      </section>
    </>
  );
}

export default App;
