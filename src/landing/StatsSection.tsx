import FadeContent from '../components/FadeContent';
import CountUp from '../components/CountUp';

const stats = [
  { value: '$14.2B', label: 'Total Value Locked' },
  { value: '280M+', label: 'Transactions Processed' },
  { value: '40+', label: 'Chains Connected' },
  { value: '99.98%', label: 'Protocol Uptime' },
];

export default function StatsSection() {
  return (
    <FadeContent className="w-full">
      <section className="w-full">
        <div className="relative w-full overflow-hidden border border-[#E8E5E0] bg-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url('/assets/273572a501904da16f7130e451635c3a.jpg')" }}
          />
          <div className="relative mx-auto max-w-[1440px] px-5 py-8 lg:px-12 lg:py-9 xl:px-20 xl:py-12">
            <div className="flex flex-col gap-6 lg:grid lg:grid-cols-4 lg:gap-8">
              {stats.map(({ value, label }) => (
                <div key={label} className="flex w-full flex-row items-center justify-between gap-3 lg:flex-col lg:justify-center lg:gap-1">
                  <CountUp
                    value={value}
                    className="text-2xl font-bold tracking-[-1px] text-black lg:text-[32px]"
                  />
                  <div className="text-right text-[13px] font-normal text-black lg:text-center">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </FadeContent>
  );
}
