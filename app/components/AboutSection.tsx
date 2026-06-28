import { FadeIn } from "./ui/FadeIn";
import ElectricBorder from "./ElectricBorder";
import Hyperspeed from "./Hyperspeed";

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
    <section id="about" className="py-24 bg-black border-y border-white/5 relative z-10 overflow-hidden">
      <Hyperspeed
        effectOptions={{
          "distortion":"turbulentDistortion",
          "length":400,
          "roadWidth":10,
          "islandWidth":2,
          "lanesPerRoad":3,
          "fov":90,
          "fovSpeedUp":150,
          "speedUp":2,
          "carLightsFade":0.4,
          "totalSideLightSticks":20,
          "lightPairsPerRoadWay":40,
          "shoulderLinesWidthPercentage":0.05,
          "brokenLinesWidthPercentage":0.1,
          "brokenLinesLengthPercentage":0.5,
          "lightStickWidth":[0.12,0.5],
          "lightStickHeight":[1.3,1.7],
          "movingAwaySpeed":[60,80],
          "movingCloserSpeed":[-120,-160],
          "carLightsLength":[12,80],
          "carLightsRadius":[0.05,0.14],
          "carWidthPercentage":[0.3,0.5],
          "carShiftX":[-0.8,0.8],
          "carFloorSeparation":[0,5],
          colors: {
            roadColor: 0x080808,
            islandColor: 0x0a0a0a,
            background: 0x000000,
            shoulderLines: 0x131318,
            brokenLines: 0x131318,
            leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
            rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
            sticks: 0x03b3c3
          }
        }}
      />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12">About Me</h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="mb-16">
              <p className="text-gray-300 leading-relaxed text-lg mb-6">
                I am a highly creative Digital Marketing Specialist with hands-on experience in leveraging modern AI tools and 
                digital platforms to build brands. From executing targeted Facebook and Google ad campaigns to producing
                cutting-edge AI visuals and videos, I believe in combining smart automation with creative story-telling for real business growth.
              </p>
              
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                  <ElectricBorder color="#22d3ee" speed={0.5} chaos={0.15} style={{ borderRadius: 12 }}>
                    <div className="p-4 rounded-xl bg-white/5 backdrop-blur-xl shadow-2xl h-full flex flex-col justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-xl" />
                      <span className="block text-cyan-400 font-semibold mb-1">Languages</span>
                      <span className="text-sm text-gray-300">Urdu, Hindi, Kannada, English</span>
                    </div>
                  </ElectricBorder>
              </div>
            </div>
          </FadeIn>

          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skillGroup, idx) => (
              <FadeIn key={skillGroup.category} delay={0.2 + idx * 0.1}>
                <ElectricBorder color="#a855f7" speed={0.5} chaos={0.15} style={{ borderRadius: 16 }}>
                  <div className="bg-white/5 backdrop-blur-xl shadow-2xl rounded-2xl p-6 h-full transition-colors hover:bg-white/10 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none rounded-2xl" />
                    <h3 className="text-xl font-semibold text-white mb-4">{skillGroup.category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((item) => (
                        <span key={item} className="px-3 py-1.5 bg-black/40 text-gray-200 rounded-lg text-sm border border-white/10 hover:border-white/30 transition-colors shadow-inner">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </ElectricBorder>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
