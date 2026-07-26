import { useParams } from "react-router-dom";

import { fairPlay } from "../../../data/honor";

import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaUsers,
  FaTrophy,
  FaHandshake,
  FaShieldAlt,
} from "react-icons/fa";

import {
  AnimatedCard,
  AnimatedSection,
} from "../../Shared";

import { ProfileHero } from "../profileParts/ProfileHero";
import { BackButton } from "../profileParts/BackButton";
import { ProfileInfoCard } from "../profileParts/ProfileInfoCard";
import { ProfileStatCard } from "../profileParts/ProfileStatCard";

export const FairPlayProfile = () => {
  const { id } = useParams();

  const team = fairPlay.find(
    (item) => item.id === Number(id)
  );

  if (!team) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50">
        <h1 className="text-4xl font-black">
          Fair Play Winner Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">

      <ProfileHero
        image={team.coverImage || team.image}
        badge={`${team.year} Fair Play Award`}
        title={team.team}
        subtitle={team.nickname}
        color="green"
      />

      <section className="max-w-7xl mx-auto px-6 py-16">

        <BackButton />

        <AnimatedSection>

          <div className="grid gap-10 lg:grid-cols-3">

  {/* Profile Card */}

  <AnimatedCard>

    <aside
      className="
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        shadow-xl
      "
    >

      {/* Top Banner */}

      <div className="h-28 bg-gradient-to-r from-green-600 to-emerald-500" />

      <div className="-mt-16 px-8 pb-8">

        {/* Logo */}

        <div className="flex justify-center">

          <div className="rounded-full bg-white p-3 shadow-xl">

            <img
              src={team.logo}
              alt={team.team}
              className="
                h-32
                w-32
                rounded-full
                object-contain
              "
            />

          </div>

        </div>

        {/* Club Name */}

        <h2
          className="
            mt-6
            text-center
            text-3xl
            font-black
            text-slate-900
          "
        >
          {team.team}
        </h2>

        {/* Nickname */}

        <p
          className="
            mt-2
            text-center
            italic
            text-green-600
          "
        >
          "{team.slogan}"
        </p>

        {/* Description */}

        <p
          className="
            mt-6
            text-center
            leading-8
            text-slate-600
          "
        >
          {team.description}
        </p>

        {/* Award */}

        <div className="mt-8">

          <h3
            className="
              mb-4
              font-black
              text-slate-900
            "
          >
            Tournament Award
          </h3>

          <span
            className="
              inline-flex
              rounded-full
              bg-green-100
              px-5
              py-2
              text-sm
              font-bold
              text-green-700
            "
          >
            {team.award}
          </span>

        </div>

      </div>

    </aside>

  </AnimatedCard>

  {/* Right Side */}

  <div className="space-y-10 lg:col-span-2">

   {/* Club Information */}

<AnimatedCard delay={0.2}>

  <section
    className="
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-8
      shadow-xl
    "
  >

    <h2
      className="
        mb-8
        text-3xl
        font-black
        text-slate-900
      "
    >
      Club Information
    </h2>

    <div
      className="
        grid
        gap-6
        md:grid-cols-2
      "
    >

      <ProfileInfoCard
        icon={<FaCalendarAlt />}
        title="Founded"
        value={team.founded}
      />

      <ProfileInfoCard
        icon={<FaMapMarkerAlt />}
        title="Home Stadium"
        value={team.stadium}
      />

      <ProfileInfoCard
        icon={<FaUsers />}
        title="Head Coach"
        value={team.coach}
      />

      <ProfileInfoCard
        icon={<FaTrophy />}
        title="Captain"
        value={team.captain}
      />

    </div>

  </section>

</AnimatedCard>

{/* Fair Play Statistics */}

<AnimatedCard delay={0.4}>

  <section
    className="
      rounded-3xl
      border
      border-slate-200
      bg-white
      p-8
      shadow-xl
    "
  >

    <div
      className="
        flex
        items-center
        justify-between
        mb-8
      "
    >

      <h2
        className="
          text-3xl
          font-black
          text-slate-900
        "
      >
        Fair Play Statistics
      </h2>

      <span
        className="
          rounded-full
          bg-green-100
          px-4
          py-2
          text-sm
          font-bold
          text-green-700
        "
      >
        {team.year}
      </span>

    </div>

    <div
      className="
        grid
        gap-6
        sm:grid-cols-2
        xl:grid-cols-4
      "
    >

      <ProfileStatCard
        icon={<FaHandshake />}
        value={team.yellowCards}
        label="Yellow Cards"
        color="text-yellow-500"
      />

      <ProfileStatCard
        icon={<FaShieldAlt />}
        value={team.redCards}
        label="Red Cards"
        color="text-red-500"
      />

      <ProfileStatCard
        icon={<FaUsers />}
        value={team.fouls}
        label="Fouls Committed"
        color="text-sky-500"
      />

      <ProfileStatCard
        icon={<FaTrophy />}
        value={team.award}
        label="Achievement"
        color="text-green-600"
      />

    </div>

  </section>

</AnimatedCard>

{/* Fair Play Achievement */}

<AnimatedCard delay={0.6}>

  <section
    className="
      overflow-hidden
      rounded-3xl
      bg-gradient-to-r
      from-green-600
      via-emerald-500
      to-green-700
      shadow-xl
    "
  >

    <div className="p-8 md:p-10">

      <div
        className="
          flex
          flex-col
          gap-8
          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >

        {/* Left */}

        <div>

          <span
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-white/20
              px-4
              py-2
              text-sm
              font-bold
              uppercase
              tracking-wider
              text-white
            "
          >

            <FaHandshake />

            Fair Play Award

          </span>

          <h2
            className="
              mt-6
              text-4xl
              font-black
              text-white
            "
          >
            Respect • Discipline • Integrity
          </h2>

          <p
            className="
              mt-4
              max-w-2xl
              leading-8
              text-white/90
            "
          >
            This award recognizes clubs that demonstrated
            outstanding sportsmanship, discipline, respect
            towards opponents, officials and supporters
            throughout the Rashid Abdalla Super Cup.
          </p>

          <div
            className="
              mt-8
              grid
              gap-6
              sm:grid-cols-3
            "
          >

            <div>

              <p className="text-sm uppercase tracking-wider text-white/70">
                Yellow Cards
              </p>

              <h3 className="mt-1 text-3xl font-black text-white">
                {team.yellowCards}
              </h3>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-white/70">
                Red Cards
              </p>

              <h3 className="mt-1 text-3xl font-black text-white">
                {team.redCards}
              </h3>

            </div>

            <div>

              <p className="text-sm uppercase tracking-wider text-white/70">
                Matches
              </p>

              <h3 className="mt-1 text-3xl font-black text-white">
                {team.matches}
              </h3>

            </div>

          </div>

        </div>

        {/* Right */}

        <div
          className="
            rounded-3xl
            border
            border-white/20
            bg-white/10
            p-8
            text-center
            backdrop-blur
          "
        >

          <div
            className="
              mx-auto
              flex
              h-24
              w-24
              items-center
              justify-center
              rounded-full
              bg-white
            "
          >

            <FaHandshake className="text-5xl text-green-600" />

          </div>

          <p className="mt-6 text-sm uppercase tracking-widest text-white/70">
            Award Winner
          </p>

          <h3 className="mt-2 text-4xl font-black text-white">
            {team.year}
          </h3>

          <p className="mt-3 font-semibold text-green-100">
            {team.award}
          </p>

        </div>

      </div>

    </div>

  </section>

</AnimatedCard>

  </div>

</div>
        </AnimatedSection>

      </section>


    </main>
  );
};