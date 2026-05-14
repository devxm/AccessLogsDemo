import Image from "next/image";

export default function HomePage() {
  return (
    <div>
      <header
        style={{
          textAlign: "center",
          padding: "4rem 2rem 2rem",
          background:
            "radial-gradient(circle at 30% 50%, rgba(200,16,46,0.25), transparent 50%), radial-gradient(circle at 70% 50%, rgba(74,26,110,0.25), transparent 50%)",
        }}
      >
        <h1
          style={{
            fontSize: "3rem",
            marginBottom: "0.5rem",
            textShadow: "3px 3px 0 #c8102e",
            letterSpacing: "2px",
          }}
        >
          OPTIMUS PRIME &gt; MEGATRON
        </h1>
        <p style={{ fontSize: "1.2rem", color: "#bbb", fontStyle: "italic" }}>
          A peer-reviewed, scientifically rigorous, totally objective analysis*
        </p>
      </header>

      <section
        style={{
          maxWidth: "900px",
          margin: "2rem auto",
          padding: "1rem",
          textAlign: "center",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "1448 / 1086",
            borderRadius: "12px",
            overflow: "hidden",
            border: "2px solid #1a3e8c",
            boxShadow: "0 0 40px rgba(200,16,46,0.4)",
          }}
        >
          <Image
            src="/transformers.png"
            alt="Optimus Prime triumphing over Megatron"
            fill
            sizes="(max-width: 900px) 100vw, 900px"
            style={{ objectFit: "cover" }}
            priority
          />
        </div>
        <p
          style={{
            marginTop: "1rem",
            fontStyle: "italic",
            color: "#ffd700",
            fontSize: "1.1rem",
          }}
        >
          &ldquo;One shall stand, one shall fall.&rdquo; — and we all know which is which.
        </p>
      </section>

      <section style={{ maxWidth: "900px", margin: "3rem auto", padding: "0 2rem" }}>
        <h2
          style={{
            textAlign: "center",
            fontSize: "2rem",
            marginBottom: "2rem",
            color: "#c8102e",
          }}
        >
          Three Indisputable Reasons
        </h2>

        <Reason
          n={1}
          title="Leadership That Doesn't Yell at Its Own Team"
          body="Optimus inspires loyalty through wisdom and self-sacrifice. Megatron's management style is best summarized as 'Starscream, you fool!' followed by a blaster shot. Modern HR would have a field day."
        />
        <Reason
          n={2}
          title="Truck > Gun. Every Day of the Week."
          body="Optimus transforms into a heroic semi-truck — useful, iconic, road-trip ready. Megatron transforms into a handgun that has to be held by someone else. Imagine being so committed to evil that your alt-mode requires a coworker to physically pick you up."
        />
        <Reason
          n={3}
          title="The Scoreboard Doesn't Lie"
          body="Across cartoons, comics, and roughly 47 Michael Bay films, Optimus has saved Earth more times than anyone can count. Megatron's track record? Elaborate plans, dramatic monologues, and getting punched into the next continent."
        />
      </section>

      <footer
        style={{
          textAlign: "center",
          padding: "2rem",
          color: "#888",
          fontSize: "0.9rem",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          marginTop: "3rem",
        }}
      >
        <p>⚡ Roll out. ⚡</p>
        <p style={{ fontStyle: "italic", marginTop: "0.5rem" }}>
          * Disclaimer: This page is a lighthearted celebration of Optimus Prime.
          All opinions herein are 100% correct and not at all subject to debate.
        </p>
      </footer>
    </div>
  );
}

function Reason({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.05)",
        padding: "1.5rem 2rem",
        marginBottom: "1.5rem",
        borderLeft: "5px solid #c8102e",
        borderRadius: "0 8px 8px 0",
      }}
    >
      <h3 style={{ color: "#c8102e", marginBottom: "0.5rem", fontSize: "1.3rem" }}>
        <span
          style={{
            display: "inline-block",
            background: "#c8102e",
            color: "white",
            width: "32px",
            height: "32px",
            lineHeight: "32px",
            borderRadius: "50%",
            textAlign: "center",
            marginRight: "0.6rem",
            fontWeight: "bold",
          }}
        >
          {n}
        </span>
        {title}
      </h3>
      <p>{body}</p>
    </div>
  );
}
