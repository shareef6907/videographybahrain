import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Videography Services in Bahrain | Videography Bahrain',
  description:
    'Videography services in Bahrain for weddings, corporate, events, TVC, live streaming and podcasts. Equipment, process and choosing a videographer.',
  alternates: {
    canonical: '/videography-bahrain',
  },
  openGraph: {
    title: 'Videography Services in Bahrain | Videography Bahrain',
    description:
      'Videography services in Bahrain for weddings, corporate, events, TVC, live streaming and podcasts. Equipment, process and choosing a videographer.',
    url: 'https://www.videographybahrain.com/videography-bahrain',
    siteName: 'Videography Bahrain',
    type: 'article',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Videography services in Bahrain for weddings, corporate and event filming by Videography Bahrain',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Videography Services in Bahrain | Videography Bahrain',
    description:
      'Videography services in Bahrain for weddings, corporate, events, TVC, live streaming and podcasts. Equipment, process and choosing a videographer.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'What videography services are available in Bahrain?',
    a: 'The core work covers wedding films, corporate video production, event coverage, television commercials, multi-camera live streaming and podcast filming. On top of that we shoot documentary and brand content, executive interviews, training videos and product work. Each service has its own page, so you can read the detail for the kind of film you actually need rather than a generic list.',
  },
  {
    q: 'How much does videography cost in Bahrain?',
    a: 'There is no single price, and anyone quoting you one without knowing the brief is guessing. The cost is driven by the length of the shoot, how many cameras are needed, whether a crane, gimbal or lighting setup is required, whether a sound recordist is on site, how many locations are involved and how many edited versions you need from the same footage. Send us the date, the venue and what the film is for, and we will price the actual job.',
  },
  {
    q: 'Do you bring your own camera and lighting equipment?',
    a: 'Yes. We shoot on professional cinema cameras with a range of lenses, and we bring our own lighting and stabilised rigs, including crane, jib and gimbal setups for movement that needs to feel smooth and deliberate. Audio is recorded separately and professionally, because a beautifully shot film with unusable sound is not a usable film.',
  },
  {
    q: 'How long does a finished video take to deliver?',
    a: 'It depends on how much material was filmed and how many versions are being cut. A short interview or a single-camera piece is a different job from a two-day wedding with several cameras and a family edit alongside the main film. We confirm the delivery timeline with you before the shoot, and we tell you up front if the running order or the edit list changes the schedule.',
  },
  {
    q: 'Do you cover venues outside Manama?',
    a: 'Yes. We are based in Manama and travel across Bahrain for full shoots. Manama, Riffa, Muharraq, Seef District and Juffair are our regular working areas, and beyond that we work in any venue in the Kingdom, from hotel ballrooms and conference halls to exhibition spaces, live music venues, private homes and outdoor locations such as beach and desert settings.',
  },
]

export default function VideographyBahrainPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Videography Services in Bahrain',
    serviceType: 'Videography and video production',
    description:
      'Videography services in Bahrain covering wedding films, corporate video production, event coverage, television commercials, multi-camera live streaming, podcast filming and documentary work, with professional cinema cameras, stabilised camera rigs and separate professional audio recording.',
    provider: {
      '@type': 'ProfessionalService',
      name: 'Videography Bahrain',
      url: 'https://www.videographybahrain.com',
      telephone: '+97339007750',
      email: 'shareef@eventsbahrain.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Manama',
        addressRegion: 'Capital Governorate',
        addressCountry: 'Bahrain',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Manama' },
      { '@type': 'City', name: 'Riffa' },
      { '@type': 'City', name: 'Muharraq' },
      { '@type': 'City', name: 'Seef' },
      { '@type': 'City', name: 'Juffair' },
    ],
  }

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.videographybahrain.com',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Videography Services in Bahrain',
        item: 'https://www.videographybahrain.com/videography-bahrain',
      },
    ],
  }

  return (
    <>
      <Navbar />

      <Script id="videography-services-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <Script id="videography-services-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Script id="videography-services-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="relative bg-black pt-32 pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-black to-pink-900/10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-400">Videography Services in Bahrain</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Videography Services in <span className="gradient-text">Bahrain</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 leading-relaxed">
            This page is the map of what we shoot. If you are searching for videography in Bahrain
            and you are not yet sure which service your project falls into, start here. We are a film
            production team based in Manama working across the Kingdom, and the honest answer to
            most enquiries is that the right approach depends entirely on where the finished film
            is going to be seen.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">The services we cover</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Every service below is a different job, even when the camera and the crew are the
            same. A wedding is about being present without being intrusive. A corporate film has
            to communicate something specific to a specific audience. Event coverage has to survive
            a running order that nobody fully controls. Getting the brief right is what separates
            a usable film from expensive footage.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The full list of services, with the equipment and the way each shoot is approached, is
            also visible in the{' '}
            <Link href="/#services" className="text-purple-400 hover:text-purple-300 underline">
              services section
            </Link>{' '}
            of the homepage. The detail for the four most requested services is broken out into its
            own pages, and they are the fastest way to see how we actually work.
          </p>

          <h3 className="mt-10 text-2xl font-bold text-white">Wedding videography in Bahrain</h3>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Wedding work is the shoot where coverage cannot be repeated. The team arrives early,
            works quietly, and keeps out of the way of the ceremony and the guests. Multi-camera
            coverage is standard, because the vows, the reactions and the wide moments all need to
            survive on their own. Crane and gimbal work is used for the movements that carry the
            scale of the day, and live streaming is available for family and friends who cannot
            travel. Our{' '}
            <Link href="/wedding-videography" className="text-purple-400 hover:text-purple-300 underline">
              wedding videography page
            </Link>{' '}
            covers the coverage plan, the editing style and the deliverables in more detail.
          </p>

          <h3 className="mt-10 text-2xl font-bold text-white">Corporate video production in Bahrain</h3>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Company films have a job to do, and that job decides the shot list. A brand film for a
            website, an executive interview for investors, a training video for new staff and a
            product film for a launch are four separate shoots with four separate audiences. We
            film them properly with separate audio, controlled lighting and the option of
            multi-camera coverage for interviews, and then cut the same shoot into the versions
            each audience needs. The approach is set out on our{' '}
            <Link href="/corporate-video" className="text-purple-400 hover:text-purple-300 underline">
              corporate video page
            </Link>
            .
          </p>

          <h3 className="mt-10 text-2xl font-bold text-white">Event videography and live streaming</h3>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Event coverage is planned around the running order of the day rather than around
            whoever is speaking at the time. Conferences, concerts, exhibitions and product
            launches each have moments that must be recorded cleanly, and getting them means
            knowing where to stand before it starts. Multi-camera live streaming is available for
            audiences watching from outside Bahrain or from offices that cannot spare the room,
            and the coverage plan for each of these formats is described on our{' '}
            <Link href="/event-videography" className="text-purple-400 hover:text-purple-300 underline">
              event videography page
            </Link>
            . The broadcast side of that work, including the switching and the audio path, has
            its own{' '}
            <Link href="/live-streaming-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              live streaming in Bahrain page
            </Link>
            .
          </p>

          <h3 className="mt-10 text-2xl font-bold text-white">Commercials, documentaries and podcasts</h3>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Television commercials, brand documentary work and podcast filming are all part of the
            service list, and each has its own discipline. A commercial is built around a message
            and has to land in a very short time, which means the visual language has to be
            decided before the shoot, not during the edit. Podcast filming is the opposite
            problem: the talking is the content, so the priority is clean audio, tidy framing and
            lighting that works across a long conversation. The other service areas are listed in
            the{' '}
            <Link href="/#services" className="text-purple-400 hover:text-purple-300 underline">
              homepage services section
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">How the work runs from brief to delivery</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Before the shoot there is a conversation about the purpose of the film, the audience,
            the platforms it will live on and the running order or schedule of the day. That
            conversation is where the crew size, the camera plan and the shot list are settled. On
            the day, the crew arrives early, checks the space, works out the camera positions,
            tests the audio and adjusts the lighting to the room rather than the other way round.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            After the shoot, the footage is offloaded, backed up and edited. The edit is where the
            deliverable is decided: a long version, a short version for social channels, and
            specific cuts for individual campaigns or internal teams, all drawn from the same
            material so the message stays consistent across them. Recent work across weddings,
            corporate production and live events is in the{' '}
            <Link href="/#portfolio" className="text-purple-400 hover:text-purple-300 underline">
              portfolio
            </Link>{' '}
            section.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Equipment and camera work</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            We shoot on professional cinema cameras with a range of lenses, and we bring our own
            lighting. Movement is handled with stabilised rigs, and crane, jib and gimbal setups
            are used when a shot needs to glide rather than sit still. Audio is recorded separately
            and professionally rather than relying on the camera microphone, because on an event
            with a full room and a live band the difference between usable and unusable sound is
            decided entirely by that decision.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            If the venue also needs production equipment, our sister company Events Bahrain handles
            event equipment rental in Bahrain, including LED screens, sound systems, lighting and
            exhibition stands. Planning the filming and the venue production through the same
            team means the camera positions, the screen content and the sound are designed to work
            together on the day instead of arriving as separate suppliers who have never spoken.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Choosing your videographer in Bahrain</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Most people start by comparing price, which is fair, but it is not the question that
            decides whether the result is right. The questions that predict the outcome are
            practical ones: what will you shoot with, is that the same crew on the day, what does
            the day look like, and what am I holding at the end. Ask what happens if the running
            order changes or the room is darker than it looked in the photos. Every production has
            a plan for those situations, and the answer should be about the work rather than about
            the circumstances.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            We have written out the full hiring guide, including what to send us before the shoot
            and what to ask for in a quote, on our{' '}
            <Link href="/videographer-in-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              videographer in Bahrain page
            </Link>
            . It is worth reading before you commit to anyone, including us.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Where we work</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            We are based in Manama and travel across Bahrain for full shoots. Our regular working
            areas are Manama, Riffa, Muharraq, Seef District and Juffair, and beyond that we work
            in any venue in the Kingdom. Hotel ballrooms and conference halls, exhibition spaces,
            live music venues, private homes and outdoor locations such as beach and desert
            settings all get the same preparation and the same equipment.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Videography services in Bahrain questions</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="glass p-6 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white">{f.q}</h3>
                <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 glass p-8 rounded-2xl border border-white/10 text-center">
            <h2 className="text-2xl font-bold text-white">Looking for videography in Bahrain?</h2>
            <p className="mt-3 text-gray-300">
              Tell us what the film is for, where it will be used and when you need it, and we
              will come back with how we would approach it.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-full hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
              >
                Start Your Project
              </Link>
              <a
                href="tel:+97339007750"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white border border-white/15 hover:border-white/30 rounded-full transition-all duration-300"
              >
                +973 3900 7750
              </a>
            </div>
            <p className="mt-6 text-sm text-gray-500">
              Need LED screens, sound or lighting for the venue?{' '}
              <a
                href="https://www.eventsbahrain.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-400 hover:text-orange-300 underline"
              >
                Events Bahrain
              </a>{' '}
              handles event equipment rental as part of the Premiera Live family.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  )
}
