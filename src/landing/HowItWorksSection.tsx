import FadeContent from '../components/FadeContent';

const steps = [
  {
    number: '01',
    title: 'Connect Your Wallet',
    description: 'Link any EVM or non-EVM wallet in seconds. No new accounts, no friction — just your existing keys.',
  },
  {
    number: '02',
    title: 'Choose Your Network',
    description: 'Select from 40+ supported chains. Nexus handles routing, fees, and finality automatically behind the scenes.',
  },
  {
    number: '03',
    title: 'Transact Freely',
    description: 'Bridge, swap, stake, and deploy — all in one unified interface with real-time confirmation and audit trails.',
  },
];

export default function HowItWorksSection() {
  return (
    <FadeContent className="w-full bg-[#F7F7F4]">
      <section>
        <div className="mx-auto max-w-[1440px] px-5 py-14 font-inter lg:px-12 lg:py-20 xl:px-20 xl:py-[100px]">
          <div className="flex flex-col gap-8 lg:gap-[72px]">
            <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
              <div className="flex max-w-[600px] flex-col gap-3 lg:text-left">
                <div className="text-[12px] font-semibold tracking-[2px] text-[#9A9A9A]">HOW IT WORKS</div>
                <h2 className="text-[28px] font-bold leading-[1.1] tracking-[-0.8px] text-[#1C1C1C] lg:text-[40px] lg:tracking-[-1.2px] xl:text-[48px] xl:tracking-[-1.5px]">
                  Three steps to<br />go fully on-chain
                </h2>
              </div>
              <p className="hidden max-w-[320px] text-[15px] leading-[1.5] text-[#9A9A9A] lg:block lg:text-right">
                Simple by design. Powerful by default.
              </p>
            </div>

            <div className="h-px w-full bg-[#E8E5E0]" aria-hidden="true" />

            <div className="flex flex-col lg:flex-row lg:items-stretch">
              {steps.map((step, i) => (
                <div key={step.number} className="contents">
                  <FadeContent
                    delay={i * 0.15}
                    className={`flex flex-1 flex-col gap-4 py-6 lg:gap-6 lg:py-0 ${
                      i === 0 ? 'lg:pr-12' : i === steps.length - 1 ? 'lg:pl-12' : 'lg:px-12'
                    }`}
                  >
                    <div className="text-[48px] font-bold leading-none tracking-[-3px] text-[#C8E87A] lg:text-[64px]">
                      {step.number}
                    </div>
                    <div className="text-[18px] font-semibold tracking-[-0.3px] text-[#1C1C1C] lg:text-[20px]">
                      {step.title}
                    </div>
                    <p className="text-[14px] leading-[1.6] text-[#6B6B6B] lg:text-[15px]">
                      {step.description}
                    </p>
                  </FadeContent>

                  {i < steps.length - 1 && (
                    <>
                      <div className="h-px w-full bg-[#E8E5E0] lg:hidden" aria-hidden="true" />
                      <div className="hidden w-px shrink-0 self-stretch bg-[#E8E5E0] lg:block" aria-hidden="true" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  );
}
