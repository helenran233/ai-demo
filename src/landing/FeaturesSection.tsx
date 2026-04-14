import FadeContent from '../components/FadeContent';

const LayersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" stroke="#6AAF20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" stroke="#6AAF20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" stroke="#6AAF20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#6AAF20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ZapIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" stroke="#6AAF20" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const features = [
  {
    icon: <LayersIcon />,
    title: 'Cross-Chain Bridge',
    description: 'Move assets seamlessly between 40+ blockchains with sub-second finality and zero custodial risk.',
  },
  {
    icon: <ShieldIcon />,
    title: 'Sovereign Identity',
    description: 'Own your on-chain identity. No private keys stored, no centralized auth — just your wallet, your rules.',
  },
  {
    icon: <ZapIcon />,
    title: 'Instant Execution',
    description: 'Execute smart contracts across chains in a single atomic transaction. No waiting, no partial states.',
  },
];

export default function FeaturesSection() {
  return (
    <FadeContent className="mx-auto max-w-[1440px] px-5 lg:px-12 xl:px-20">
      <section>
        <div className="py-14 lg:py-20 xl:py-[100px]">
          <div className="mx-auto max-w-[700px] text-center">
            <div className="text-[12px] font-semibold tracking-[2px] text-[#9A9A9A]">CAPABILITIES</div>
            <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.8px] lg:mt-4 lg:text-[40px] lg:leading-[1.2] lg:tracking-[-1.2px] xl:text-[48px] xl:tracking-[-1.5px]">
              Everything you need<br />to build on-chain
            </h2>
            <p className="mt-2 text-[14px] leading-[1.6] text-[#6B6B6B] lg:mt-5 lg:text-[15px] xl:text-[17px]">
              From smart contract deployment to cross-chain messaging, Nexus provides the primitives every developer needs.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-6 xl:mt-16">
            {features.map(({ icon, title, description }, i) => (
              <FadeContent key={title} delay={i * 0.12}>
                <article className="flex flex-col gap-6 rounded-[20px] border border-[#E8E5E0] bg-white p-6 px-5 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.03)] transition-shadow duration-300 hover:shadow-[0_8px_32px_-4px_rgba(0,0,0,0.08)] lg:rounded-3xl lg:p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F0F9E0]">
                    {icon}
                  </div>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="text-[18px] font-semibold tracking-[-0.3px] text-[#1C1C1C]">{title}</h3>
                    <p className="text-[15px] leading-[1.6] text-[#6B6B6B]">{description}</p>
                  </div>
                </article>
              </FadeContent>
            ))}
          </div>
        </div>
      </section>
    </FadeContent>
  );
}
