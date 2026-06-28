import { FadeIn } from "./ui/FadeIn";
const skills = [
  {
    category: "Digital Marketing",
    items: ["Facebook Ads", "Google Ads Campaigns", "Influencer Marketing", "DM Marketing"]
  },
  {
    category: "AI Tools Mastery",
    items: ["ChatGPT", "Google Veo 3", "AI Prompt Writing", "Voice-over AI", "AI Song Making", "AI Face Swapping"]
  },
  {
    category: "Content Creation",
    items: ["Video Editing (Basic & 3D)", "Canva Master", "Poster & Thumbnail Design", "Photo Editing", "AI Visuals"]
  },
  {
    category: "Web & E-Commerce",
    items: ["E-commerce Building", "Domain & Hosting", "Dropshipping", "Logo Design & Animation"]
  }
];

export default function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[var(--color-brut-bg)] border-y-4 border-[var(--color-brut-dark)] relative z-10 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="font-heading text-4xl md:text-6xl font-black text-[var(--color-brut-dark)] uppercase mb-12">About Me</h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mb-16">
              <p className="text-[var(--color-brut-dark)] font-medium leading-relaxed text-xl mb-6">
                I am a highly creative Digital Marketing Specialist with hands-on experience in leveraging modern AI tools and 
                digital platforms to build brands. From executing targeted Facebook and Google ad campaigns to producing
                cutting-edge AI visuals and videos, I believe in combining smart automation with creative story-telling for real business growth.
              </p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                    <div className="brutalist-card p-4 flex flex-col justify-center bg-[var(--color-brut-orange)]">
                      <span className="block text-[var(--color-brut-bg)] font-black uppercase mb-1">Languages</span>
                      <span className="text-sm text-[var(--color-brut-bg)] font-bold">Urdu, Hindi, Kannada, English</span>
                    </div>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => {
              const bgColors = ['bg-[#FF90E8]', 'bg-[var(--color-brut-green)]', 'bg-[var(--color-brut-yellow)]', 'bg-[var(--color-brut-orange)]'];
              const bgColor = bgColors[idx % bgColors.length];
              return (
              <FadeIn key={skillGroup.category} delay={0.2 + idx * 0.1}>
                  <div className={`brutalist-card p-6 h-full flex flex-col ${bgColor}`}>
                    <h3 className="font-heading text-2xl font-black text-[var(--color-brut-dark)] uppercase mb-4 bg-white border-2 border-[var(--color-brut-dark)] inline-block px-3 py-1 shadow-[2px_2px_0px_#1A1A1A] w-fit">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {skillGroup.items.map((item) => (
                        <span key={item} className="px-3 py-1.5 bg-white text-[var(--color-brut-dark)] border-2 border-[var(--color-brut-dark)] shadow-[2px_2px_0px_#1A1A1A] font-bold text-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
              </FadeIn>
            )})}
          </div>
        </div>
      </div>
    </section>
  );
}
