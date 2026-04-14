import FadeContent from '../components/FadeContent';
import Aurora from '../components/Aurora';

export default function FinalCTASection() {
  return (
    <FadeContent className="mx-auto max-w-[1440px] px-5 lg:px-12 xl:px-20">
      <section>
        <div className="py-12 lg:py-20 xl:py-[100px]">
          <div className="relative mx-auto max-w-[335px] overflow-hidden rounded-[20px] bg-[#1C1C1C] lg:max-w-none lg:rounded-[32px]">
            {/* Aurora background */}
            <div className="pointer-events-none absolute inset-0 opacity-40">
              <Aurora
                colorStops={['#A8D94A', '#C8E87A', '#7BC42E']}
                amplitude={1.2}
                blend={0.6}
                speed={0.4}
              />
            </div>

            <div className="relative px-6 py-10 lg:px-8 lg:py-14 xl:px-[100px] xl:py-[80px]">
              <div className="relative flex flex-col items-center gap-8 text-center lg:gap-8">
                {/* Title + Subtitle group */}
                <div className="flex w-full flex-col items-center gap-3 lg:gap-4">
                  <h2 className="w-full text-[28px] font-bold leading-[1.2] tracking-[-1.2px] text-white lg:max-w-[560px] lg:text-[44px] xl:max-w-[700px] xl:text-[56px] xl:leading-[1.05] xl:tracking-[-2px]">
                    Ready to own<br />your digital future?
                  </h2>
                  <p className="w-full text-[14px] leading-[1.6] text-[#9A9A9A] lg:max-w-[460px] lg:text-base xl:max-w-[560px] xl:text-[18px]">
                    Join 180,000+ builders, traders, and creators already on Nexus. Free to start, sovereign by design.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex w-full flex-col gap-2.5 lg:flex-row lg:justify-center lg:gap-3 xl:gap-4">
                  <a
                    className="flex w-full items-center justify-center rounded-[40px] bg-[#C8E87A] px-6 py-3.5 text-[16px] font-semibold text-[#1C1C1C] transition-all duration-200 hover:scale-[1.02] hover:brightness-105 active:scale-[0.98] lg:w-auto lg:px-[36px] lg:py-[16px]"
                    href="#"
                  >
                    Get Started — It's Free
                  </a>
                  <a
                    className="flex w-full items-center justify-center rounded-[40px] border border-white/30 bg-white/10 px-6 py-[13px] text-[16px] font-medium text-white transition-all duration-200 hover:bg-white/20 active:scale-[0.98] lg:w-auto lg:px-[35px] lg:py-[15px]"
                    href="#"
                  >
                    Schedule a Demo
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  );
}
