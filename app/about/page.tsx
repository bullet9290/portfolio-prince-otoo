import { Metadata } from 'next'
import Image from 'next/image'
import SectionHeading from '@/components/ui/SectionHeading'
import SkillCard from '@/components/ui/SkillCard'
import { skills } from '@/lib/skills'

export const metadata: Metadata = {
  title: 'About Me | Prince Essel',
  description: 'Creative and detail-oriented Full-Stack Software Engineer skilled in React, React Native, Next.js, Node.js, NestJS, Laravel, MongoDB, PHP, and MySQL.',
}

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          title="About Me"
          subtitle="Get to know the person behind the code"
        />
        
        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {/* Profile column */}
          <div className="md:col-span-1">
            <div className="md:sticky md:top-24 text-center md:text-left">
              <div className="relative h-64 sm:h-80 w-full max-w-sm mx-auto md:max-w-none rounded-2xl overflow-hidden mb-6">
                <Image
                  src="/images/profile.jpg"
                  alt="Prince Essel"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 300px"
                />
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-900 dark:text-white">Otoo Prince Essel</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">Full-Stack Software Engineer</p>
              <div className="space-y-2 text-gray-600 dark:text-gray-400">
                <p>📍 Accra, Ghana</p>
                <p>✉️ kingsfordessel242@gmail.com</p>
                <p>📱 0244821278</p>
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="md:col-span-2 space-y-8">
            <section>
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Professional Summary</h4>
              <div className="prose dark:prose-invert max-w-none">
                <p>
                  Creative and detail-oriented Full-Stack Software Engineer with strong expertise in modern
                  front-end and back-end development as well as Mobile App Development. Proficient in{' '}
                  <strong>React, React Native, Next.js, Node.js, NestJS, Laravel, MongoDB</strong>, as well as{' '}
                  <strong>PHP and MySQL</strong>.
                </p>
                <p>
                  Experienced in building scalable web applications, RESTful APIs, and complete systems such
                  as ERPs, POS platforms, and interactive quiz tools. Passionate about clean architecture,
                  responsive UI/UX, and writing maintainable, secure code.
                </p>
              </div>
            </section>

            {/* Technical Skills - full grid */}
            <section>
              <h4 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Technical Skills</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
                {skills.map((skill, index) => (
                  <SkillCard
                    key={skill.name}
                    name={skill.name}
                    iconName={skill.iconName}
                    color={skill.color}
                    delay={index * 0.05}
                  />
                ))}
              </div>
            </section>

            <section>
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Experience</h4>
              <div className="space-y-6">
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">Junior Software Engineer — National Service</h5>
                  <p className="text-primary mb-2">University of Professional Studies, Accra (UPSA) | Nov 2025 – Oct 2026</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Developed and supported high-availability (HA) systems using CentOS Linux and Nginx for load balancing and improved system reliability</li>
                    <li>Configured and maintained Nginx load balancers to distribute application traffic across multiple servers and reduce single points of failure</li>
                    <li>Contributed to the development of an ISTD Help Desk and Ticketing System to streamline issue reporting, ticket assignment, tracking, and resolution</li>
                    <li>Designed and implemented software solutions to support IT service management and internal operational workflows</li>
                    <li>Assisted with server configuration, deployment, troubleshooting, and system maintenance in a production environment</li>
                    <li>Collaborated with IT and development teams to identify technical issues, implement solutions, and maintain reliable services</li>
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 dark:text-white">Assistant Software Engineer (Intern)</h5>
                  <p className="text-primary mb-2">Ghana Atomic Energy Commission (GAEC) | Sep 2024 – Nov 2024</p>
                  <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
                    <li>Built and maintained responsive web applications using HTML, CSS, JavaScript, and PHP</li>
                    <li>Developed dynamic interfaces using AJAX and JSON</li>
                    <li>Collaborated with design teams to convert mockups into interactive, cross-device compatible websites</li>
                    <li>Optimized existing web applications for performance and security</li>
                  </ul>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Education</h4>
              <div>
                <h5 className="font-semibold text-gray-900 dark:text-white">Bachelor of Science in Software Engineering</h5>
                <p className="text-primary mb-2">Ghana Communication Technology University (GCTU), Accra | 2025</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}