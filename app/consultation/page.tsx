import Navigation from "@/components/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Clock,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";

export default function ConsultationPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gray-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-serif font-black text-gray-900 mb-6">
              Schedule Your{" "}
              <span className="text-[rgb(51,72,102)]">Consultation</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto font-sans">
              Take the first step towards your next career opportunity. Book a
              complimentary consultation with our recruitment experts to discuss
              your skills, career goals, and discover how we can help you find
              the right job.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Consultation Form */}
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="text-3xl font-serif font-bold text-gray-900">
                  Book Your Consultation
                </CardTitle>
                <p className="text-gray-600 font-sans">
                  Fill out the form below and we'll get back to you within 24
                  hours to schedule your personalized consultation.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="font-sans">
                        First Name *
                      </Label>
                      <Input
                        id="firstName"
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="font-sans">
                        Last Name *
                      </Label>
                      <Input
                        id="lastName"
                        placeholder="Enter your last name"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="font-sans">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter your email address"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone" className="font-sans">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+92 310 0009574"
                      required
                    />
                  </div>

                  <Button className="w-full bg-cyan-600 hover:bg-cyan-700 text-white py-3 text-lg font-sans">
                    Submit
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Consultation Information */}
            <div className="space-y-8">
              {/* What to Expect */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif font-bold text-gray-900">
                    What to Expect
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-gray-900 mb-1">
                        Career Assessment
                      </h3>
                      <p className="text-gray-600 font-sans text-sm">
                        We'll review your skills, experience, and career goals
                        to understand your ideal job fit.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-gray-900 mb-1">
                        Personalized Job Strategy
                      </h3>
                      <p className="text-gray-600 font-sans text-sm">
                        Receive tailored guidance on job opportunities, resume
                        optimization, and interview preparation.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <CheckCircle className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <h3 className="font-serif font-bold text-gray-900 mb-1">
                        No Obligation
                      </h3>
                      <p className="text-gray-600 font-sans text-sm">
                        This consultation is completely free with no commitment
                        required — your career goals come first.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif font-bold text-gray-900">
                    Contact Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-gray-900">
                        Phone
                      </p>
                      <p className="text-gray-600 font-sans">+92 310 0009574</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-gray-900">
                        Email
                      </p>
                      <p className="text-gray-600 font-sans">
                        auraglobalrec@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-gray-900">
                        Office
                      </p>
                      <p className="text-gray-600 font-sans">
                        Near Genral Hospital, Chungi Amar Sidhu, Lahore,
                        Pakistan
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-cyan-100 rounded-full flex items-center justify-center">
                      <Clock className="h-5 w-5 text-[rgb(51,72,102)]" />
                    </div>
                    <div>
                      <p className="font-serif font-bold text-gray-900">
                        Hours
                      </p>
                      <p className="text-gray-600 font-sans">
                        Mon-Fri: 9 AM - 10 PM
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card className="border-0 shadow-lg bg-gradient-to-br from-cyan-50 to-amber-50">
                <CardContent className="pt-6">
                  <div className="text-center space-y-4">
                    <TrendingUp className="h-12 w-12 text-[rgb(51,72,102)] mx-auto" />
                    <h3 className="text-xl font-serif font-bold text-gray-900">
                      Why Choose Us?
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div>
                        <div className="text-2xl font-serif font-black text-[rgb(51,72,102)]">
                          20+
                        </div>
                        <div className="text-sm text-gray-600 font-sans">
                          Years Experience
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-serif font-black text-[rgb(51,72,102)]">
                          1000+
                        </div>
                        <div className="text-sm text-gray-600 font-sans">
                          Successful Placements
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-serif font-black text-[rgb(51,72,102)]">
                          200+
                        </div>
                        <div className="text-sm text-gray-600 font-sans">
                          Satisfied Clients
                        </div>
                      </div>
                      <div>
                        <div className="text-2xl font-serif font-black text-[rgb(51,72,102)]">
                          95%
                        </div>
                        <div className="text-sm text-gray-600 font-sans">
                          Client Satisfaction Rate
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-serif font-black text-gray-900 mb-4">
              Consultation FAQs
            </h2>
            <p className="text-lg text-gray-600 font-sans">
              Common questions about our consultation process.
            </p>
          </div>
          <div className="space-y-6">
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                  How long is the consultation?
                </h3>
                <p className="text-gray-600 font-sans">
                  Initial consultations typically last 45-60 minutes, giving us
                  enough time to understand your needs and provide meaningful
                  insights.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                  Is there any cost for the consultation?
                </h3>
                <p className="text-gray-600 font-sans">
                  No, the initial consultation is completely complimentary. We
                  believe in demonstrating our value before asking for your
                  business.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-6">
                <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
                  What happens after the consultation?
                </h3>
                <p className="text-gray-600 font-sans">
                  We'll provide you with a detailed proposal outlining our
                  recommended strategy, fee structure, and next steps. You'll
                  have time to review everything before making any decisions.
                </p>
              </CardContent>
            </Card>
          </div>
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
