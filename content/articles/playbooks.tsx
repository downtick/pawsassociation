import type { ArticleContent } from "./index";
import type { CategorySlug } from "@/lib/directory";

// Member playbooks: one practical guide per business type. Same shape as the
// course lessons (public `teaser` + `outline`, members-only `body`) but with
// no lesson number. PLAYBOOK_TYPES maps each playbook to the directory
// business types it serves. Written to the blog-writing skill's rules.

export const PLAYBOOKS: ArticleContent[] = [
  // ── 1. Choosing petting zoo animals ──
  {
    slug: "choosing-petting-zoo-animals",
    title: "Choosing Animals for a Mobile Petting Zoo: Temperament, Travel, and Care",
    summary:
      "How to pick animals that stay calm with crowds, ride well in a trailer, and fit the events you book, plus the paperwork to sort out before the first show.",
    category: "Operations",
    memberOnly: true,
    printable: true,
    outline: [
      "Temperament comes before breed",
      "Animals that travel well",
      "Matching the herd to the events you book",
      "Rest, rotation, and retirement",
      "Health records and local rules",
    ],
    teaser: (
      <>
        <p>
          A mobile petting zoo is only as good as its calmest animal on its worst
          day. The goat that loves you at home may not tolerate forty children, a
          bounce house, and a two-hour drive. Choosing animals for travel and
          crowds is a different job from choosing animals for a farm.
        </p>
        <p>
          This playbook walks through how to judge temperament, which traits make
          an animal a good traveler, how to size your herd to the events you
          actually book, and what to settle with your veterinarian and your
          county before the first show.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Temperament comes before breed</h2>
        <p>
          Breed tells you size and coat. It tells you little about how one animal
          reacts when a toddler grabs its ear. Judge each animal on its own, over
          several weeks, before it goes on the road.
        </p>
        <ul>
          <li>Does it approach strangers, or back into a corner?</li>
          <li>How does it react to a sudden noise: a dropped bucket, a car door, a balloon pop?</li>
          <li>Will it stand while being brushed and handled on all four legs?</li>
          <li>Does it settle within a few minutes in a new pen, or pace the fence?</li>
          <li>Does it push, butt, or nibble when food is nearby?</li>
        </ul>
        <p>
          Bottle-raised animals are often easier with people but can also be pushy
          around hands. An animal that butts or nips at home will do it more under
          stress, not less. Leave that one at the farm.
        </p>
        <h2>Animals that travel well</h2>
        <p>
          Every event starts with loading. Practice it before it matters: load,
          drive around the block, unload, reward. Repeat until the animal walks on
          without a fight. Watch for animals that stop eating or drinking after a
          drive, and talk to your veterinarian about any animal that shows stress
          signs after travel.
        </p>
        <ul>
          <li>Separate animals by size in the trailer so a large goat can&apos;t crowd a lamb.</li>
          <li>Plan shade and airflow for the trailer and the pen; summer heat is the hardest part of the job.</li>
          <li>Carry water from home. Some animals refuse unfamiliar water on the first day out.</li>
          <li>Keep a written travel log for each trip: departure time, arrival time, temperature, water offered.</li>
        </ul>
        <h2>Matching the herd to the events you book</h2>
        <p>
          A backyard birthday and a county festival need different line-ups. Look at
          your last season&apos;s bookings and build around them.
        </p>
        <ul>
          <li><strong>Small parties:</strong> a handful of calm, hand-sized and knee-high animals that kids can sit with: rabbits, a couple of goats, a lamb, a duck.</li>
          <li><strong>Schools and libraries:</strong> animals that tolerate a steady stream of short visits and stand still for a group lesson.</li>
          <li><strong>Festivals:</strong> more animals than you think, so you can rotate. A long day with a crowd wears down a small herd fast.</li>
        </ul>
        <p>
          Babies sell. They also grow up, and spring kids and lambs are a seasonal
          draw, not a permanent plan. Decide in advance what happens to animals that
          outgrow the petting pen.
        </p>
        <h2>Rest, rotation, and retirement</h2>
        <p>
          Build rest into every event. Keep a shaded holding area out of reach of
          guests and rotate animals through it on a schedule you write down before
          you leave home. An animal that stops engaging, lies down and won&apos;t get
          up, or turns away from hands is telling you it&apos;s done for the day.
        </p>
        <p>
          Retirement is part of the plan too. Older animals, or ones that have
          become crowd-shy, can stay on the farm. Some operators keep a short list
          of animals for small, quiet bookings only.
        </p>
        <h2>Health records and local rules</h2>
        <p>
          Your veterinarian sets the health plan: vaccines, parasite control, and
          which animals should not be handled by the public. Ask them what records
          to carry to events and how often to update them. Keep a health record for
          each animal in the truck.
        </p>
        <p>
          Rules for exhibiting animals vary by state and county. Before you book,
          call your state agriculture department and your county about permits,
          health certificates for crossing county or state lines, and any
          hand-washing requirements for public animal contact. In California or
          Nevada, for example, the answer may differ from one county to the next.
          Ask venues whether they have their own animal rules too. Then ask your
          insurance agent whether your policy fits each animal type you plan to
          bring.
        </p>
      </>
    ),
  },

  // ── 2. Pony ride line management ──
  {
    slug: "pony-ride-line-management",
    download: "rider-rules-sign",
    title: "Pony Ride Line Management: Rider Limits, Helmets, and Wait Times",
    summary:
      "Run a pony or camel ride line that moves: posted rider limits set with your vet, a helmet routine, a check-in spot, and honest wait times.",
    category: "Safety",
    memberOnly: true,
    printable: true,
    outline: [
      "Set rider limits for each animal",
      "Post the rules where parents read them",
      "The helmet routine",
      "Building a line that moves",
      "When to stop the ride",
    ],
    teaser: (
      <>
        <p>
          A ride line goes wrong in the first five minutes: a parent asks if their
          ten-year-old can ride, nobody knows the limit, and the handler makes a
          call in front of a crowd. Rider limits, helmet rules, and a clear check-in
          spot settle those questions before anyone is in line.
        </p>
        <p>
          This playbook covers how to set and post limits, run a helmet routine
          without slowing the line, and give parents an honest wait time.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Set rider limits for each animal</h2>
        <p>
          Every pony and camel is different. Size, age, fitness, and saddle all
          change what an animal can safely carry. Set a written limit for each
          animal with your veterinarian and your farrier, and review it when an
          animal ages, gains or loses condition, or changes tack.
        </p>
        <ul>
          <li>Rider weight limit, per animal</li>
          <li>Rider height or age range, if you use one</li>
          <li>Maximum rides per hour and per day</li>
          <li>Required rest between sets</li>
        </ul>
        <p>
          Put the numbers on paper and carry them. When a parent pushes back, the
          handler can point to the sign instead of making a judgment call on the spot.
        </p>
        <h2>Post the rules where parents read them</h2>
        <p>
          The rider rules sign goes at the start of the line, at adult eye level,
          where people stand while they wait. Keep it short:
        </p>
        <ul>
          <li>Rider limits (filled in from your own written limits)</li>
          <li>Helmets required, provided at check-in</li>
          <li>Closed-toe shoes</li>
          <li>One rider per animal; a handler leads every ride</li>
          <li>Parents stay outside the ride ring</li>
          <li>Handlers may decline any ride</li>
        </ul>
        <p>
          The last line matters. It tells the crowd before anything happens that
          the handler&apos;s call is final.
        </p>
        <h2>The helmet routine</h2>
        <p>
          Bring more helmets than you think you need, in several sizes. Fit the
          helmet at check-in, not at the mounting block, so the next rider is
          ready when the ride ends.
        </p>
        <ul>
          <li>Check the fit: snug, level on the forehead, strap buckled.</li>
          <li>Wipe the inside between riders and keep a few disposable liners.</li>
          <li>Pull any helmet that has taken a hard hit or has a cracked shell.</li>
          <li>Ask your insurance agent whether your policy or the venue requires helmets, and keep that answer on file.</li>
        </ul>
        <h2>Building a line that moves</h2>
        <p>
          A long, unclear line makes parents restless and kids pushy. Shape it.
        </p>
        <ul>
          <li><strong>Rope or fence the queue</strong> so it runs away from the ride ring, not along it.</li>
          <li><strong>One check-in person</strong> handles the questions, the helmet fitting, and any tickets or wristbands. Handlers stay with the animals.</li>
          <li><strong>Time a full cycle</strong> (mount, ride, dismount) early in the day, then multiply by the number of children ahead. Give parents that number honestly.</li>
          <li><strong>Close the line on time.</strong> Put a staff member or a sign at the end of the queue when you&apos;re near the last ride slot. Turning people away at the front is harder.</li>
        </ul>
        <p>
          For festivals, ask the organizer whether they want ticketed rides or
          open rides. Tickets help you count rides per animal and keep cash away
          from the handlers.
        </p>
        <h2>When to stop the ride</h2>
        <p>
          Write down your stop conditions before the season starts and brief every
          handler on them: lightning or high wind, heat above the level your
          veterinarian set, an animal that is sweating heavily, favoring a leg, or
          refusing to walk. Stopping early costs a few rides. An injured animal or
          rider costs much more.
        </p>
        <p>
          Log each stop on your event run sheet with the time and the reason.
          The rider rules sign is a member download with blank fields for your
          own limits.
        </p>
      </>
    ),
  },

  // ── 3. Pitching beer burros to venues ──
  {
    slug: "pitch-beer-burros-to-venues",
    title: "Pitching Beer Burros to Wedding Venues and Planners",
    summary:
      "How to get on a wedding venue's preferred-vendor list: what venues worry about, what to put in your pitch packet, and an outreach email you can send this week.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "Why venues and planners are the real customer",
      "What a venue coordinator worries about",
      "Build a one-page pitch packet",
      "The outreach email",
      "The follow-up and the site visit",
    ],
    teaser: (
      <>
        <p>
          Couples find beer burros on social media, but they book what their venue
          and planner say yes to. One venue coordinator who knows your service can
          send you couples every season. One who has never heard of you can just
          say no.
        </p>
        <p>
          This playbook covers what coordinators worry about, the packet that
          answers those worries, and an outreach email script you can adapt today.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Why venues and planners are the real customer</h2>
        <p>
          Couples ask their venue what is allowed. Planners build the timeline and
          decide where a cocktail-hour feature fits. If you are on the venue&apos;s
          preferred-vendor list or in a planner&apos;s phone, you are an easy yes.
          If not, you are a question that needs an answer, and many couples drop
          the idea.
        </p>
        <h2>What a venue coordinator worries about</h2>
        <ul>
          <li><strong>Insurance:</strong> will you name the venue on a certificate of insurance, and how fast can you send it?</li>
          <li><strong>Alcohol:</strong> who pours, and does it follow the venue&apos;s bar policy? (The companion playbook covers this.)</li>
          <li><strong>The grounds:</strong> where do the animals stand, what about manure, and will you damage the lawn?</li>
          <li><strong>Timing:</strong> how long you need for load-in, and whether you can be gone before dinner service.</li>
          <li><strong>Guests:</strong> how you keep animals calm around crowds, music, and children.</li>
        </ul>
        <p>
          Answer each one before they ask. That is the whole pitch.
        </p>
        <h2>Build a one-page pitch packet</h2>
        <p>
          One page, PDF, with your business name on top. Include:
        </p>
        <ul>
          <li>Three or four real photos from past events, with permission from the couples.</li>
          <li>What you bring: number of burros, handlers, saddlebag setup, ground cover.</li>
          <li>Your footprint: space needed, surface, shade, and vehicle access.</li>
          <li>A typical timeline: arrival, setup, guest time, teardown.</li>
          <li>Your clean-up promise in plain words.</li>
          <li>A line stating you carry insurance and can send a certificate naming the venue.</li>
          <li>Your phone, email, and booking link.</li>
        </ul>
        <p>
          Leave prices off the venue packet. Prices change, and couples should
          get quotes from you directly.
        </p>
        <h2>The outreach email</h2>
        <p>
          Find the events or venue coordinator by name on the venue&apos;s site or
          by calling the front desk. Send one short email per venue. Swap in the
          bracketed details.
        </p>
        <blockquote>
          <p><strong>Subject:</strong> Beer burros for [Venue Name] cocktail hours</p>
          <p>Hi [First Name],</p>
          <p>
            I run [Business Name], a beer burro service based in [City]. Our mini
            donkeys carry drinks in saddlebags during cocktail hour and photos, with
            a handler beside every animal.
          </p>
          <p>
            I&apos;d like to make it easy for you to say yes when a couple asks. We
            can send a certificate of insurance naming [Venue Name], we work with
            your bar team so drinks follow your alcohol policy, and we haul away
            every bit of ground cover before we leave.
          </p>
          <p>
            I&apos;ve attached a one-page overview with our footprint and timeline.
            Could I stop by for ten minutes in the next couple of weeks to see
            where the burros would fit on your grounds?
          </p>
          <p>Thanks,<br />[Your Name]<br />[Phone] · [Booking link]</p>
        </blockquote>
        <p>
          The same email works for planners. Swap the site-visit ask for a short
          call, and offer to send photos from a venue they already work with.
        </p>
        <h2>The follow-up and the site visit</h2>
        <p>
          Follow up once, about a week later, with a single line and one new photo.
          If you get the visit, bring the packet printed, walk the grounds with the
          coordinator, and agree on a standard spot for the burros. Write that spot
          into your notes so the next couple at that venue gets the same answer.
        </p>
        <p>
          After each wedding at a venue, send the coordinator a thank-you and a few
          photos they can use. Ask whether they would add you to their vendor list.
          Keep a simple tracker of every venue you contact, the date, and the
          answer, and plan to work through it each winter before booking season.
        </p>
      </>
    ),
  },

  // ── 4. Alcohol and beer burros ──
  {
    slug: "beer-burro-alcohol-service",
    title: "Alcohol and Beer Burros: Who Pours, Venue Rules, and Questions to Ask",
    summary:
      "Sort out who serves the drinks before every beer burro booking: the questions to ask the venue, the client, and your insurance agent, and how to put the answers in writing.",
    category: "Operations",
    memberOnly: true,
    printable: true,
    outline: [
      "Why alcohol is the first question",
      "Questions for the venue",
      "Questions for the client",
      "Questions for your insurance agent",
      "Putting the answers in writing",
    ],
    teaser: (
      <>
        <p>
          The burros are the easy part. The drinks in the saddlebags raise the
          questions: who buys them, who pours them, who checks IDs, and whether the
          venue allows outside alcohol at all. The answers depend on your state,
          the venue, and the client, so settle them for each booking.
        </p>
        <p>
          This playbook gives you the questions to ask, who to ask, and how to
          record the answers. It is not legal advice; your state liquor authority
          and the venue have the final word.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Why alcohol is the first question</h2>
        <p>
          Liquor rules vary by state, and sometimes by county or city. Venues add
          their own policies on top. A setup that works at one wedding may not be
          allowed at the next. Many beer burro services handle the animals and
          the saddlebags while the venue&apos;s or client&apos;s licensed bartender
          handles the drinks, but don&apos;t assume that arrangement. Confirm it each
          time.
        </p>
        <p>
          Before your first booking, look up your state alcohol beverage control
          agency and read what it says about serving at private events and
          catered venues. If anything is unclear, ask the agency or a lawyer
          rather than guessing. California and Nevada, for example, each publish
          their own rules.
        </p>
        <h2>Questions for the venue</h2>
        <ul>
          <li>Does the venue allow drinks to be served from the saddlebags?</li>
          <li>Who is the licensed bartender or caterer for this event?</li>
          <li>Does the venue require all alcohol to be purchased through them?</li>
          <li>Who loads the saddlebags, and where?</li>
          <li>Who checks IDs for guests taking a drink from the burros?</li>
          <li>Is there a cut-off time for alcohol service the burros must follow?</li>
          <li>Are there areas where drinks are not allowed (ceremony site, parking lot)?</li>
          <li>What insurance does the venue require from you, and does it need to be named on your certificate?</li>
        </ul>
        <h2>Questions for the client</h2>
        <ul>
          <li>Have you confirmed with your venue that saddlebag drink service is allowed?</li>
          <li>Who is your bartender or caterer, and can we have their contact?</li>
          <li>What drinks will go in the saddlebags: beer, wine, canned cocktails, or non-alcoholic only?</li>
          <li>Do you want a non-alcoholic option in every bag?</li>
          <li>Will there be guests under drinking age near the burros?</li>
        </ul>
        <p>
          Offer a non-alcoholic package too. Some venues will only say yes to
          sodas, water, and sparkling cider, and it keeps the booking alive.
        </p>
        <h2>Questions for your insurance agent</h2>
        <p>
          Don&apos;t assume your animal liability policy addresses anything to do
          with alcohol. Ask your agent directly:
        </p>
        <ul>
          <li>Does my policy respond if a guest is hurt after drinking from the saddlebags?</li>
          <li>Does it matter whether my staff or the venue&apos;s bartender hands out the drinks?</li>
          <li>Do I need liquor liability, and how does it work if someone else is pouring?</li>
          <li>What do venues usually ask to see on my certificate for these events?</li>
        </ul>
        <p>
          Get the answers in an email so you can find them later.
        </p>
        <h2>Putting the answers in writing</h2>
        <p>
          Add an alcohol section to your booking agreement for every beer burro
          event. Spell out:
        </p>
        <ul>
          <li>The name of the licensed bartender or caterer serving the drinks</li>
          <li>Who supplies the drinks and who loads the bags</li>
          <li>That your handlers manage the animals and do not serve or check IDs, if that is the arrangement</li>
          <li>That the client is responsible for confirming venue approval</li>
          <li>Your right to pause drink service if guests crowd or handle the animals unsafely</li>
        </ul>
        <p>
          Have your own lawyer review that section once, then reuse it. On event
          day, introduce yourself to the bartender before guests arrive and agree
          on where and when the bags get loaded.
        </p>
      </>
    ),
  },

  // ── 5. Goat yoga partnerships ──
  {
    slug: "goat-yoga-studio-partnerships",
    download: "goat-yoga-sign-in-sheet",
    title: "Partnering With Yoga Studios and Breweries for Goat Yoga",
    summary:
      "Set up recurring goat yoga classes with yoga studios and breweries: what each partner brings, how to split the work, and a sign-in routine that keeps class day organized.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "Why partners beat one-off bookings",
      "What a yoga studio brings",
      "What a brewery brings",
      "Agreeing on who does what",
      "Class day and the sign-in sheet",
    ],
    teaser: (
      <>
        <p>
          A goat yoga class needs three things: goats, a yoga teacher, and a space
          with people who want to come. Most goat owners only have the first. A
          studio partner brings the teacher and students; a brewery brings the
          space and the crowd. Together you can run a recurring class instead of
          chasing one-off bookings.
        </p>
        <p>
          This playbook covers what each kind of partner brings, how to split the
          work, and how to run class day with a printable sign-in sheet.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Why partners beat one-off bookings</h2>
        <p>
          A one-off private party means new logistics every time. A monthly class
          with the same partner means the same setup, the same teacher, and a
          partner who promotes it to their own email list and social followers.
          You spend your time on the goats, not on finding the next customer.
        </p>
        <h2>What a yoga studio brings</h2>
        <ul>
          <li>Certified yoga instructors who know how to adjust poses for a mixed group</li>
          <li>A student list and booking system</li>
          <li>Credibility with people who already practice yoga</li>
        </ul>
        <p>
          Studios rarely want goats inside. Ask whether they have an outdoor patio,
          a nearby park they use, or whether they would run the class at your
          farm or a brewery. When you pitch, lead with a summer or fall series of
          four to six classes rather than a single date. It gives them something to
          promote.
        </p>
        <h2>What a brewery brings</h2>
        <ul>
          <li>Outdoor space, restrooms, and parking</li>
          <li>A crowd that already shows up on weekends</li>
          <li>A natural after-class draw: people stay for a drink and the brewery gets the sales</li>
        </ul>
        <p>
          Breweries often lack a teacher. Bring one, or pair a studio and a
          brewery together and run the class at the brewery. Ask the brewery about
          its own rules on animals, and keep goats and guests&apos; drinks
          separated during class.
        </p>
        <h2>Agreeing on who does what</h2>
        <p>
          Put the split in a short written agreement before the first class. Cover:
        </p>
        <ul>
          <li><strong>Ticketing:</strong> who sells tickets, who collects money, and how and when revenue is split.</li>
          <li><strong>Promotion:</strong> who posts, who emails, and who makes the event page.</li>
          <li><strong>Setup:</strong> who brings mats, fencing, ground cover, shade, and water.</li>
          <li><strong>Waivers:</strong> whose waiver every participant signs, and who collects them.</li>
          <li><strong>Insurance:</strong> what certificates each partner needs. Ask your insurance agent whether your policy fits classes where the public is on the ground with your animals, and whether the partner should be named on a certificate.</li>
          <li><strong>Weather:</strong> the rain call deadline and whether tickets roll to the next date or refund.</li>
          <li><strong>Class size:</strong> a cap that fits your goat count and the space.</li>
        </ul>
        <h2>Class day and the sign-in sheet</h2>
        <p>
          Arrive early enough to set up the pen, check the ground for anything the
          goats should not eat, and let the goats settle before people arrive.
        </p>
        <ul>
          <li>Set up a sign-in table at the entrance with the printed sign-in sheet.</li>
          <li>Check each participant against the ticket list and confirm a signed waiver.</li>
          <li>Give a short goat briefing before class: no picking up goats without a handler, keep food and drinks off the mat, tell a handler if a goat seems stressed.</li>
          <li>Keep at least one handler free during class who is not teaching or taking photos.</li>
          <li>Rotate goats out for rest. Have a shaded pen ready.</li>
        </ul>
        <p>
          The sign-in sheet doubles as your contact list. Add a checkbox for
          participants who want to hear about the next class, and send them the
          date within a day or two while the photos are still fresh. The goat yoga
          sign-in sheet is a member download with columns for name, email, waiver
          check, and that opt-in.
        </p>
      </>
    ),
  },

  // ── 6. School programs ──
  {
    slug: "school-programs-that-book",
    download: "school-program-one-sheet",
    title: "Writing an Education Program Schools Will Book",
    summary:
      "Turn an animal show into a school program teachers can justify: tie it to grade-level science topics, write clear learning goals, and send a one-sheet the office can approve.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "Think like the teacher who has to justify it",
      "Tie each program to a science topic",
      "Write the program description",
      "The one-sheet and who to send it to",
      "Running the program on the day",
    ],
    teaser: (
      <>
        <p>
          Teachers don&apos;t book an animal show. They book a lesson about habitats,
          life cycles, or adaptations that happens to have a live owl in it. If
          your program description reads like an entertainment act, it competes
          with every other assembly. If it reads like a science lesson, it gets
          approved.
        </p>
        <p>
          This playbook shows how to shape a program around grade-level science
          topics, write it up so the front office can approve it, and run it so
          teachers ask you back.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Think like the teacher who has to justify it</h2>
        <p>
          Teachers often need to explain a visitor to a principal or a parent group
          paying for it. Give them the words. They want to know what students will
          learn, which grades it fits, how long it runs, how many students you can
          take, and what they need to provide.
        </p>
        <h2>Tie each program to a science topic</h2>
        <p>
          Elementary and middle-school science covers a few topics again and again.
          Build one program per topic instead of one show for everyone:
        </p>
        <ul>
          <li><strong>Habitats:</strong> where each animal lives, what it needs from that place, and what happens when the habitat changes.</li>
          <li><strong>Life cycles:</strong> egg to adult for reptiles and birds; how long each stage lasts.</li>
          <li><strong>Adaptations:</strong> a hawk&apos;s eyes, a snake&apos;s scales, a tortoise&apos;s shell, and what each one does for survival.</li>
          <li><strong>Food chains:</strong> predators, prey, and what each animal eats in the wild.</li>
          <li><strong>Classification:</strong> what makes a bird a bird, a reptile a reptile, and how to tell them apart.</li>
        </ul>
        <p>
          Ask the teacher which unit their class is in, and match the program to
          it. Write a younger and an older version of each: simpler words and more
          touching for younger grades, more vocabulary and questions for older ones.
        </p>
        <h2>Write the program description</h2>
        <p>
          Keep each program to one short block a teacher can paste into a request
          form:
        </p>
        <ul>
          <li><strong>Title:</strong> topic first, e.g. &ldquo;Built to Survive: Reptile Adaptations.&rdquo;</li>
          <li><strong>Grades:</strong> the range it fits.</li>
          <li><strong>Learning goals:</strong> two or three statements that start with &ldquo;Students will&hellip;&rdquo; e.g. &ldquo;Students will name three adaptations and explain what each helps the animal do.&rdquo;</li>
          <li><strong>Animals:</strong> which ones may come, noting that the line-up depends on animal health that day.</li>
          <li><strong>Format:</strong> length, group size, classroom or assembly, and whether students touch animals.</li>
          <li><strong>What we need:</strong> space, an outlet, a table, a hand-washing stop.</li>
        </ul>
        <p>
          Add a short follow-up activity teachers can use after you leave: three
          discussion questions or a drawing prompt. It shows the visit is part of
          the lesson, not a break from it.
        </p>
        <h2>The one-sheet and who to send it to</h2>
        <p>
          The school program one-sheet puts your programs, grade ranges, format,
          and booking contact on a single page. Note that you carry insurance and
          can send a certificate naming the school or district.
        </p>
        <p>
          Send it to the people who book visitors: grade-level team leads, science
          teachers, school librarians, and parent-teacher organization chairs, who
          often fund assemblies. Many districts also keep an approved vendor or
          enrichment list with its own application. Ask the front office whether
          yours has one and how to apply. Send in late summer and again in January
          when spring units are planned.
        </p>
        <h2>Running the program on the day</h2>
        <ul>
          <li>Check in at the office; schools have visitor procedures and some ask for background checks or ID.</li>
          <li>Ask the teacher about students with allergies, fears, or mobility needs before you start.</li>
          <li>Keep animals in carriers until the room is ready and students are seated.</li>
          <li>Set clear touch rules and have students wash or sanitize hands afterward.</li>
          <li>Leave the follow-up activity and your one-sheet with the teacher.</li>
        </ul>
        <p>
          Check your state and county rules for exhibiting the species you bring,
          and confirm any district rules on animals in classrooms before you
          confirm the date. Email the teacher a thank-you within a day and ask
          which unit they teach next term.
        </p>
      </>
    ),
  },

  // ── 7. Holiday calendar ──
  {
    slug: "holiday-calendar-by-september",
    title: "Selling Your Holiday Calendar by September: Churches, Tree Lots, and Markets",
    summary:
      "Book the November–December season before it starts: who plans holiday events and when, how to pitch churches, tree lots, and holiday markets, and how to fill the calendar weekend by weekend.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "Why September is the deadline",
      "Churches and live nativities",
      "Christmas tree lots",
      "Holiday markets, parades, and tree lightings",
      "Filling the calendar weekend by weekend",
    ],
    teaser: (
      <>
        <p>
          Holiday animal work is a short season with a hard ceiling: only so many
          weekends between Thanksgiving and Christmas, and every client wants the
          same ones. Churches, tree lots, and holiday markets plan those weekends
          in late summer. If your pitch lands in November, the dates are gone.
        </p>
        <p>
          This playbook covers who books holiday animals, when they decide, what to
          say to each, and how to lay out the season so your best weekends go to
          the best-fit clients.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Why September is the deadline</h2>
        <p>
          Church committees, tree lot owners, and market organizers set their
          holiday plans weeks or months ahead. Their budgets are often approved in
          early fall. By the time the first wreath goes up, the paperwork for the
          season&apos;s entertainment is done. Send your first pitch in August or
          early September and follow up before the end of the month.
        </p>
        <h2>Churches and live nativities</h2>
        <p>
          Churches book animals for live nativity scenes, Christmas pageants, and
          drive-through nativities. The contact is usually the children&apos;s
          ministry leader, an events coordinator, or the office manager.
        </p>
        <ul>
          <li>Ask what scene they plan, how many nights, and whether it is indoors, outdoors, or drive-through.</li>
          <li>Offer a set list: sheep, a donkey, goats, a camel, depending on what you have.</li>
          <li>Explain how long animals can stand in a scene and how you rotate them.</li>
          <li>Ask who handles costumes and where the animals stand relative to the actors.</li>
        </ul>
        <p>
          Multi-night nativities can fill a whole week. Price and plan them as a
          run, and ask whether they want the same dates next year when you finish.
        </p>
        <h2>Christmas tree lots</h2>
        <p>
          Tree lots want families to stay longer and come back. Reindeer and a
          small petting pen do both. Contact the lot owner or manager, often before
          the lot even opens, since many lots set up right after Thanksgiving.
        </p>
        <ul>
          <li>Pitch recurring weekend slots, e.g. every Saturday afternoon in December.</li>
          <li>Ask about space near the entrance, power for lights, and where trailers can park.</li>
          <li>Suggest a photo spot with the animals; lots can promote it on their own social pages.</li>
        </ul>
        <h2>Holiday markets, parades, and tree lightings</h2>
        <p>
          City tree lightings, downtown holiday markets, and holiday parades are
          often run by a city events office, a downtown business association, or a
          chamber of commerce. Many require a vendor application with a deadline,
          and some ask for a certificate of insurance at the same time.
        </p>
        <ul>
          <li>Search your city and nearby towns for last year&apos;s holiday events and note who organized them.</li>
          <li>Ask whether they want animals as an attraction, a parade entry, or a booth.</li>
          <li>For carriage rides and hayrides, ask about route, road closures, and where riders load.</li>
          <li>Ask early what certificate the city or organizer needs, and send it with your application.</li>
        </ul>
        <h2>Filling the calendar weekend by weekend</h2>
        <p>
          Lay out every date from mid-November to December 24 in one view before
          you send a single pitch. Mark the days you can work, how many teams or
          trailers you can run, and how much travel your animals can handle in a
          day.
        </p>
        <ul>
          <li><strong>Lock anchor bookings first:</strong> multi-night nativities and recurring tree-lot weekends fill the calendar with the least driving.</li>
          <li><strong>Fit one-off events around them:</strong> tree lightings, school concerts, office parties.</li>
          <li><strong>Hold rest days:</strong> animals need them in December as much as any other month.</li>
          <li><strong>Take deposits:</strong> a date isn&apos;t booked until the deposit and signed agreement are in.</li>
        </ul>
        <p>
          When the season ends, send every holiday client a thank-you with photos
          and ask whether they want to hold the same dates next year. Booking next
          December starts this January.
        </p>
      </>
    ),
  },
];

export const PLAYBOOK_TYPES: Record<string, CategorySlug[]> = {
  "choosing-petting-zoo-animals": ["petting-zoos", "mobile-farms"],
  "pony-ride-line-management": ["pony-rides", "camel-rides"],
  "pitch-beer-burros-to-venues": ["beer-burros"],
  "beer-burro-alcohol-service": ["beer-burros"],
  "goat-yoga-studio-partnerships": ["goat-yoga"],
  "school-programs-that-book": [
    "reptile-exhibits",
    "birds-of-prey",
    "wildlife-education",
    "exotic-animal-encounters",
    "mobile-farms",
  ],
  "holiday-calendar-by-september": [
    "reindeer-visits",
    "live-nativity",
    "camel-rides",
    "hayrides-carriage-rides",
  ],
};
