import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Multi-Cam Live Streaming in Bahrain | Videography Bahrain',
  description:
    'Multi-cam live streaming in Bahrain for conferences, corporate events, exhibitions and weddings. Multiple camera angles, dedicated audio, one crew.',
  alternates: {
    canonical: '/live-streaming-bahrain',
  },
  openGraph: {
    title: 'Multi-Cam Live Streaming in Bahrain | Videography Bahrain',
    description:
      'Multi-cam live streaming in Bahrain for conferences, corporate events, exhibitions and weddings. Multiple camera angles, dedicated audio, one crew.',
    url: 'https://www.videographybahrain.com/live-streaming-bahrain',
    siteName: 'Videography Bahrain',
    type: 'article',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Multi-cam live streaming in Bahrain by Videography Bahrain',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Multi-Cam Live Streaming in Bahrain | Videography Bahrain',
    description:
      'Multi-cam live streaming in Bahrain for conferences, corporate events, exhibitions and weddings. Multiple camera angles, dedicated audio, one crew.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'What does multi-cam live streaming in Bahrain involve?',
    a: 'It means the event is broadcast live with more than one camera running at the same time, rather than a single fixed camera. One angle holds the stage or the speaker, another moves through the room, and the feed cuts between them so remote viewers see the event as it is happening. Audio is recorded and mixed separately from the cameras, because a live feed with unusable sound is a feed nobody can watch. You choose where the stream is broadcast and who receives the link.',
  },
  {
    q: 'Can you stream an event and film it at the same time?',
    a: 'Yes, and that is how we normally work. Streaming and filming are shot together by the same crew on the same cameras, so the live feed and the finished film come from the same material rather than from two separate productions. The live feed ends when the event ends, and the recorded footage is then cut into the films you asked for, in the same way as any other event coverage.',
  },
  {
    q: 'How is a live stream prepared before the event?',
    a: 'Before the day we agree the running order, the moments that must be captured cleanly and the camera positions for each part of the programme. We look at the venue, or work from a detailed floor plan and your schedule, so the angles are set before guests arrive instead of being improvised with a full room. The people presenting are briefed on where to stand and how the audio is picked up, and we plan the stream and the filming as one setup rather than two.',
  },
  {
    q: 'Can you live stream a wedding or a private celebration in Bahrain?',
    a: 'Yes. A lot of families in Bahrain are spread across the Gulf and further afield, and a stream of the ceremony or the reception lets relatives watch the day as it happens and send their messages in real time. The same multi-camera approach is used as for a conference, with more than one angle and clean audio, and the filming of the wedding continues afterwards as a full film and a highlight, from the same shoot.',
  },
  {
    q: 'What do we receive after the live stream ends?',
    a: 'The recorded material from the event is cut into the films you asked for. Most organisers want a highlights edit for internal channels, a longer cut that holds the full session or the key moments of the day, and shorter pieces for social. All of it comes from the same shoot, so the event is not filmed twice and the message stays consistent across every version.',
  },
]

export default function LiveStreamingBahrainPage() {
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
    name: 'Multi-Cam Live Streaming in Bahrain',
    serviceType: 'Multi-camera live streaming and broadcast production',
    description:
      'Multi-cam live streaming in Bahrain for conferences, corporate events, exhibitions, live shows and weddings, with multiple camera angles, dedicated professional audio recording and the same crew filming the event for editing afterwards.',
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
        name: 'Multi-Cam Live Streaming in Bahrain',
        item: 'https://www.videographybahrain.com/live-streaming-bahrain',
      },
    ],
  }

  return (
    <>
      <Navbar />

      <Script id="live-streaming-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <Script id="live-streaming-faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Script id="live-streaming-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <article className="relative bg-black pt-32 pb-24">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/10 via-black to-pink-900/10" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-purple-400 transition-colors">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-400">Multi-Cam Live Streaming in Bahrain</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Multi-Cam Live Streaming in <span className="gradient-text">Bahrain</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 leading-relaxed">
            Live streaming in Bahrain for the events that need an audience beyond the room. We run
            multi-camera broadcasts for conferences, corporate events, exhibitions, launches, live
            shows and weddings, with more than one camera angle and dedicated audio, so people
            watching from another office, another country or another room see the event as it is
            actually happening.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            What multi-cam live streaming actually means
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            A live stream is a production, not a webcam. A single camera pointed at a stage gives
            remote viewers a flat, fixed picture with no sense of how big the event is or how the
            room is reacting. Running more than one camera at the same time changes that: one
            angle holds the stage or the speaker, another is free to move through the audience for
            the reaction shots and the informal moments between sessions, and the broadcast cuts
            between them so the feed has rhythm instead of a single unbroken frame.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            That second camera also protects the broadcast. If one unit has to stop during a long
            programme, the stream continues on the other angles and the recording is still
            complete. This is the same multi-camera approach we use when we film the event, which
            is covered in more detail on our{' '}
            <Link href="/event-videography" className="text-purple-400 hover:text-purple-300 underline">
              event videography page
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            Events we stream live in Bahrain
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The reason to stream an event is always the same: there is an audience that is not in
            the room. A conference for a regional team, a launch for a distributor network, an
            internal company update, a trade exhibition with visitors overseas, or a wedding
            celebration for family abroad all need the same thing, which is the event in real time
            rather than a recap afterwards.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The format changes what the cameras need to do. A conference is about the speaker and
            the screen, so a stable locked angle matters most and the screen content has to stay
            readable. A live show is the opposite, with movement, low light and loud audio, so the
            cameras are positioned for the performance and the sound is handled separately. A
            wedding is about the ceremony and the people watching it, so the framing stays
            respectful of the moment and the feed carries the speeches clearly, in the same way
            described on our{' '}
            <Link href="/wedding-videography" className="text-purple-400 hover:text-purple-300 underline">
              wedding videography page
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            Planning the broadcast before the day
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            A live broadcast cannot be corrected afterwards, so the preparation happens in advance.
            We go through the running order and identify the parts of the programme that need to be
            captured cleanly, then set the camera positions for each of those parts. Seeing the
            venue beforehand helps, because the shape of the room, the light, the position of the
            screen and the layout of the seating all affect where a camera can be placed. When we
            cannot visit, we work from a detailed floor plan and your event schedule.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The people presenting are briefed on where to stand and how their audio is picked up,
            and the stream and the filming are planned as one setup rather than two separate
            productions. For a company running a multi-camera broadcast alongside its own
            conference film, the two can share the same look and the same footage, which is how we
            handle{' '}
            <Link href="/corporate-video" className="text-purple-400 hover:text-purple-300 underline">
              corporate video production in Bahrain
            </Link>{' '}
            for organisations that need both.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            Audio for a live stream
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Audio is where live streams usually fail. The camera microphone picks up the room
            rather than the voice, and on a stage with music or a large audience it picks up very
            little that is useful. We record audio separately and professionally, which means the
            people speaking are captured directly and the feed carries their voice cleanly, with
            the room sound mixed in underneath.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            This is also why the equipment list matters. We shoot on professional cinema cameras
            with a considered set of prime lenses, handle lighting for the room rather than
            leaving it to chance, and use stabilisation systems for the moving shots, with crane,
            jib and gimbal rigs available when a shot needs to glide rather than sit still. The
            details of that kit are set out on our{' '}
            <Link href="/videography-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              videography services in Bahrain
            </Link>{' '}
            page.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            Where we stream live in Bahrain
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            We are based in Manama and work across the Kingdom. Our regular working areas are
            Manama, Riffa, Muharraq, Seef District and Juffair, and we travel to any venue in
            Bahrain for a full production. That covers the hotel ballrooms and convention halls
            used for conferences, the exhibition spaces used for trade events, the live music
            venues used for shows, and the private homes and outdoor settings used for
            celebrations.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            If the venue also needs production equipment, our sister company Events Bahrain handles
            event equipment rental in Bahrain, including LED screens, sound systems, lighting and
            exhibition stands. That means the screens, the sound and the cameras can be planned
            together, so the content on the stage screen and the framing of the camera covering it
            are designed to work at the same time rather than arriving separately.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            After the stream ends
          </h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The broadcast stops when the event stops, but the recording does not end there. Because
            the stream and the filming run on the same cameras with the same crew, the material is
            edited afterwards into the films you need: a highlights edit for internal channels, a
            longer cut holding the full session or the key moments, and shorter pieces for social.
            Nothing is filmed twice and the message stays consistent across every version, which
            is the same approach we take with wider{' '}
            <Link href="/event-videography" className="text-purple-400 hover:text-purple-300 underline">
              event coverage in Bahrain
            </Link>{' '}
            where no streaming is needed.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            If you are still deciding whether a live stream or a filmed record is the right
            approach for your event, the hiring guide on our{' '}
            <Link href="/videographer-in-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              videographer in Bahrain
            </Link>{' '}
            page explains what to ask before you book anyone, including us.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">
            Live streaming in Bahrain questions
          </h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="glass p-6 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white">{f.q}</h3>
                <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 glass p-8 rounded-2xl border border-white/10 text-center">
            <h2 className="text-2xl font-bold text-white">Need a live stream for your event in Bahrain?</h2>
            <p className="mt-3 text-gray-300">
              Tell us the event, the venue, the date and who needs to watch it, and we will come back
              with how we would cover it.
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
              handles event equipment rental as part of the Bahrain Nights Premiera Live family.
            </p>
          </div>
        </div>
      </article>

      <Footer />
    </>
  )
}
