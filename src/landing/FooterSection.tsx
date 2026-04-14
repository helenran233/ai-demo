import FadeContent from '../components/FadeContent';

const footerLinks = [
  { title: 'Protocol', links: ['Overview', 'Architecture', 'Security', 'Roadmap'] },
  { title: 'Developers', links: ['Documentation', 'SDK Reference', 'GitHub', 'Changelog'] },
  { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press'] },
];

export default function FooterSection() {
  return (
    <FadeContent className="mx-auto max-w-[1440px] px-5 lg:px-12 xl:px-20">
      <footer>
        <div className="border-t border-[#E8E5E0] py-10 pb-6 lg:pt-12 lg:pb-8 xl:pt-16 xl:pb-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-12 xl:gap-20">
            <div className="w-full lg:max-w-[280px]">
              <div className="flex items-center gap-2">
                <div className="h-[24px] w-[24px] rounded-[6px] bg-gradient-to-tr from-[#A8D94A] to-[#7BC42E]" />
                <div className="text-[16px] font-semibold tracking-[-0.5px]">nexus</div>
              </div>
              <p className="mt-4 text-[14px] leading-[1.6] text-[#9A9A9A]">
                The open protocol for a decentralized world. Built for builders, owned by everyone.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 lg:flex-1 lg:gap-8">
              {footerLinks.map(({ title, links }, i) => (
                <div key={title} className={i === footerLinks.length - 1 ? 'text-right lg:text-left' : ''}>
                  <div className="text-[13px] font-semibold tracking-[0.2px] text-[#1C1C1C]">{title}</div>
                  <div className="mt-3 flex flex-col gap-3 text-[14px] text-[#6B6B6B] lg:mt-4 lg:gap-4">
                    {links.map(link => (
                      <a key={link} href="#" className="transition-colors hover:text-[#1C1C1C]">{link}</a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#E8E5E0] pt-6 lg:mt-12 lg:flex-row lg:items-center lg:gap-6">
            <div className="text-[13px] text-[#BEBAB0]">© 2025 Nexus Protocol. All rights reserved.</div>
            <div className="flex flex-wrap gap-6 text-[13px]">
              <a className="text-[#9A9A9A] transition-colors hover:text-[#6B6B6B]" href="#">Privacy Policy</a>
              <a className="text-[#9A9A9A] transition-colors hover:text-[#6B6B6B]" href="#">Terms of Service</a>
              <a className="text-[#9A9A9A] transition-colors hover:text-[#6B6B6B]" href="#">Cookies</a>
            </div>
          </div>
        </div>
      </footer>
    </FadeContent>
  );
}
