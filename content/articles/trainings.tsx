import type { ArticleContent } from "./index";
import type { CategorySlug } from "@/lib/directory";

// Standalone member playbooks (not course lessons — no `lesson` field).
// `teaser` and `outline` are public; `body` renders only for members.
// Written to the blog-writing skill's rules. No invented stats, prices,
// testimonials, coverage claims, or promises of leads.

export const TRAININGS: ArticleContent[] = [
  {
    slug: "first-30-days-paws-member",
    title: "Your First 30 Days as a PAWS Member",
    summary:
      "A week-by-week checklist for new members: finish your listing, add the badge, set up fast replies, grab the signs and forms, and start collecting reviews.",
    category: "Business",
    memberOnly: true,
    printable: true,
    outline: [
      "Week 1: finish your listing",
      "Week 2: put the badge to work",
      "Week 3: get ready for requests",
      "Week 4: Google profile and reviews",
      "What to check on day 30",
    ],
    teaser: (
      <>
        <p>
          A half-finished listing with no photos and a one-line description looks
          like a business that might not show up. The first month of membership is
          the time to fix that, while the setup is fresh and before spring or fall
          booking season hits.
        </p>
        <p>
          This playbook breaks the first 30 days into four short weeks. Each week
          takes an hour or two, and every step points to a section of your member
          dashboard: My listing, Leads, Downloads, Badge, Benefits, and Course.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Week 1: finish your listing</h2>
        <p>
          Open <strong>My listing</strong> and fill every field. Families compare
          two or three operators side by side, and empty fields lose that
          comparison before anyone reads your prices.
        </p>
        <ul>
          <li>Upload at least six photos: animals up close, your pen or setup, a guest moment (with permission), and your trailer or vehicle with signage.</li>
          <li>Write a description that names the animals you bring, the events you work, and how long a standard visit runs.</li>
          <li>Set your service area to the towns you actually drive to. A listing that covers half of California but only books near Fresno sets up awkward calls.</li>
          <li>Add your phone, website, and social links, and double-check them by tapping each one on your phone.</li>
        </ul>
        <h2>Week 2: put the badge to work</h2>
        <p>
          Go to <strong>Badge</strong> and download the member badge. Put it in
          your website footer, your Facebook and Instagram profile sections, and
          your email signature. Link it to your PAWS listing so people who click
          land on your full profile.
        </p>
        <p>
          The badge says you belong to a trade association for animal-attraction
          operators. Describe it that way. Don&apos;t call it a certification or a
          seal of approval.
        </p>
        <h2>Week 3: get ready for requests</h2>
        <p>
          Check <strong>Leads</strong> and turn on notifications so booking
          requests reach your phone, not just your inbox. A request that sits until
          Monday has often gone to someone else. The playbook{" "}
          <em>Answering a Booking Request in Under an Hour</em> has copy-paste
          replies you can save now.
        </p>
        <p>
          Then open <strong>Downloads</strong> and print what you&apos;ll use this
          season: hand-washing and ask-before-petting signs, the inquiry intake
          form, the event booking agreement, and the incident report form. Have
          your attorney review any agreement or waiver before you use it, since
          rules differ by state.
        </p>
        <p>
          Spend ten minutes in <strong>Benefits</strong>. Note any discount codes
          for tools you already pay for.
        </p>
        <h2>Week 4: Google profile and reviews</h2>
        <p>
          In <strong>Course</strong>, start with lesson 1 on Google Business
          Profile. Most mobile operators either have no profile or set it up as a
          storefront by mistake. The lesson walks through the service-area setup.
        </p>
        <p>
          Then ask five past clients for a review. Pick people whose events went
          well and who you&apos;ve heard from since. Send a short text with the
          direct review link:
        </p>
        <blockquote>
          Hi Maria, thanks again for having us at Lucas&apos;s party in March. If
          you have two minutes, a Google review helps other parents find us:
          [link]. Thank you!
        </blockquote>
        <p>
          Lesson 10 in the course covers how to make review requests a habit after
          every event.
        </p>
        <h2>What to check on day 30</h2>
        <ul>
          <li>My listing: every field filled, six or more photos, service area matches where you drive.</li>
          <li>Badge: live on your website and at least one social profile.</li>
          <li>Leads: notifications on, reply scripts saved on your phone.</li>
          <li>Downloads: signs printed and in the trailer.</li>
          <li>Course: lesson 1 done, Google profile live or in verification.</li>
          <li>Reviews: five requests sent.</li>
        </ul>
        <p>
          Membership doesn&apos;t guarantee requests or bookings. What these steps
          do is make sure that when someone finds you, your listing and your
          replies look like a business ready to show up on time.
        </p>
      </>
    ),
  },
  {
    slug: "answer-leads-fast",
    download: "lead-reply-scripts",
    title: "Answering a Booking Request in Under an Hour",
    summary:
      "Reply scripts for birthday, school, wedding, corporate, and fair requests, plus what to ask in the first message and when to follow up.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "Why the first hour matters",
      "What every first reply needs",
      "Copy-paste reply scripts",
      "Questions to ask by event type",
      "Follow-up timing",
    ],
    teaser: (
      <>
        <p>
          People planning a party or a school event rarely contact one operator.
          They send three or four requests in an evening and book whoever answers
          first with a clear price and a date confirmation. A thoughtful reply the
          next afternoon often arrives after the decision.
        </p>
        <p>
          The fix is a set of saved replies you can send from your phone in two
          minutes, then a short follow-up schedule so nothing slips.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Why the first hour matters</h2>
        <p>
          The person asking is usually still at their screen, still comparing.
          Answer while they&apos;re there and you become the operator they talk
          to. You don&apos;t need the full quote in that first message. You need to
          confirm the date, give a price range or starting rate, and ask two or
          three questions.
        </p>
        <h2>What every first reply needs</h2>
        <ul>
          <li>Their name and the event date, so they know you read the request.</li>
          <li>Whether the date is open. If you&apos;re not sure, say you&apos;re checking and will confirm by a specific time.</li>
          <li>Your starting rate or package names, pulled from your rate sheet.</li>
          <li>Two or three questions that let you send a firm quote.</li>
          <li>One clear next step: &ldquo;Reply with the address and I&apos;ll send the agreement.&rdquo;</li>
        </ul>
        <h2>Copy-paste reply scripts</h2>
        <p>Save these in your phone&apos;s text shortcuts or notes app. Edit the brackets.</p>
        <p><strong>Birthday party</strong></p>
        <pre>{`Hi [Name], thanks for reaching out! [Date] is open for us.
Our backyard package is [length] with [animals], and handlers
stay with the animals the whole visit. Starts at [rate].
Three quick questions: how many kids, roughly what ages, and
is the yard grass or concrete? I can send a firm quote tonight.`}</pre>
        <p><strong>School, daycare, or library</strong></p>
        <pre>{`Hi [Name], thank you for thinking of us for [school/library].
We have [date] available. For school visits we bring [animals]
and can do rotations by class. Can you tell me the number of
students, the grade levels, and whether we'll be indoors or
outside? I can also send a certificate of insurance and our
hand-washing setup details if your office needs them.`}</pre>
        <p><strong>Wedding or private celebration</strong></p>
        <pre>{`Hi [Name], congratulations! [Date] is open. For weddings we
usually set up during cocktail hour or the reception. Is the
venue indoors or outdoors, and does the venue need a
certificate of insurance from vendors? Once I know the venue
and timing, I'll send a quote and our booking agreement.`}</pre>
        <p><strong>Corporate event or fair</strong></p>
        <pre>{`Hi [Name], thanks for the request. We can do [date]. For
corporate and fair events we quote by hours on site and
expected crowd. What hours are you planning, how many guests
do you expect, and will we have shade and a level area near
vehicle access? I'll have a quote to you by [time] tomorrow.`}</pre>
        <h2>Questions to ask by event type</h2>
        <ul>
          <li><strong>Birthday:</strong> headcount, ages, surface, gate width for the trailer or pens, pets on site.</li>
          <li><strong>School:</strong> number of students, how many classes rotate, indoor or outdoor, who signs the agreement, any allergy notes.</li>
          <li><strong>Wedding:</strong> venue name, vendor arrival window, whether alcohol is served near your setup, the venue&apos;s vendor insurance requirements.</li>
          <li><strong>Corporate:</strong> company name for the invoice, on-site contact, parking, whether guests sign a waiver.</li>
          <li><strong>Fair or festival:</strong> vendor application deadline, booth size, hours, power and water access, overnight security if it&apos;s a multi-day event.</li>
        </ul>
        <h2>Follow-up timing</h2>
        <p>
          If you sent a quote and heard nothing, follow up the next day, then three
          days later, then stop. Keep each one short:
        </p>
        <blockquote>
          Hi [Name], checking in on [date]. I&apos;m holding it for you until
          Friday. Want me to send the agreement?
        </blockquote>
        <p>
          Only say you&apos;re holding a date if you actually are. Log every
          request in the booking follow-up tracker from Downloads so you can see
          which event types reply and which go quiet.
        </p>
      </>
    ),
  },
  {
    slug: "photos-that-get-booked",
    download: "photo-shot-list",
    title: "Photos That Get Booked: A Phone-Camera Shot List",
    summary:
      "What to photograph at every event, how to use light, how to get photo permission from parents, and how to name files so you can find them later.",
    category: "Marketing",
    memberOnly: true,
    printable: true,
    outline: [
      "The ten-shot list",
      "Light and angles with a phone",
      "Photo permission and kids' faces",
      "Naming and storing files",
      "Where each photo goes",
    ],
    teaser: (
      <>
        <p>
          A parent deciding between two petting zoos looks at the photos before the
          prices. Clean pens, calm animals, and a setup that looks safe tell them
          more than a paragraph of description. Most operators already have a phone
          good enough to take those photos. What they lack is a list.
        </p>
        <p>
          This playbook gives you a ten-shot list to work through at events, a few
          rules for light, and a permission habit that keeps you out of trouble
          with parents.
        </p>
      </>
    ),
    body: (
      <>
        <h2>The ten-shot list</h2>
        <p>Take these over your next few events. You don&apos;t need all ten at one party.</p>
        <ol>
          <li>Each animal alone, close up, at its eye level.</li>
          <li>The full setup from a distance: fencing, shade, ground cover, wash station.</li>
          <li>Your trailer or vehicle with your business name visible.</li>
          <li>A handler working with an animal, face visible (that&apos;s you or your staff).</li>
          <li>Hands petting an animal, cropped so no child&apos;s face shows.</li>
          <li>Kids from behind, lined up at the pen.</li>
          <li>The hand-washing station in use.</li>
          <li>A wide shot that shows the type of event: a school lawn, a wedding venue, a fair.</li>
          <li>Load-in or setup, for &ldquo;behind the scenes&rdquo; posts.</li>
          <li>One shot of the animals resting, with water and shade.</li>
        </ol>
        <p>
          Shots 2, 7, and 10 matter more than they look. They show the safety
          practices a careful parent or school coordinator is checking for.
        </p>
        <h2>Light and angles with a phone</h2>
        <ul>
          <li>Shoot with the sun behind you or to the side, never behind the animal.</li>
          <li>Open shade (under a tree or canopy) gives even light with no squinting.</li>
          <li>Early morning and late afternoon light is softer than midday.</li>
          <li>Crouch to the animal&apos;s eye level. Photos taken from standing height make goats and rabbits look small and far away.</li>
          <li>Tap the screen on the animal&apos;s eye to focus before you shoot.</li>
          <li>Wipe the lens. A pocket-smudged lens is the most common reason phone photos look hazy.</li>
        </ul>
        <h2>Photo permission and kids&apos; faces</h2>
        <p>
          Never post a child&apos;s face without permission from a parent or
          guardian. For schools, daycares, and libraries, ask the coordinator about
          their photo policy before the event, since many don&apos;t allow any
          student photos.
        </p>
        <ul>
          <li>Add a photo-permission line to your booking agreement so the host can say yes or no in writing. Ask your attorney how to word it for your state.</li>
          <li>At the event, ask the parent directly before taking a photo where their child is recognizable.</li>
          <li>When in doubt, shoot from behind, crop to hands, or skip it.</li>
          <li>If a parent asks you to remove a photo later, take it down the same day.</li>
        </ul>
        <h2>Naming and storing files</h2>
        <p>
          A camera roll of 4,000 unnamed photos is useless when a venue asks for
          setup pictures. After each event, move the keepers into a folder and
          rename them with the date, event type, and subject:
        </p>
        <pre>{`2026-04-12_birthday_goats-closeup.jpg
2026-04-12_birthday_full-setup.jpg
2026-05-03_school_wash-station.jpg`}</pre>
        <p>
          Keep a separate folder for photos with signed permission, so you know
          which ones are cleared for ads and your website.
        </p>
        <h2>Where each photo goes</h2>
        <ul>
          <li><strong>PAWS listing:</strong> your best close-up first, then the full setup, then a guest moment.</li>
          <li><strong>Google Business Profile:</strong> one new photo a week from recent events.</li>
          <li><strong>Venue and school pitches:</strong> setup, wash station, and resting shots.</li>
          <li><strong>Social posts:</strong> behind-the-scenes and animal close-ups, which need no permission at all.</li>
        </ul>
        <p>
          Print the shot list from Downloads and keep it in the trailer with your
          event-day run sheet.
        </p>
      </>
    ),
  },
  {
    slug: "heat-and-weather-plans",
    download: "heat-and-weather-plan",
    title: "Heat and Weather Plans for Animals at Outdoor Events",
    summary:
      "Build a written plan for heat, shade, water, rest rotation, rain, wind, and lightning — with your veterinarian's input — and put it in your contract.",
    category: "Safety",
    memberOnly: true,
    printable: true,
    outline: [
      "Start with your veterinarian",
      "Shade, water, and rest rotation",
      "Signs it's time to cut a visit short",
      "Rain, wind, and lightning",
      "Putting the policy in your contract",
    ],
    teaser: (
      <>
        <p>
          Outdoor events don&apos;t move for the weather, and hosts rarely think
          about how a July afternoon on a blacktop lot feels to a goat or a pony.
          You have to think about it for them, and decide before the booking what
          conditions mean shorter rotations, a covered setup, or no visit at all.
        </p>
        <p>
          A written heat and weather plan does three things: it keeps the animals
          safe, it gives your handlers clear rules, and it gives you something to
          point to when a host pushes back on the day.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Start with your veterinarian</h2>
        <p>
          Heat and cold tolerance varies by species, breed, age, coat, and
          condition. A young pygmy goat, a senior pony, and a ball python have
          very different limits. Sit down with your veterinarian and write down,
          for each animal or group you bring:
        </p>
        <ul>
          <li>The conditions where you shorten rotations or add rest breaks.</li>
          <li>The conditions where that animal stays home or in the trailer.</li>
          <li>Warning signs your vet wants handlers to watch for.</li>
          <li>What to do on site if an animal shows those signs, and who to call.</li>
        </ul>
        <p>
          Use your vet&apos;s numbers, not ones you read online. Review them once a
          year and whenever you add a new animal.
        </p>
        <h2>Shade, water, and rest rotation</h2>
        <ul>
          <li><strong>Shade:</strong> bring your own canopy or shade cloth. Don&apos;t count on the host&apos;s tree, which moves its shadow over a two-hour event.</li>
          <li><strong>Surface:</strong> blacktop and concrete hold heat. Ask about the surface when you book and bring mats or ground cover if it&apos;s hard.</li>
          <li><strong>Water:</strong> carry more than you think you need. Fresh water available in the pen and in the trailer at all times.</li>
          <li><strong>Rest rotation:</strong> plan which animals rest while others work. Write the schedule on your run sheet so a new helper can follow it.</li>
          <li><strong>Trailer:</strong> park it in shade with ventilation open, and never leave animals in a closed vehicle.</li>
        </ul>
        <h2>Signs it&apos;s time to cut a visit short</h2>
        <p>
          Give every handler the authority to pull an animal without asking first.
          Reasons to end the visit early, or rest an animal for the remainder:
        </p>
        <ul>
          <li>Any warning sign on your vet&apos;s list.</li>
          <li>Conditions hit the limits in your written plan.</li>
          <li>The crowd is too large or rough for the animals to get breaks.</li>
          <li>Shade or water can&apos;t be kept up as the sun moves.</li>
        </ul>
        <p>
          Tell the host calmly and point to the plan they agreed to: &ldquo;Per our
          weather policy, we&apos;re moving the animals to rest now. We&apos;ll
          finish with the bunnies under the canopy.&rdquo;
        </p>
        <h2>Rain, wind, and lightning</h2>
        <ul>
          <li><strong>Rain:</strong> decide in advance whether you work in light rain, under cover only, or not at all. Mud and wet fencing change footing for animals and kids.</li>
          <li><strong>Wind:</strong> canopies and shade cloth can lift. Stake and weight everything, and take canopies down when gusts pick up.</li>
          <li><strong>Lightning:</strong> when you hear thunder, move people and animals to shelter. Don&apos;t wait for the host to call it.</li>
          <li>Check the forecast the night before and the morning of. Text the host early if the plan changes.</li>
        </ul>
        <h2>Putting the policy in your contract</h2>
        <p>
          Put a weather section in your booking agreement so the host sees it
          before paying a deposit. It should say:
        </p>
        <ul>
          <li>You may shorten, move, or end a visit for animal welfare or guest safety.</li>
          <li>How you handle rain dates, rescheduling, and the deposit when weather cancels an event.</li>
          <li>What the host provides: shade, a level surface, water access, and a covered backup spot if one exists.</li>
        </ul>
        <p>
          Have your attorney review the wording, since contract and refund rules
          vary by state. Lesson 13 in the course covers deposits and rain policies
          in more detail. Print the heat and weather plan template from Downloads,
          fill it in with your vet, and keep a copy in the trailer.
        </p>
      </>
    ),
  },
  {
    slug: "saying-no-gracefully",
    title: "Saying No to Bad-Fit Events (Without Burning Bridges)",
    summary:
      "Red flags that mean an event isn't safe or workable for your animals, scripts for turning it down politely, and how to refer the host elsewhere.",
    category: "Business",
    memberOnly: true,
    printable: true,
    outline: [
      "Red flags to catch before you book",
      "Ask before you decline",
      "Scripts for saying no",
      "Referring the event to another operator",
      "Keeping the door open",
    ],
    teaser: (
      <>
        <p>
          Some bookings cost more than they pay. A party with no shade on a hot
          afternoon, a crowd three times bigger than the host said, or a bar set up
          next to the pen can put animals and guests at risk and leave you with a
          bad review either way.
        </p>
        <p>
          Turning those events down is part of running the business. Done well, the
          host still thinks of you next time, and sometimes the next request is
          the one you want.
        </p>
      </>
    ),
    body: (
      <>
        <h2>Red flags to catch before you book</h2>
        <ul>
          <li><strong>No shade or a bad surface:</strong> a gravel lot or blacktop at midday with no room for your canopy.</li>
          <li><strong>Unrealistic headcount:</strong> a host wants two goats for 300 festival guests, or 40 toddlers with one rotation.</li>
          <li><strong>Alcohol around the animals:</strong> a bar inside or beside the pen, or adults expected to handle animals while drinking.</li>
          <li><strong>No deposit:</strong> a host who won&apos;t pay a deposit or sign an agreement.</li>
          <li><strong>Pressure to skip your rules:</strong> asking for animals to be passed around, ridden by adults past your limits, or kept out past your heat plan.</li>
          <li><strong>Unclear location:</strong> &ldquo;somewhere in the park, we&apos;ll figure it out&rdquo; with no permit or contact on site.</li>
        </ul>
        <h2>Ask before you decline</h2>
        <p>
          Some red flags are fixable. Before saying no, ask one question that
          gives the host a way to meet your requirements:
        </p>
        <ul>
          <li>&ldquo;Can we set up near the tent so we have shade?&rdquo;</li>
          <li>&ldquo;Could the bar move to the other side of the yard?&rdquo;</li>
          <li>&ldquo;For that crowd size we&apos;d bring a second handler. Want me to quote that?&rdquo;</li>
        </ul>
        <p>
          If the answer is no, or the host gets vague, decline. Don&apos;t argue
          about it.
        </p>
        <h2>Scripts for saying no</h2>
        <p><strong>Setup or safety doesn&apos;t work</strong></p>
        <blockquote>
          Hi [Name], thanks for thinking of us. After looking at the site, we
          can&apos;t bring animals without shade and a level area, so we&apos;re
          going to pass on this one. I&apos;d be glad to help with a future event
          where we can set up properly.
        </blockquote>
        <p><strong>Alcohol near the animals</strong></p>
        <blockquote>
          Hi [Name], we keep our animal area separate from alcohol service for the
          safety of the animals and guests. Since the bar needs to stay where it
          is, we&apos;re not the right fit for this event. Congratulations, and
          thank you for asking.
        </blockquote>
        <p><strong>No deposit or agreement</strong></p>
        <blockquote>
          Hi [Name], we hold dates only with a signed agreement and deposit, so I
          can&apos;t reserve [date] without those. If that changes, reply here and
          I&apos;ll check whether the date is still open.
        </blockquote>
        <p><strong>Headcount too big</strong></p>
        <blockquote>
          Hi [Name], for a crowd that size our animals wouldn&apos;t get enough
          rest, and guests would spend most of the time waiting. We&apos;re
          set up for smaller groups, so I&apos;ll pass on this one.
        </blockquote>
        <h2>Referring the event to another operator</h2>
        <p>
          If the problem is fit rather than safety, point the host somewhere
          useful. A pony ride operator who doesn&apos;t do fairs might know one who
          does. A reptile exhibitor who can&apos;t make a Saturday in Reno might
          know someone closer.
        </p>
        <ul>
          <li>Only refer to operators you&apos;ve talked to and who want that kind of event.</li>
          <li>Text the other operator first so they expect the call.</li>
          <li>Or send the host to the PAWS directory to search by business type and area.</li>
          <li>Don&apos;t refer an event you turned down for safety reasons. Tell the host what would need to change instead.</li>
        </ul>
        <h2>Keeping the door open</h2>
        <p>
          Keep the host&apos;s details in your booking tracker with a note on why
          you passed. The school that couldn&apos;t give you shade this June may
          book you for an indoor spring visit next year. Send them your seasonal
          offers like any other past contact, and when they come back with an event
          you can do safely, say yes fast.
        </p>
      </>
    ),
  },
];

// These playbooks apply to every business type.
export const TRAINING_TYPES: Record<string, CategorySlug[]> = {};
