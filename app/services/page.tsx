import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Shield,
  TrendingUp,
  Users,
  Calculator,
  ArrowRight,
  CheckCircle,
  Target,
  PieChart,
  Badge,
} from "lucide-react";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    {
      slug: "portfolio-management",
      title: "Passport Assistance",
      description:
        "We guide you through the entire passport application process, ensuring all documents are complete and submitted correctly for a hassle-free experience.",
      icon: PieChart,
      color: "cyan",
      features: [
        "Diversified Investment Strategy",
        "Regular Rebalancing",
        "Performance Monitoring",
        "Risk Management",
      ],
      minInvestment: "₹25 Lakhs",
      managementFee: "1.5% - 2.5%",
    },
    {
      slug: "wealth-planning",
      title: "Visa Processing",
      description:
        "Expert support for visa documentation, submission, and tracking, helping you secure your work or travel visa smoothly and on time.",
      icon: Target,
      color: "amber",
      features: [
        "Goal-Based Planning",
        "Retirement Planning",
        "Estate Planning",
        "Insurance Review",
      ],
      minInvestment: "₹10 Lakhs",
      managementFee: "Consultation Based",
    },
    {
      slug: "risk-assessment",
      title: "Sponsorship & Protector Charges",
      description:
        "Transparent handling of sponsorship and protector requirements, ensuring compliance with legal and employer obligations.",
      icon: Shield,
      color: "cyan",
      features: [
        "Risk Profiling",
        "Stress Testing",
        "Scenario Analysis",
        "Risk Mitigation",
      ],
      minInvestment: "₹5 Lakhs",
      managementFee: "₹25,000 - ₹50,000",
    },
    {
      slug: "tax-optimization",
      title: "Job Consultancy",
      description:
        "Personalized career guidance, job matching, and placement services to connect you with the right opportunities locally and abroad.",
      icon: Calculator,
      color: "amber",
      features: [
        "Tax-Loss Harvesting",
        "Asset Location",
        "Tax-Efficient Investing",
        "Compliance Support",
      ],
      minInvestment: "₹15 Lakhs",
      managementFee: "0.5% - 1.0%",
    },
    {
      slug: "tax-optimization2",
      title: "Overseas Recruitment Support",
      description:
        "Assistance for candidates seeking jobs abroad, including documentation, compliance guidance, and placement support.",
      icon: Badge,
      color: "amber",
      features: [
        "Tax-Loss Harvesting",
        "Asset Location",
        "Tax-Efficient Investing",
        "Compliance Support",
      ],
      minInvestment: "₹15 Lakhs",
      managementFee: "0.5% - 1.0%",
    },
    {
      slug: "tax-optimization3",
      title: "Employer Advisory Services",
      description:
        "Helping organizations design effective recruitment strategies, onboarding processes, and workforce planning.",
      icon: Target,
      color: "amber",
      features: [
        "Tax-Loss Harvesting",
        "Asset Location",
        "Tax-Efficient Investing",
        "Compliance Support",
      ],
      minInvestment: "₹15 Lakhs",
      managementFee: "0.5% - 1.0%",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Our <span className="text-[rgb(51,72,102)]">Services</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Comprehensive career guidance and job placement services designed
              to help you achieve your professional goals with confidence and
              peace of mind.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              const bgColor =
                service.color === "cyan" ? "bg-cyan-100" : "bg-amber-100";
              const textColor =
                service.color === "cyan"
                  ? "text-[rgb(51,72,102)]"
                  : "text-amber-600";
              const borderColor =
                service.color === "cyan"
                  ? "border-cyan-600"
                  : "border-amber-600";

              return (
                <Card
                  key={service.slug}
                  className="border-0 shadow-xl hover:shadow-2xl transition-shadow"
                >
                  <CardHeader className="pb-4">
                    <div
                      className={`w-16 h-16 ${bgColor} rounded-full flex items-center justify-center mb-4`}
                    >
                      <IconComponent className={`h-8 w-8 ${textColor}`} />
                    </div>
                    <CardTitle className="text-2xl font-serif font-bold text-gray-900">
                      {service.title}
                    </CardTitle>
                    <p className="text-gray-600 font-sans leading-relaxed">
                      {service.description}
                    </p>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      {/* Why Choose Our Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Why Choose Our Recruitment Services?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              We combine years of recruitment expertise with personalized
              solutions to connect top talent with the right opportunities.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <TrendingUp className="h-16 w-16 text-[rgb(51,72,102)] mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Proven Track Record
                </h3>
                <p className="text-gray-600 font-sans">
                  Successfully placed hundreds of candidates across industries,
                  building long-term relationships with clients and talent.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <Users className="h-16 w-16 text-amber-600 mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Personalized Approach
                </h3>
                <p className="text-gray-600 font-sans">
                  Tailored recruitment strategies to match candidate skills with
                  your company’s unique hiring needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-8 pb-8">
                <Shield className="h-16 w-16 text-[rgb(51,72,102)] mx-auto mb-4" />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Compliance & Transparency
                </h3>
                <p className="text-gray-600 font-sans">
                  We follow all legal and regulatory requirements for hiring,
                  ensuring safe, ethical, and transparent recruitment processes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      {/* CTA Section */}
      <section className="py-20 bg-[rgb(246,202,100)]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-black text-black mb-4">
            Ready to Elevate Your Hiring?
          </h2>
          <p className="text-xl text-black mb-8 font-sans">
            Partner with our recruitment consultancy to attract top talent and
            streamline your hiring process with tailored, expert solutions.
          </p>
          <Link href="/consultation">
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-100 hover:text-black px-8 py-4 text-lg font-sans"
            >
              Schedule a Consultation
            </Button>
          </Link>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-serif font-black text-[rgb(246,202,100)] mb-4">
                Aura Global Recruitments
              </h3>
              <p className="text-gray-400 font-sans mb-4">
                Guiding your path to the world with expert visa consultancy,
                complete transparency, and unwavering trust.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-serif font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 font-sans">
                <li>
                  <Link
                    href="/about"
                    className="hover:text-[rgb(246,202,100)] transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#team"
                    className="hover:text-[rgb(246,202,100)] transition-colors"
                  >
                    Our Team
                  </Link>
                </li>

                <li>
                  <Link
                    href="/consultation"
                    className="hover:text-[rgb(246,202,100)] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-serif font-bold mb-4">
                Contact Info
              </h4>
              <div className="space-y-4 font-sans">
                {/* Email */}
                <p className="text-lg font-semibold text-white bg-cyan-600 rounded-md px-4 py-3 inline-block hover:bg-cyan-700 transition duration-300 shadow-md">
                  📧{" "}
                  <a
                    href="mailto:info.auraglobalrec@gmail.com"
                    className="underline"
                  >
                    info.auraglobalrec@gmail.com
                  </a>
                </p>

                {/* Phone / Dialpad */}
                <p className="text-lg font-semibold text-white bg-blue-500 rounded-md px-4 py-3 inline-block hover:bg-blue-600 transition duration-300 shadow-md">
                  📞{" "}
                  <a href="tel:+923100009574" className="underline">
                    +92 310 0009574
                  </a>
                </p>

                {/* WhatsApp */}
                <p className="text-lg font-semibold text-white bg-teal-500 rounded-md px-4 py-3 inline-block hover:bg-teal-600 transition duration-300 shadow-md">
                  💬{" "}
                  <a
                    href="https://wa.me/923100009574?text=Hi,%20I%20am%20interested%20in%20job%20consultancy%20services"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Chat on WhatsApp
                  </a>
                </p>

                {/* Location */}
                <p className="text-lg font-semibold text-white bg-blue-400 rounded-md px-4 py-3 inline-block hover:bg-blue-500 transition duration-300 shadow-md">
                  📍{" "}
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=31.5204,74.3587"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    Near General Hospital, Chungi Amar Sidhu, Lahore, Pakistan
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-sans">
              © 2026 Aura Global Recruitments. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
