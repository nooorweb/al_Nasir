import SectionTitle from "../components/SectionTitle";
import Head from "next/head";
import Image from "next/image";
import {
  GraduationCap,
  Award,
  CheckCircle,
  Users,
  Briefcase,
  HeartHandshake,
  User,
  TrendingUp,
  Target,
} from "lucide-react";

export default function LeadershipPage() {
  const managerDetails = {
    name: "Mr. Sherman Ullah",
    position: "Manager",
    image: "/images/manager.jpeg",
    education: "BS in Pakistan Studies - University of Science and Technology, Bannu",
    about: "Mr. Sherman Ullah serves as the Manager of Global English Language & Computer Academy, Bannu. He has successfully completed his BS in Pakistan Studies from the University of Science and Technology, Bannu. With his academic background and strong management skills, he ensures smooth administration, effective coordination, and a professional learning environment for both students and instructors.",
    strengths: [
      { icon: Briefcase, text: "Strong Administrative Management" },
      { icon: Users, text: "Effective Team Coordination" },
      { icon: Award, text: "Academic Leadership" },
    ],
    contributions: [
      { icon: CheckCircle, text: "Ensuring Professional Learning Environment" },
      { icon: HeartHandshake, text: "Student & Instructor Support" },
      { icon: TrendingUp, text: "Academy Growth & Success" },
    ],
    quote: "My dedication and leadership play a key role in the continuous success and growth of the academy. I am committed to maintaining the highest standards of educational excellence and ensuring every student receives the support they need to succeed."
  };

  const handleManagerImageError = (e) => {
    e.target.src = "/images/placeholder-manager.jpg";
    e.target.alt = "Manager Image - Global English Language & Computer Academy Bannu";
  };

  return (
    <div className="bg-surface">
      <Head>
        <title>Leadership Team | Global English Language & Computer Academy Bannu</title>
        <meta
          name="description"
          content={`Meet ${managerDetails.name}, ${managerDetails.position} of The Global English Language & Computer Academy, Bannu.`}
        />
      </Head>

      {/* Header */}
      <div className="bg-white pt-24 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <SectionTitle as="h1" title="Our Leadership" description="Meet the visionaries guiding our academy towards excellence and innovation." className="mb-0" />
        </div>
      </div>

      {/* Manager Section */}
      <section className="py-section py-section bg-surface">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <SectionTitle title="Meet Our Manager" description="Ensuring a smooth, professional, and supportive learning environment for all." className="mb-0" />
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Manager Image */}
            <div className="relative w-full max-w-lg mx-auto">
              <div className="overflow-hidden rounded-2xl shadow-2xl">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={managerDetails.image}
                    alt={managerDetails.name}
                    fill
                    className="object-cover"
                    onError={handleManagerImageError}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 512px"
                  />
                </div>
              </div>
            </div>

            {/* Manager Information */}
            <div>
              <div className="mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-navy">
                  {managerDetails.name}
                </h3>
                <p className="text-lg text-primary font-semibold mt-1">{managerDetails.position}</p>
                <div className="flex items-center gap-2 text-body mt-2">
                  <GraduationCap className="w-4 h-4" />
                  <span className="text-sm">{managerDetails.education}</span>
                </div>
              </div>

              <div className="space-y-6">
                <div className="theme-card p-6">
                  <h4 className="text-lg font-bold text-navy mb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-primary" />
                    About the Manager
                  </h4>
                  <p className="text-body text-sm leading-relaxed">
                    {managerDetails.about}
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="theme-card p-6">
                    <h4 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-primary" />
                      Key Strengths
                    </h4>
                    <ul className="space-y-2 text-body">
                      {managerDetails.strengths.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <li key={index} className="flex items-start gap-2">
                            <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{item.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="theme-card p-6">
                    <h4 className="text-lg font-bold text-navy mb-4 flex items-center gap-2">
                      <Target className="w-5 h-5 text-primary" />
                      Key Contributions
                    </h4>
                    <ul className="space-y-2 text-body">
                      {managerDetails.contributions.map((item, index) => {
                        const Icon = item.icon;
                        return (
                          <li key={index} className="flex items-start gap-2">
                            <Icon className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{item.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>

                <div className="bg-surface rounded-2xl p-6 border border-border">
                  <p className="text-primary text-sm leading-relaxed italic">
                    "{managerDetails.quote}"
                  </p>
                  <p className="text-primary font-medium mt-3 text-sm text-right">
                    - {managerDetails.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}