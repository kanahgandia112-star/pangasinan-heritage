import Image from "@/components/atoms/Image";
import Button from "@/components/atoms/Button";
import Typography from "@/components/atoms/Typography";
import Icon from "@/components/atoms/Icon";
import HeaderNavigation from "@/components/organisms/HeaderNavigation";
import HeritageGrid from "@/components/organisms/HeritageGrid";
import { heritageSites, whyVisit } from "@/lib/data";

export default function HomePage() {
  return (
    <>
      <HeaderNavigation />

      <main id="main-content">
        {/* HERO */}
        <section id="home" className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <Image
              src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1600&q=70"
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-harbor-900/85 via-harbor-700/60 to-transparent" />
          </div>

          <div className="mx-auto max-w-content px-4 py-20 sm:px-6 sm:py-28 lg:py-36">
            <Typography variant="eyebrow" className="text-lagoon-100">
              Nature · Culture · Adventure
            </Typography>
            <Typography variant="display" className="mt-3 max-w-2xl text-white">
              Welcome to Pangasinan
            </Typography>
            <Typography variant="body" className="mt-4 max-w-md text-harbor-50">
              Discover the natural wonders, rich culture, and warm hospitality
              of the province&mdash;from hundred islands to hidden hot springs.
            </Typography>
            <Button
              as="a"
              href="#attractions"
              size="lg"
              className="mt-8 w-full sm:w-auto"
              icon={<Icon name="MapPin" size="sm" />}
            >
              Explore Heritage Sites
            </Button>
          </div>
        </section>

        {/* EXPLORE / ATTRACTIONS GRID */}
        <section id="attractions" className="mx-auto max-w-content px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-xl text-center">
            <Typography variant="h2" className="text-harbor-600">
              Explore Pangasinan
            </Typography>
            <Typography variant="body" className="mt-2 text-mist">
              From stunning beaches to historic landmarks, explore the
              province&apos;s most iconic heritage sites.
            </Typography>
          </div>

          <div className="mt-10">
            <HeritageGrid sites={heritageSites} />
          </div>
        </section>

        {/* WHY VISIT */}
        <section className="bg-lagoon-100/60 py-16">
          <div className="mx-auto max-w-content px-4 sm:px-6">
            <Typography variant="h2" className="text-center text-harbor-600">
              Why Visit Pangasinan?
            </Typography>

            <ul
              role="list"
              className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-5"
            >
              {whyVisit.map((item) => (
                <li key={item.title} className="flex flex-col items-center text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full bg-harbor-100 text-harbor-600">
                    <Icon name={item.icon} size="lg" />
                  </span>
                  <Typography variant="h3" className="mt-4 text-harbor-600">
                    {item.title}
                  </Typography>
                  <Typography variant="small" className="mt-1">
                    {item.body}
                  </Typography>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-harbor-700 py-10 text-harbor-50">
        <div className="mx-auto max-w-content px-4 text-center text-sm sm:px-6">
          <p>Pangasinan Provincial Tourism Office &middot; San Vicente West, Urdaneta City, Pangasinan</p>
          <p className="mt-1 text-harbor-100">Built as a fast, accessible, mobile-first showcase.</p>
        </div>
      </footer>
    </>
  );
}
