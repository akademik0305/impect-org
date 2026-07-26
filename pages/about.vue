<script setup>
import { fakeImg } from '~/data/siteContent'
import imgZafar from '~/assets/images/team/zafar-saydaliev.png'
import imgNargiza from '~/assets/images/team/nargiza-khudaynazarova.png'
import imgShonosir from '~/assets/images/team/shonosir-sharakhmedov.png'
import imgMaksudali from '~/assets/images/team/maksudali-mekhmonov.png'

const teamMembers = [
  {
    id: 1,
    name: 'Zafar Saydaliev',
    role: 'Director',
    bio: 'Over 15 years of experience managing large-scale European educational projects. Expert in designing capacity-building programs and coordinating Horizon Europe, Interreg, and Erasmus+ consortia.',
    expertise: ['EU Grant Management', 'Capacity Building', 'VET Innovation'],
    education: 'Erfurt University, Master of Public Policy',
    email: 'head@impect.org',
    phone: '+49 159 06433096',
    image: imgZafar,
    imagePosition: 'object-[center_12%]',
    linkedin: '',
    twitter: '',
  },
  {
    id: 2,
    name: 'Nargiza Khudaynazarova',
    role: 'Head of Social Development',
    bio: 'Over 15 years of expertise in international development (World Bank, UNICEF). Specialist in social accountability, gender equality, and empowering vulnerable groups through education.',
    expertise: ['Social Inclusion', 'Gender Mainstreaming', 'Community Mobilization'],
    education: 'Fergana State University, BA Philology',
    email: 'office@impect.org',
    phone: '+49 155 67505316',
    image: imgNargiza,
    imagePosition: 'object-[center_20%]',
    linkedin: '',
    twitter: '',
  },

  {
    id: 3,
    name: 'Shonosir Sharakhmedov',
    role: 'Operations & Coordination',
    bio: 'Expert in transnational mobility, digital tools, and operational logistics. Extensive experience managing campaigns across Europe and Central Asia.',
    expertise: ['Transnational Mobility', 'Youth Engagement', 'Operational Logistics'],
    education: 'Schmalkalden University, M.S. International Business',
    email: 'office@impect.org',
    phone: '+49 176 2735 6919',
    // Files were swapped on disk — map to the correct portrait
    image: imgMaksudali,
    imagePosition: 'object-[center_18%]',
    linkedin: '',
    twitter: '',
  },
  {
    id: 4,
    name: 'Maksudali Mekhmonov',
    role: 'Lead Researcher & NFE Facilitator',
    bio: 'Highly skilled in empirical data collection, policy evaluation, and grassroots non-formal education.',
    expertise: ['Policy Research', 'Data Analysis', 'NFE Facilitation'],
    education: 'Erfurt University, Master of Public Policy',
    email: 'office@impect.org',
    phone: '',
    image: imgShonosir,
    imagePosition: 'object-top',
    linkedin: '',
    twitter: '',
  },
]

const areasOfWork = [
  {
    title: 'Capacity Building and Educational Design',
    description:
      'At the core of IMPECT e.V. is our ability to design scalable, high-impact educational frameworks. Regardless of the thematic focus, from Industry 4.0 and AI literacy to green skills and social entrepreneurship, we translate complex project methodologies into accessible training modules. We specialize in designing Train-the-Trainer (ToT) frameworks, competency-based curricula, and non-formal education (NFE) toolkits tailored for educators, local communities and authorities.',
    icon: 'education',
  },
  {
    title: 'Local Piloting and Community Engagement',
    description:
      'For research and innovation projects to succeed, local buy-in is critical. IMPECT e.V. excels in bringing projects directly to the community. We act as a local "Living Lab," testing digital platforms, environmental initiatives, and social policies in real-world settings. Through participatory workshops, stakeholder consultations, and co-creation sessions, we ensure that European project outputs are user-centric, validated by end-users, and ready for wide-scale exploitation.',
    icon: 'community',
  },
  {
    title: 'Non-formal and Experiential Education',
    description:
      'Recognizing the growing need for mental well-being and environmental connection, we strongly champion Non-formal Education. We design and facilitate immersive, nature-based learning experiences that utilize the outdoors as a classroom. These methodologies focus on building team resilience, promoting environmental stewardship, and fostering deep social inclusion, using shared physical challenges to develop soft skills, leadership, and ecological responsibility among youth and adults.',
    icon: 'nature',
  },
  {
    title: 'Social Inclusion & Civic Dialogue',
    description:
      'Drawing on our team\'s extensive background in international development, we implement projects that target the most vulnerable. We design inclusive learning environments that support the integration of migrants, empower women in rural and isolated areas, and engage youth (NEETs). Through community mapping, social accountability training, and dialogue circles, we help marginalized groups overcome barriers to participation and become active, democratic citizens.',
    icon: 'inclusion',
  },
]

const partners = [
  {
    name: "UN Democracy Fund (UNDEF)",
    type: "International organization",
    logo: fakeImg('partner-undef', 280, 120),
  },
  {
    name: "World Bank",
    type: "International organization",
    logo: fakeImg('partner-wb', 280, 120),
  },
  {
    name: "Ministry of Economy of Uzbekistan",
    type: "Government agency",
    logo: fakeImg('partner-moe', 280, 120),
  },
  {
    name: "National University of Uzbekistan",
    type: "Educational institution",
    logo: fakeImg('partner-nuu', 280, 120),
  },
  {
    name: "IT Park",
    type: "Technology hub",
    logo: fakeImg('partner-itpark', 280, 120),
  },
  {
    name: "Asian Development Bank",
    type: "International organization",
    logo: fakeImg('partner-adb', 280, 120),
  }
]
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="border-b border-neutral-200/90 bg-transparent py-16 sm:py-20">
      <div class="container">
        <div class="max-w-2xl">
          <h1 class="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl">
            Who We Are
          </h1>
          <p class="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            IMPECT e.V. is a German non-profit organization based in Erfurt, Thuringia. We were founded on the conviction that the most brilliant European strategies, whether in climate action, digital transition, or social inclusion, can only succeed when they are effectively translated into local, tangible actions.
          </p>
          <p class="mt-4 text-sm leading-relaxed text-neutral-600 sm:text-base">
            Operating as an agile hub for capacity building and community engagement, IMPECT e.V. serves as the vital bridge connecting high-level policy and research with the citizens, educators, and local stakeholders who bring them to life.
          </p>
        </div>
      </div>
    </section>

    <!-- Mission & Vision -->
    <section class="py-20">
      <div class="container">
        <div class="grid md:grid-cols-2 gap-12">
          <div class="space-y-6">
            <h2 class="text-3xl font-bold text-brand-dark-gray">Our mission</h2>
            <p class="text-gray-600 leading-relaxed">
              Our mission is to foster resilient, inclusive, and future-ready communities. We achieve this by empowering individuals through accessible non-formal education, facilitating democratic civic dialogue, and designing innovative capacity-building programmes that equip youth and adults to navigate today's social, digital, and environmental transitions.
            </p>
          </div>
          <div class="space-y-6">
            <h2 class="text-3xl font-bold text-brand-dark-gray">Expertise</h2>
            <p class="text-gray-600 leading-relaxed">
              While IMPECT e.V. is a dynamic, newly established organization, its foundation is built upon decades of consolidated expertise. Our founding board and core experts bring together over 20 years of collective experience managing, coordinating, and implementing complex international projects across major funding streams, including Horizon Europe, Erasmus+, Interreg, EuropeAid, and United Nations development programs.
            </p>
            <p class="text-gray-600 leading-relaxed">
              We established IMPECT e.V. to create a dedicated, Germany-based vehicle that harnesses this senior-level expertise, providing European consortia with a highly reliable partner for grassroots piloting, educational design, and social impact.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Areas of work -->
    <section class="py-20 bg-brand-light-gray">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-brand-dark-gray mb-4">
            Our Areas of Work
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Translating strategy into action through education, engagement, and innovation.
          </p>
        </div>

        <div class="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div
            v-for="area in areasOfWork"
            :key="area.title"
            class="space-y-4 bg-white p-6 text-left"
          >
            <div class="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy text-white">
              <svg class="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  v-if="area.icon === 'education'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                />
                <path
                  v-else-if="area.icon === 'community'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  v-else-if="area.icon === 'nature'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
                <path
                  v-else-if="area.icon === 'inclusion'"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            </div>
            <h3 class="text-lg font-semibold leading-snug text-brand-dark-gray">
              {{ area.title }}
            </h3>
            <p class="text-sm leading-relaxed text-gray-600">
              {{ area.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team -->
    <section class="py-20">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-brand-dark-gray mb-4">
            Our team
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Our team brings together professionals with experience across diverse fields.
          </p>
        </div>

        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          <div 
            v-for="member in teamMembers" 
            :key="member.id"
            class="flex flex-col overflow-hidden rounded-xl bg-white shadow-lg transition-shadow hover:shadow-xl"
          >
            <div class="aspect-[4/5] w-full overflow-hidden bg-neutral-100">
              <img
                :src="member.image"
                :alt="member.name"
                class="h-full w-full object-cover"
                :class="member.imagePosition || 'object-top'"
                loading="lazy"
                decoding="async"
              >
            </div>
            <div class="flex flex-1 flex-col p-6">
              <h3 class="text-xl font-semibold text-brand-dark-gray mb-2">{{ member.name }}</h3>
              <p class="text-brand-navy font-medium mb-3">{{ member.role }}</p>
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">{{ member.bio }}</p>
              
              <div class="mb-4">
                <div class="text-sm text-gray-500 mb-2">Expertise:</div>
                <div class="flex flex-wrap gap-1">
                  <span 
                    v-for="skill in member.expertise" 
                    :key="skill"
                    class="text-xs bg-brand-light-gray text-brand-navy px-2 py-1 rounded"
                  >
                    {{ skill }}
                  </span>
                </div>
              </div>

              <div class="text-sm text-gray-600 space-y-1">
                <div>{{ member.education }}</div>
                <div v-if="member.email">{{ member.email }}</div>
                <div v-if="member.phone">{{ member.phone }}</div>
              </div>

              <div class="flex gap-3 mt-4">
                <a 
                  v-if="member.linkedin"
                  :href="member.linkedin"
                  class="text-brand-navy hover:text-brand-blue transition-colors"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a 
                  v-if="member.twitter"
                  :href="member.twitter"
                  class="text-brand-navy hover:text-brand-blue transition-colors"
                >
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a9.867 9.867 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Partners -->
    <section class="py-20">
      <div class="container">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-brand-dark-gray mb-4">
            Our partners
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Organizations and institutions we work with in trusted partnership.
          </p>
        </div>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="partner in partners" 
            :key="partner.name"
            class="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow text-center"
          >
            <img 
              :src="partner.logo" 
              :alt="partner.name"
              class="mx-auto mb-6 h-24 w-full object-contain sm:h-28"
            />
            <h3 class="text-lg font-semibold text-brand-dark-gray mb-2">{{ partner.name }}</h3>
            <p class="text-gray-600 text-sm">{{ partner.type }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section id="contact" class="scroll-mt-24 py-20 bg-brand-navy text-white">
      <div class="container text-center">
        <h2 class="text-3xl lg:text-4xl font-bold mb-4">
          Join us
        </h2>
        <p class="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          Join the Impect team and contribute to European innovation and grassroots social transformation.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink 
            to="/about#contact"
            class="inline-block px-8 py-3 bg-white text-brand-navy font-medium transition-colors hover:bg-neutral-100 text-center"
          >
            Contact Us
          </NuxtLink>
          <NuxtLink 
            to="/volunteer"
            class="inline-block px-8 py-3 border border-white text-white font-medium transition-colors hover:bg-white/10 text-center"
          >
            Careers
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
