import type { Metadata } from 'next'
import Link from 'next/link'
import Script from 'next/script'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Live Streaming in Bahrain | Videography Bahrain',
  description:
    'Live streaming in Bahrain for conferences, launches, concerts and weddings. Multi-camera switching, clean audio and a reliable feed for remote audiences.',
  alternates: {
    canonical: '/live-streaming-bahrain',
  },
  openGraph: {
    title: 'Live Streaming in Bahrain | Videography Bahrain',
    description:
      'Live streaming in Bahrain for conferences, launches, concerts and weddings. Multi-camera switching, clean audio and a reliable feed for remote audiences.',
    url: 'https://www.videographybahrain.com/live-streaming-bahrain',
    siteName: 'Videography Bahrain',
    type: 'article',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Live streaming in Bahrain by Videography Bahrain',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Live Streaming in Bahrain | Videography Bahrain',
    description:
      'Live streaming in Bahrain for conferences, launches, concerts and weddings. Multi-camera switching, clean audio and a reliable feed for remote audiences.',
    images: ['/og-image.jpg'],
  },
}

const faqs = [
  {
    q: 'How many camera angles are in a live stream?',
    a: 'It depends on what is happening in the room rather than on a fixed number. A talk on a stage with a screen behind the speaker is usually covered with a wide shot of the stage, a camera on the speaker and a camera free to move for the room. A concert needs a different balance again, with angles that follow the performance rather than the audience. We agree the camera plan against the running order before the day, so the number of angles matches the event instead of being padded.',
  },
  {
    q: 'What internet connection does the venue need for live streaming?',
    a: 'The stream leaves the venue over an upload connection, so what matters is the upload available there and not the download speed people use in the room. That is why we ask for the venue IT contact and the connection details in advance: on some networks the feed can be sent at full quality, and on others the plan has to be built around what is actually available. Agreeing this before the day is the difference between a clean feed and one that keeps dropping out during the keynote.',
  },
  {
    q: 'Is the live stream recorded as well?',
    a: 'Yes, and that is deliberate. The stream is captured locally as well as being sent out, so a problem on the platform side does not cost you the event, and the filmed footage is the same material that is cut into the finished highlights and long-form film afterwards. You are not paying for the event to be filmed twice.',
  },
  {
    q: 'Can the remote audience ask questions during the stream?',
    a: 'Yes, and it works best when someone is appointed to handle it. Questions arriving from a remote audience need someone in the room to read them out, judge which ones fit the running order and put them to the speaker, otherwise the session stalls or the speaker is interrupted by a notification. We will tell you what the remote side needs to make that work, and how the timing of a Q&A has to be built into the running order.',
  },
  {
    q: 'Is there a delay between the room and the remote screen?',
    a: 'There is always a short delay, because the feed is being encoded, sent over the connection and then decoded on the far end. It is short enough that a conversation still works, but it is long enough that a speaker watching the remote screen directly cannot rely on it for timing, and it means a remote speaker joining a discussion needs to be told in advance that there will be a pause before the room hears them. We build that into the rehearsal rather than discovering it live.',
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
    name: 'Live Streaming in Bahrain',
    serviceType: 'Live streaming and multi-camera broadcast',
    description:
      'Live streaming in Bahrain for conferences, product launches, concerts, exhibitions and weddings, with multi-camera switching between angles, separate professional audio for the feed, local recording of the stream and the filmed event cut from the same shoot.',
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
        name: 'Live Streaming in Bahrain',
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
            <span className="text-gray-400">Live Streaming in Bahrain</span>
          </nav>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Live Streaming in <span className="gradient-text">Bahrain</span>
          </h1>
          <p className="mt-6 text-xl text-gray-300 leading-relaxed">
            A live stream is a broadcast, not a camera pointed at a laptop. More than one camera
            feeds a switch that is cut during the event, the audio travels on its own feed rather
            than on the camera microphone, and the whole thing is recorded locally as well as sent
            out. We run multi-cam live streaming in Bahrain for conferences, product launches,
            concerts, exhibitions and weddings, and the setup is agreed against the running
            order before anyone arrives.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Switching between angles while the event runs</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The difference between a stream that holds attention and one that gets switched off is
            what happens in the first few seconds of the feed. A camera left running on a wide
            shot gives a remote viewer a static view of a room they cannot see properly, with
            unreadable slides, a speaker too small to read and no sense of where the action is.
            Each camera instead has a job, and someone is cutting between those jobs as the event
            unfolds.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            That switching is live and it is deliberate. The camera on the speaker stays there
            while they are talking, the wide of the stage covers the moments that are about the
            room rather than the person, and the moving camera covers the audience, the product
            demonstration or the reaction shots. Cuts land on the beats that matter: the start of
            a section, the handover between speakers, the moment the screen changes to something
            new. The running order is what the switch is built around, so the feed follows the
            event instead of reacting to it late.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">The audio path for the feed</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Sound is where a remote audience notices a stream falling apart first, and it is the
            part that cannot be fixed in the edit afterwards because there is no edit on a live
            feed. A microphone on a camera is designed to sit close to the subject, which means it
            picks up the wrong things in a room full of people: the air system, the table,
            applause that overwhelms the voice, and the feedback from a sound system that is
            already doing the job in the hall.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            So the feed gets its own audio path. It is captured separately and professionally
            rather than borrowed from the camera microphone, it is mixed for a speaker rather than
            for a room full of people who can hear the person in front of them, and it is kept
            clear of the hall system so the stream does not carry the echo that is acceptable
            in the room but tiring to listen to through headphones at the other end. The result is
            that a remote viewer hears the speaker, not the venue.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">The connection and what the venue provides</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The feed leaves the building over the venue's connection, so the network at the venue
            is part of the brief rather than an afterthought. Upload capacity is the number that
            matters, and it is not always the one the venue is proud of: a hotel can have
            excellent guest wifi and a modest uplink for a production feed, and a conference hall
            with a hardwired connection can be the simplest place in the city to stream from.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Because of that, the network is confirmed well ahead of the day. We ask who the venue
            IT contact is, whether the uplink is dedicated or shared, what the connection can
            carry and where in the room the equipment can be plugged in. If the available
            connection will not support the quality you want, that is a conversation to have
            before the event rather than a surprise to explain during the opening session. A
            test run on the actual connection at the actual venue removes most of the risk.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Recording the stream locally</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Everything sent out is captured on the way out, so a platform problem, a dropped
            connection or a moderator who closed the stream early does not take the event with
            it. The local recording is a safety net for the live day and the source material for
            the work that comes afterwards.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            It also means the finished film comes from the same shoot as the live coverage, rather
            than from a separate day with a separate crew. A highlights edit for social, a longer
            cut of the key moments and a version for internal use are all pulled from the same
            material, and the audience who watched it live and the audience who watches it later
            are seeing the same event filmed the same way. The wider coverage side of an event
            is described on our{' '}
            <Link href="/event-videography" className="text-purple-400 hover:text-purple-300 underline">
              event videography page
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Working with a remote audience</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            A remote audience is an audience, and it behaves differently from a room. They cannot
            see a hand raised, they cannot hear someone lean over and comment to the person next
            to them, and they have no idea when to start applauding if the room is quiet. They
            also cannot ask a question without somebody in the room choosing to pass it on.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            So a streamed session in Bahrain is built with a moderator in mind, and the running
            order leaves space for the remote side rather than treating it as an audience that
            happens to be watching. A session that is designed for a room and then streamed
            without changes tends to underperform, because the pauses, the pacing and the way
            questions are invited all need to work for two different rooms at once. That planning
            is part of the job, not something added on the day.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Streaming also reaches events where the room itself is not the point. A conference
            keynote with regional offices watching, a launch for a distributor network spread
            across the Gulf, a family celebration with relatives across the region, a training
            session for staff on several sites at once. In each case the stream is the reason the
            people who are not in the room can be there, which puts a different weight on the
            audio and the switching than a filmed event carries.
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Different events, different stream builds</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The build for a corporate session and the build for a concert are not the same, and
            the reason is not the cameras so much as the sound and the light. A conference needs
            the speaker's face lit properly, the screen content readable and the audio clean
            enough to carry a long talk. A concert needs the opposite priorities: the audio has to
            hold up in a loud room, and the camera work has to follow a performance that moves.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            Weddings sit between the two. The ceremony is quiet, tight and lit by whatever the
            room gives you, and the reception is loud, dark and full of movement, so the same
            stream has to change character between the two halves of the day. Families asking
            about streaming for a wedding in Bahrain will find the approach described on our{' '}
            <Link href="/wedding-videography" className="text-purple-400 hover:text-purple-300 underline">
              wedding videography page
            </Link>{' '}
            , and companies planning a streamed announcement can read about the filmed side of the
            same work on our{' '}
            <Link href="/corporate-video" className="text-purple-400 hover:text-purple-300 underline">
              corporate video page
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Rehearsing before the day</h2>
          <p className="mt-4 text-gray-300 leading-relaxed">
            A streamed event is rehearsed, because the things that go wrong are rarely the things
            you can see from the floor of the room. The delay that makes a remote speaker sound
            like they are interrupting, the moment a camera is a second late on a handover, the
            question from the remote audience that arrives while the speaker is mid-sentence
            because nobody was watching that side of the room.
          </p>
          <p className="mt-4 text-gray-300 leading-relaxed">
            The rehearsal is short and it is specific: the feed is run out on the actual
            connection, the switching is walked through against the running order, and the remote
            side is tested by somebody watching it as a viewer would. What comes out of that is a
            plan for who speaks to the remote room and who watches the feed. If you want to know
            what to arrange on your side before the shoot, the{' '}
            <Link href="/videographer-in-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              videographer in Bahrain
            </Link>{' '}
            guide covers what to ask for and what to send us in advance, and the full service list
            is on the{' '}
            <Link href="/videography-bahrain" className="text-purple-400 hover:text-purple-300 underline">
              videography services in Bahrain page
            </Link>
            .
          </p>

          <h2 className="mt-14 text-3xl sm:text-4xl font-bold text-white">Live streaming questions</h2>
          <div className="mt-6 space-y-4">
            {faqs.map((f) => (
              <div key={f.q} className="glass p-6 rounded-2xl border border-white/10">
                <h3 className="text-xl font-bold text-white">{f.q}</h3>
                <p className="mt-3 text-gray-300 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 glass p-8 rounded-2xl border border-white/10 text-center">
            <h2 className="text-2xl font-bold text-white">Streaming an event in Bahrain?</h2>
            <p className="mt-3 text-gray-300">
              Tell us the venue, the date, the running order and who is watching remotely, and we
              will come back with how we would build the stream.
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
