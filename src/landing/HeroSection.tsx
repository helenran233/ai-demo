import BlurText from '../components/BlurText';
import FadeContent from '../components/FadeContent';

export default function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-[#ECFDF5] to-[#ECFFDC]">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-12 xl:px-20">
        <div className="flex flex-col items-center gap-6 py-14 pb-12 lg:gap-8 lg:py-20 lg:pb-[72px] xl:gap-8 xl:py-[120px] xl:pb-[100px]">
          {/* Badge */}
          <FadeContent delay={0.1}>
            <div className="flex items-center gap-[6px] rounded-[40px] border border-[#C8E87A] bg-[#F0F9E0] px-3 py-1 lg:px-4 lg:py-1.5">
              <div className="h-[6px] w-[6px] rounded-full bg-[#8BC34A]" />
              <div className="text-[13px] font-medium text-[#4A7C20]">Decentralized Protocol v2.0 is live</div>
            </div>
          </FadeContent>

          {/* Title */}
          <BlurText
            text="The Internet Owns Itself Now"
            className="max-w-[900px] text-center text-[36px] font-bold leading-[1.2] tracking-[-1.2px] lg:text-[56px] lg:tracking-[-2px] xl:text-[72px] xl:leading-[1.05] xl:tracking-[-2.5px]"
            animateBy="words"
            delay={120}
            direction="bottom"
          />

          {/* Subtitle */}
          <FadeContent delay={0.3}>
            <p className="w-full max-w-[600px] text-center text-[15px] leading-[1.5] text-[#6B6B6B] lg:max-w-[500px] lg:text-base lg:leading-[1.6] xl:max-w-[600px] xl:text-[18px]">
              Nexus is the open-layer protocol connecting every chain, wallet, and dApp — giving users sovereign control over their digital identity and assets.
            </p>
          </FadeContent>

          {/* CTAs */}
          <FadeContent delay={0.45} className="w-full">
            <div className="flex w-full flex-col items-stretch gap-2.5 lg:flex-row lg:items-center lg:justify-center lg:gap-3">
              <a
                className="flex w-full items-center justify-center rounded-[40px] bg-[#1C1C1C] px-[36px] py-[16px] text-[16px] font-semibold text-white transition-all duration-200 hover:scale-[1.02] hover:opacity-90 active:scale-[0.98] lg:w-auto"
                href="#"
              >
                Start Building Free
              </a>
              <a
                className="flex w-full items-center justify-center rounded-[40px] border-[1.5px] border-[#D4D0C8] bg-transparent px-[35px] py-[15px] text-[16px] font-medium text-[#1C1C1C] transition-all duration-200 hover:border-[#1C1C1C]/30 hover:bg-[#1C1C1C]/[0.03] active:scale-[0.98] lg:w-auto"
                href="#"
              >
                Read the Docs
              </a>
            </div>
          </FadeContent>

          {/* Trust Row */}
          <FadeContent delay={0.6}>
            <div className="hidden flex-wrap items-center justify-center gap-8 lg:flex">
              <div className="text-[13px] font-normal text-[#9A9A9A]">Trusted by</div>
              <div className="flex flex-wrap items-center gap-8">
                {['Polygon', 'Solana', 'Arbitrum', 'Cosmos', 'Avalanche'].map(name => (
                  <span key={name} className="text-[13px] font-semibold tracking-[0.5px] text-[#BEBAB0]">{name}</span>
                ))}
              </div>
            </div>
          </FadeContent>
        </div>
      </div>
    </section>
  );
}
