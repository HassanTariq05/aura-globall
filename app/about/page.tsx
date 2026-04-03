import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Award, Shield, Target } from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              About{" "}
              <span className="text-[rgb(51,72,102)]">
                Aura Global Recruitment
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              A Better Career for a Brighter Future. We connect world-class
              companies with top-tier professionals. Our mission is to guide
              your talent toward its true destination.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-black text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6 font-sans leading-relaxed">
                AGR Services began with a simple yet powerful vision: to connect
                the right talent with the right opportunities. What started as a
                boutique agency serving a select group of clients has evolved
                into a trusted recruitment partner for businesses across
                industries. Our journey has been defined by successful
                placements, strong ethical standards, and a relentless focus on
                client and candidate success.
              </p>
              <p className="text-lg text-gray-600 mb-6 font-sans leading-relaxed">
                Through changing job markets, evolving industry demands, and
                economic shifts, we have remained committed to delivering
                reliable and effective hiring solutions. Today, we have
                supported hundreds of organizations and helped countless
                professionals advance their careers.
              </p>
              <p className="text-lg text-gray-600 mb-8 font-sans leading-relaxed">
                Every client we serve receives personalized attention and
                tailored recruitment strategies designed to meet their unique
                hiring needs.
              </p>
            </div>
            <div className="relative">
              <img
                src="/images/pms-img-1.jpg"
                alt="PMS Investment Services office"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              The principles that guide every decision we make and every
              relationship we build.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[rgb(51,72,102)]" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Integrity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  We uphold the highest standards of honesty and transparency in
                  every interaction, building trust with both clients and
                  candidates.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-amber-600" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Excellence
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  We strive for excellence in every placement, combining
                  industry expertise with a commitment to delivering
                  high-quality results.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-[rgb(51,72,102)]" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Client Focus
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  We prioritize our clients’ needs by providing tailored
                  recruitment solutions and dedicated support to help them
                  achieve their hiring goals.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section id="team" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              Meet the experienced professionals who drive our recruitment
              strategies and build strong relationships with both clients and
              candidates.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar-1.jpg"
                  alt="Rajesh Mehta"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Muhammad Taha
                </h3>
                <p className="text-[rgb(51,72,102)] font-sans mb-4">
                  Founder & CEO
                </p>
                <p className="text-gray-600 font-sans text-sm">
                  Experienced recruitment leader with a strong track record in
                  talent acquisition and workforce solutions. Specializes in
                  building high-performing teams, strategic hiring, and
                  connecting top talent with the right opportunities across
                  industries.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar-4.jpg"
                  alt="Priya Sharma"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Muhammad Talha
                </h3>
                <p className="text-[rgb(51,72,102)] font-sans mb-4">
                  Chief Investment Officer
                </p>
                <p className="text-gray-600 font-sans text-sm">
                  Over 20 years of experience in recruitment and talent
                  strategy. Expert in workforce planning, candidate assessment,
                  and delivering efficient hiring solutions tailored to
                  organizational needs.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <img
                  src="/images/avatar/avatar-3.jpg"
                  alt="Amit Kumar"
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-serif font-bold text-gray-900 mb-2">
                  Muhammad Arif
                </h3>
                <p className="text-[rgb(51,72,102)] font-sans mb-4">
                  Head of Consultancy
                </p>
                <p className="text-gray-600 font-sans text-sm">
                  Over 10 years of experience in recruitment consultancy and
                  talent advisory. Specializes in workforce planning, career
                  guidance, and helping organizations align hiring strategies
                  with business objectives.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Our Recruitment Approach
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              A structured, insight-driven methodology designed to deliver
              consistent hiring success across industries.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Rigorous Candidate Screening
                    </h3>
                    <p className="text-gray-600 font-sans">
                      Our hiring decisions are backed by thorough candidate
                      evaluation, skills assessment, and role-specific analysis
                      to ensure the best fit.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Quality-Focused Hiring
                    </h3>
                    <p className="text-gray-600 font-sans">
                      We prioritize long-term value by connecting organizations
                      with candidates who align with both skill requirements and
                      company culture.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Active Talent Management
                    </h3>
                    <p className="text-gray-600 font-sans">
                      Continuous engagement with talent pools and proactive
                      sourcing to adapt to evolving hiring needs and market
                      trends.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Long-term Partnerships
                    </h3>
                    <p className="text-gray-600 font-sans">
                      We build lasting relationships with clients and
                      candidates, focusing on sustainable growth and career
                      development beyond just placements.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/pms-img-1.jpg"
                alt="Investment research and analysis"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Our Track Record
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              Results that reflect our commitment to successful hiring and
              long-term partnerships.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-[rgb(51,72,102)] mb-2">
                20+
              </div>
              <div className="text-gray-600 font-sans">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-[rgb(51,72,102)] mb-2">
                1000+
              </div>
              <div className="text-gray-600 font-sans">
                Successful Placements
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-[rgb(51,72,102)] mb-2">
                200+
              </div>
              <div className="text-gray-600 font-sans">Satisfied Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-serif font-black text-[rgb(51,72,102)] mb-2">
                95%
              </div>
              <div className="text-gray-600 font-sans">
                Client Satisfaction Rate
              </div>
            </div>
          </div>
        </div>
      </section>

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
