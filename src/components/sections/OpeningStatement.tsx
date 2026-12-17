import T from "@/components/language/T";
import Reveal from "@/components/motion/Reveal";

export default function OpeningStatement() {
  return (
    <section className="gutter section">
      <Reveal>
        <p className="h-xl max-w-[24ch] ta:max-w-[34ch]">
          <T
            en="We take on a few properties at a time, so each one gets our full attention."
            ta="ஒரே நேரத்தில் சில சொத்துகளை மட்டுமே எடுக்கிறோம். அதனால் ஒவ்வொன்றிலும் முழுக் கவனம் இருக்கும்."
          />
        </p>
      </Reveal>
    </section>
  );
}
