import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
  CheckCircle,
  Star,
} from "lucide-react";
import Navigation from "@/components/navigation";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Empowering Your{" "}
              <span className="text-[rgb(51,72,102)]">Career Journey</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Tailored job consultancy solutions for ambitious professionals.
              Connect with top employers and discover opportunities with
              guidance, transparency, and unwavering support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/consultation">
                <Button
                  size="lg"
                  className="bg-[rgb(51,72,102)] hover:bg-[rgb(26, 56, 98)] text-white px-8 py-4 text-lg"
                >
                  Schedule a Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-[rgb(51,72,102)] text-[rgb(51,72,102)] hover:bg-blue-50 px-8 py-4 text-lg bg-transparent"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-serif font-black text-gray-900 mb-6">
                Who We Are
              </h2>
              <p className="text-lg text-gray-600 mb-6 font-sans leading-relaxed">
                AGR Services began with a simple yet powerful vision: to connect
                the right talent with the right opportunities. What started as a
                boutique agency serving a select group of clients has evolved
                into a trusted recruitment partner for businesses across
                industries. Our journey has been defined by successful
                placements, strong ethical standards, and a relentless focus on
                client and candidate success. Through changing job markets,
                evolving industry demands, and economic shifts, we have remained
                committed to delivering reliable and effective hiring solutions.
                Today, we have supported hundreds of organizations and helped
                countless professionals advance their careers. Every client we
                serve receives personalized attention and tailored recruitment
                strategies designed to meet their unique hiring needs.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-[rgb(51,72,102)]">
                    20+
                  </div>
                  <div className="text-sm text-gray-600 font-sans">
                    Years Experience
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-[rgb(51,72,102)]">
                    1000+
                  </div>
                  <div className="text-sm text-gray-600 font-sans">
                    Successful Placements
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-serif font-black text-[rgb(51,72,102)]">
                    95%
                  </div>
                  <div className="text-sm text-gray-600 font-sans">
                    Client Satisfaction Rate
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="/pms-img-2.jpg"
                alt="Professional financial advisors"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our PMS */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Why Choose AGR?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              Our mission is to guide your talent toward its true destination.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Talent Matching */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-[rgb(51,72,102)]" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Talent Matching
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  We connect qualified candidates with the right opportunities,
                  ensuring a perfect fit for both employers and job seekers.
                </p>
              </CardContent>
            </Card>

            {/* Career Guidance */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="h-8 w-8 text-amber-600" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Career Guidance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  Personalized support for job seekers, from resume optimization
                  to interview preparation and professional growth strategies.
                </p>
              </CardContent>
            </Card>

            {/* Employer Support */}
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="h-8 w-8 text-[rgb(51,72,102)]" />
                </div>
                <CardTitle className="text-xl font-serif font-bold">
                  Employer Support
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 font-sans text-center">
                  Assistance for companies in sourcing top talent, conducting
                  assessments, and building high-performing teams efficiently.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="philosophy" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Our Recruitment Philosophy
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              We believe in transparency, integrity, and dedication to
              connecting talent with opportunity.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Candidate-Centric Approach
                    </h3>
                    <p className="text-gray-600 font-sans">
                      We prioritize understanding each candidate’s skills,
                      aspirations, and career goals to ensure the right fit.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Employer Alignment
                    </h3>
                    <p className="text-gray-600 font-sans">
                      We work closely with companies to understand culture, role
                      requirements, and team dynamics for optimal hiring.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Strategic Talent Solutions
                    </h3>
                    <p className="text-gray-600 font-sans">
                      From screening and assessments to placement and
                      onboarding, we provide end-to-end recruitment solutions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <CheckCircle className="h-6 w-6 text-[rgb(51,72,102)] mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                      Transparent Communication
                    </h3>
                    <p className="text-gray-600 font-sans">
                      Regular updates and open dialogue with both candidates and
                      employers to ensure clarity and trust throughout the
                      hiring process.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <img
                src="/images/pms-img-1.jpg"
                alt="Investment analysis"
                className="rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-sans">
              Hear from candidates and employers who have achieved their goals
              with our recruitment services.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-amber-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "Thanks to their guidance, I secured a great job overseas
                  within a few weeks. The process was smooth and very
                  professional."
                </p>
                <div className="flex items-center">
                  <img
                    src="/images/avatar/avatar-1.jpg"
                    alt="Client"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-serif font-bold text-gray-900">
                      Ali Raza
                    </div>
                    <div className="text-sm text-gray-600 font-sans">
                      Electrical Technician
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 2 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-amber-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "Their team helped me improve my resume and prepared me for
                  interviews. I finally landed a job that matches my skills."
                </p>
                <div className="flex items-center">
                  <img
                    src="/images/avatar/avatar-4.jpg"
                    alt="Client"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-serif font-bold text-gray-900">
                      Sara Khan
                    </div>
                    <div className="text-sm text-gray-600 font-sans">
                      HR Executive
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Testimonial 3 */}
            <Card className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 text-amber-500 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 font-sans mb-4 italic">
                  "We were able to hire skilled candidates quickly through their
                  agency. Their process is efficient and highly reliable."
                </p>
                <div className="flex items-center">
                  <img
                    src="/images/avatar/avatar-5.jpg"
                    alt="Client"
                    className="w-12 h-12 rounded-full mr-4"
                  />
                  <div>
                    <div className="font-serif font-bold text-gray-900">
                      Ahmed Malik
                    </div>
                    <div className="text-sm text-gray-600 font-sans">
                      Business Owner
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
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
