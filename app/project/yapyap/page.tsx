import { Section } from '@/components/custom/section';
import { Text } from '@/components/custom/text';
import Link from 'next/link';
import { CodeBlock } from '@/components/custom/code-block';
import { CallToAction } from '@/components/custom/call-to-action';
import { Technologies } from '@/components/custom/technologies';
import { Hero } from '@/components/custom/hero';
import { Links } from '@/components/custom/links';
import { Mermaid } from '@/components/custom/mermaid';
import { TLDR } from '@/components/custom/tldr';
import { JsonLd } from '@/components/seo/json-ld';
import {
  type PortfolioProjectSeo,
  portfolioProjectJsonLdFromSeo,
  portfolioProjectMetadata,
} from '@/lib/schema';

const SEO: PortfolioProjectSeo = {
  title: 'yapyap — designing the environment an agent works in',
  description:
    'A local-first recorder built and sold as a commercial product, where the authored artifact is not the code but the environment: 25 architecture decisions, a glossary that bans synonyms, and gates strict enough that wrong work cannot merge.',
  path: '/project/yapyap',
  openGraphTitle: 'yapyap — bought, not rented. A recorder that transcribes on your machine',
  openGraphDescription:
    'Case study: shipping a commercial product by designing the harness and the environment instead of the prompts.',
  demoUrl: 'https://yap-yap.app/',
};

export const metadata = portfolioProjectMetadata(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={portfolioProjectJsonLdFromSeo(SEO)} />
      <Hero
        title='yapyap'
        subtitle='Bought, not rented. A recorder that transcribes on your machine'
        readTime={8}
        publishDate='Aug 30 2026'
        emoji='1F5E3'
        className='bg-red-300 dark:bg-red-900'
        link='https://yap-yap.app/'
      />
      <Technologies
        technologies={[
          'Rust',
          'Tauri',
          'React',
          'TanStack',
          'Bun',
          'p2panda',
          'whisper.cpp',
          'Expo',
          'Claude Code',
          'Agent skills',
        ]}
      />
      <TLDR
        lines={[
          'yapyap is a local-first recorder that transcribes on your own machine. Solo project, shipped, sold — and I wrote very little of it by hand.',
          'The thing I actually authored is the environment the agents work in: 25 architecture decisions, one glossary that bans synonyms, and gates strict enough that wrong work cannot merge.',
          'The failure worth reading: I wrote 84 decision records when I had made about 24 decisions. Undoing that cost 577 files.',
        ]}
      />
      <Section>
        <Text size='sm' variant='note'>
          Solo, 2026. Product, design, the Rust core, the web app, the phone
          app, the landing site, the docs — all mine. So is the skill pack the
          agents run on. The models are the one part I did not make, and the
          one part I can replace tomorrow. yapyap is closed source and sold,
          so the code on this page is illustrative — the documents and the
          diagrams are real.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          The product, briefly
        </Text>
        <Text>
          <Link href='https://yap-yap.app/' target='_blank'>
            yapyap
          </Link>{' '}
          records conversations on your own device and transcribes them there —
          speakers separated and named, nothing uploaded. From one recording
          you can run many saved, re-runnable views, called{' '}
          <Link href='https://yap-yap.app/lenses' target='_blank'>
            <em>lenses</em>
          </Link>
          : a summary, the action items, whatever you write yourself. It is a
          Tauri desktop app with a Rust core, a phone app that captures when
          the laptop is not there, and{' '}
          <Link href='https://yap-yap.app/pricing' target='_blank'>
            a one-time purchase rather than a subscription
          </Link>
          .
        </Text>
        <Text>
          That is the whole product section, because the product is not what
          this page is about. It is here for one reason: it sets the hardest
          constraint I have ever handed to an agent.
        </Text>
        <Text>
          The promise yapyap sells is{' '}
          <Link href='https://yap-yap.app/local' target='_blank'>
            <strong>provable non-upload</strong>
          </Link>
          . Every network call the app makes is enumerated, and none of them may
          carry recording content. A single well-meaning{' '}
          <code>fetch</code> added to the wrong module does not cause a bug. It
          makes the marketing copy a lie.
        </Text>
        <Text>
          You cannot supervise that by reading diffs. If a rule matters that
          much, it has to be enforced by something that never gets tired.
        </Text>
      </Section>
      <Section className='flex justify-center'>
        <Link href='https://yap-yap.app/' target='_blank'>
          <CallToAction>See what yapyap does</CallToAction>
        </Link>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          What I own, and what I don&apos;t
        </Text>
        <Text>
          The most useful definition I have found is Matt Pocock&apos;s. A{' '}
          <strong>model</strong> is a blob of parameters that does next-token
          prediction and nothing else — stateless. A{' '}
          <strong>harness</strong> is everything around it that turns it into
          an agent: tools, system prompt, context management. An{' '}
          <strong>environment</strong> is the world it acts on. An{' '}
          <strong>agent</strong> is a model, harnessed, in an environment.
        </Text>
        <Text>
          Three parts. I made two of them.
        </Text>
        <Mermaid
          caption='The model is the only part I did not build, and the only part I would swap without touching the product.'
          description='Three stacked layers. Top: the model — a blob of parameters, stateless, not mine. An arrow labelled harnessed into runs down to the middle layer: the harness, which is wtf, a pack of 25 skills I wrote, pinned in a lockfile by hash. From there arrows labelled reads, every session fan out to the bottom layer, the environment, which is the repository itself: AGENTS.md as the map, CONTEXT.md as the glossary that gives one name per thing, 25 architecture decision records holding decisions rather than plans, and the gates — types, lint, tests and clippy.'
          chart={`
flowchart TB
  M["model<br/><small>parameters · stateless · not mine</small>"]
  H["harness — mine<br/><small>wtf · 25 skills · pinned by hash</small>"]
  M -- "harnessed into" --> H
  H -- "reads, every session" --> A
  H --> C
  H --> D
  H --> G
  subgraph E["environment — mine"]
    A["AGENTS.md<br/><small>the map</small>"]
    C["CONTEXT.md<br/><small>one name per thing</small>"]
    D["25 ADRs<br/><small>decisions, not plans</small>"]
    G["the gates<br/><small>types · lint · tests · clippy</small>"]
  end
`}
        />
        <Text>
          Everything below is about those two layers. If you want the theory
          behind them, it is in{' '}
          <Link href='/post/2026/designing-intent'>Designing intent</Link>.
          This page is the field report: one product, one repository, one
          person, and what the theory looked like when it had to survive
          shipping.
        </Text>
      </Section>
      <Section>
        <Text as='h3' variant='subheading' size='sm'>
          The harness
        </Text>
        <Text size='sm'>
          The harness is a pack of 25 skills I wrote, installed into the repo
          and pinned in a lockfile by SHA-256 hash. Not prompts I retype — a
          dependency, versioned like any other.
        </Text>
        <Text size='sm'>
          They chain. An epic decomposes into features, a feature into tasks, a
          task into a design, an implementation, and a verification. What makes
          it a loop rather than a pipeline is the last leg: the{' '}
          <code>steer-*</code> skills write back into the steering documents,
          so what the system learns in a retro is what the next epic reads as
          context.
        </Text>
        <Mermaid
          caption='The loop that matters is the one at the bottom: work updates the documents that shape the next work.'
          description='Three groups of three run downward. Specify: write-epic, then epic-to-features, then feature-to-tasks. Build: design-task, then implement-task, then verify-task. Ship: create-pr, then pr-review, then retro. From there an arrow runs to the steer skills — steer-vision, steer-tech, steer-design and steer-qa — which write into the steering documents. The last node reads: the next epic starts here, with what this one learned.'
          chart={`
flowchart TB
  subgraph SPEC["specify"]
    direction LR
    E["write-epic"] --> F["epic-to-features"] --> T["feature-to-tasks"]
  end
  subgraph BUILD["build"]
    direction LR
    DT["design-task"] --> I["implement-task"] --> V["verify-task"]
  end
  subgraph SHIP["ship"]
    direction LR
    P["create-pr"] --> R["pr-review"] --> RE["retro"]
  end
  SPEC --> BUILD --> SHIP
  SHIP --> S["steer-vision · steer-tech<br/>steer-design · steer-qa"]
  S --> DOC[("steering docs")]
  DOC --> N(["the next epic starts here<br/><small>with what this one learned</small>"])
`}
        />
        <Text size='sm'>
          I picked a hash-pinned skill pack over a folder of prompt files
          because a prompt file has no version. When behaviour changed I could
          never tell whether the model had moved or my instructions had. A
          lockfile makes one of those two variables hold still.
        </Text>
      </Section>
      <Section>
        <Text as='h3' variant='subheading' size='sm'>
          One name per thing
        </Text>
        <Text size='sm'>
          The cheapest document in the repository is the glossary. Every
          concept gets one name, one definition, and — the part that does the
          work — a list of the names that mean something else here, or nothing.
        </Text>
        <CodeBlock
          code={`
\`\`\`markdown
**Gap-fill**:
A stage's resume contract: process only the rows whose artifact is still
missing. It makes every stage idempotent and cheap to resume.
_Avoid_: backfill, reconcile, sync.

**Probe**:
"Is my artifact already complete for this session?" \`true\` skips \`run\`.
Vacuously \`true\` on a session with no turns.
_Avoid_: check, exists, has-run.
\`\`\`
`}
        />
        <Text size='sm'>
          Without that <code>_Avoid_</code> line, an agent that has read the
          word <em>probe</em> nowhere writes <code>hasRun()</code> instead, and
          it is a perfectly good function. Now there are two names for one
          idea, and shortly afterwards there are two implementations of it.
        </Text>
        <Text size='sm'>
          Naming is the cheapest enforcement I have. A glossary entry costs
          four lines and prevents a class of duplicate work that no amount of
          code review reliably catches, because each individual instance looks
          correct.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          An ADR is the unit of delegation
        </Text>
        <Text>
          An agent has no memory of yesterday. Every session begins from
          nothing and re-derives the architecture from whatever it can read. If
          the reasoning behind a decision is not written down, it does not
          survive the session — and a fresh agent will happily re-open a
          question I closed three months ago, argue the losing side well, and
          leave me reviewing an architecture I already rejected.
        </Text>
        <Text>
          So the record carries the rejections, not just the choices. Most ADRs
          in yapyap share one shape, and the line that does the most work is
          usually not the decision — it is <code>Reject:</code>.
        </Text>
        <CodeBlock
          code={`
\`\`\`markdown
# rust owns the logic, the web renders

Status: accepted (2026-08-22, clean-slate consolidation)

Why: the webview once owned capture, the store, the pipeline and licensing
pre-flight. Two runtimes raced over one database and every hand-written
contract drifted.

Decision:
1. Rust owns capture, the single-writer store, the pipeline, lens dispatch.
2. The webview keeps rendering and display state. Name the non-UI consumer
   or it is display state.

Reject: manual post-commit change emits (76 call sites, deleted once, never
again). A web pre-flight for anything Rust decides.

Was: we kept the SQL plugin in the webview and rejected a single-writer
store. Its premise dissolved when the stages moved to Rust.
\`\`\`
`}
        />
        <Text size='sm'>
          Numbered records over a wiki page, because a number is citable. Code
          comments say <code>{'// ADR-0001'}</code>, so the decision and the line
          that obeys it can be found from each other. A wiki has no identity to
          cite, and a decision nobody can point at is a decision that gets
          re-litigated.
        </Text>
      </Section>
      <Section>
        <Text as='h3' variant='subheading' size='sm'>
          Writing it down is not enough
        </Text>
        <Text size='sm'>
          ADR-0001 says the web layer may not reach past the seam into Rust.
          For months that was true in about half the codebase and aspirational
          in the rest, which is the normal fate of an architectural rule. An
          agent reading a rule that is broken in forty files learns that the
          rule is optional.
        </Text>
        <Text size='sm'>
          What fixed it was making the rule a ratchet: a lint rule that only
          ever went where it was <em>already true</em>. A vertical joined the
          list the moment its own cleanup landed, and could never leave. When
          all 27 verticals had joined, the list itself was deleted and the ban
          became unconditional.
        </Text>
        <Mermaid
          caption='A rule that lands everywhere at once gets suppressed everywhere at once. This one could only ever tighten.'
          description='A cycle. A vertical is refactored to the target shape. It then joins an opt-in allowlist in the lint config, and can never leave it. The cycle repeats until all 27 verticals qualify. At that point the allowlist is deleted and the rule flips to default-deny for the whole codebase. Hanging off the default-deny state is a single escape hatch: an exemptions list of five files, each carrying a written reason. A note reads: inconvenience is not a reason.'
          chart={`
flowchart TB
  A["a vertical is collapsed<br/><small>to the target shape</small>"]
  B["it joins the opt-in list<br/><small>and can never leave</small>"]
  C{"all 27 verticals<br/>qualify?"}
  D["delete the list<br/><small>the ban is now unconditional</small>"]
  X["escape hatch: 5 exempt files<br/><small>each names a written reason</small>"]
  A --> B --> C
  C -- "no" --> A
  C -- "yes" --> D
  D --> X
`}
        />
        <Text size='sm'>
          The escape hatch is the part I would defend hardest. Five files are
          exempt, and each one has to name which of three kinds of exemption it
          is. The question stopped being <em>has this been done yet?</em> and
          became <em>why is this file still exempt?</em> — a question with an
          answer, which an agent can read.
        </Text>
        <CodeBlock
          code={`
\`\`\`typescript
// Illustrative — the shape of the rule, not the shipped config.
export const ipcSeamRule = {
  // No allowlist. Every vertical is banned from reaching the seam
  // outside its own queries/ and mutations/ folders.
  deny: 'features/*/**',
  allow: ['features/*/queries/**', 'features/*/mutations/**'],

  // The only way out. A reason is mandatory and must match a kind.
  exemptions: [
    {
      file: 'features/compute/lib/writeComputeConfig.ts',
      kind: 'no-react-tree',
      reason: 'Boot wiring runs before any React tree exists.',
    },
  ],
};

// "It is inconvenient to move" is not a kind.
\`\`\`
`}
        />
      </Section>
      <Section>
        <Text as='h3' variant='subheading' size='sm'>
          The one file that can leak
        </Text>
        <Text size='sm'>
          The seam ratchet is a rule an agent has to obey. The non-upload
          promise needed something stronger than obedience, so it is not a rule
          at all — it is a single file that everything leaving the device has
          to pass through, and a type that will not compile until someone has
          decided.
        </Text>
        <Text size='sm'>
          It denies by default at three levels. An event that is not in the
          typed catalog cannot be exported, because it cannot be named. A name
          missing from the allow arms is never exported. A field not listed for
          its event is dropped. And the match is exhaustive on purpose:{' '}
          <strong>
            a new event does not compile until someone has decided which side
            of the line it sits on
          </strong>
          .
        </Text>
        <CodeBlock
          code={`
\`\`\`rust
// Illustrative — the shape of the seam, not the shipped file.

/// Exportable events -> the fields of each that may leave. \`None\` is the
/// deny verdict; everything in the deny arm stays on the device.
fn per_event(name: Name) -> Option<&'static [&'static str]> {
    let allowed: &'static [&'static str] = match name {
        Name::AppLaunch => &[],
        Name::RecordingSession => &["source", "liveTranscription", "markerCount"],
        Name::InquireSearch => &["queryChars", "hasSigils", "matchCount"],

        // Deny. Every chat event is about conversation content.
        Name::ChatTurnCompleted
        | Name::ChatConversationPersisted
        | Name::ChatCloudConsentGranted => return None,
        // No catch-all arm. A new variant is a compile error until
        // someone puts it on one side or the other.
    };
    Some(allowed)
}
\`\`\`
`}
        />
        <Text size='sm'>
          Note what the allowed fields are:{' '}
          <code>queryChars</code>, <code>matchCount</code>,{' '}
          <code>markerCount</code>. Lengths and counts, never the thing itself.
          No transcript text, no query text, no speaker names, no file paths.
          Content never qualifies, and it never qualifies in one place rather
          than in three hundred call sites.
        </Text>
        <Text size='sm'>
          That is the property I was actually buying. Reviewing a telemetry
          change is reviewing a diff of one file — which is a review I can
          still do myself, on a codebase I no longer read line by line. The
          thing that never gets tired turned out to be the compiler.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          Handoff documents, or: the context window is the real constraint
        </Text>
        <Text>
          The limit that shapes this way of working is not model quality. It is
          that a session ends. Thirty commits into a refactor the window fills,
          the session closes, and the next one opens with an agent that has
          never seen any of it.
        </Text>
        <Text>
          A handoff document is what crosses that gap. It is not a summary of
          the work — it is the smallest set of facts needed to resume it, and
          it is written to be read cold.
        </Text>
        <Mermaid
          caption='The handoff points at commit messages rather than restating them, because a commit message cannot drift from the code it describes.'
          description='A downward flow. Session one ends when its context window fills. Before it does, it writes a handoff document, which carries four things side by side: the base commit SHA and diff statistics; the state of the gates, meaning types, lint, tests and clippy; a table of commits grouped by round; and the one architectural decision that shaped the work. Session two, which has zero memory of any of it, reads that document, then reads the commit messages the document points at, and continues the work.'
          chart={`
flowchart TB
  S1["session 1<br/><small>context window fills</small>"] --> H["handoff doc"]
  H --> A
  H --> B
  H --> C
  H --> D
  subgraph HD["what the handoff carries"]
    A["base SHA<br/>+ diff stats"]
    B["gate status<br/><small>types · lint · tests · clippy</small>"]
    C["commit table,<br/>by round"]
    D["the one decision<br/>that shaped everything"]
  end
  HD --> S2["session 2<br/><small>zero memory</small>"]
  S2 --> R["read the commits it points at"] --> W["continue the work"]
`}
        />
        <Text size='sm'>
          The first line of a real one reads:{' '}
          <em>
            &ldquo;Read these commit messages before this document; they carry
            the reasoning and the sections below only summarise them.&rdquo;
          </em>{' '}
          That ordering is deliberate. Prose I write today is stale next week.
          A commit message is welded to a diff.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          The other half: reviewing what you cannot read
        </Text>
        <Text>
          Designing the environment gets you code that is probably right.
          Nothing about it tells you whether the architecture is still any
          good — and I am no longer reading every line, so I cannot tell by
          looking.
        </Text>
        <Text>
          So I run blind architecture reviews: an agent examines the tree with
          no access to the history, no ADRs, no explanation, and reports what
          the structure appears to say about itself. It is the closest thing I
          have to a new pair of eyes.
        </Text>
        <Text>
          It also produces confident nonsense, so there is a rule for it —
          ADR-0024, the only ADR that governs how decisions get made rather
          than what the code does:
        </Text>
        <CodeBlock
          code={`
\`\`\`markdown
# a blind review is a hypothesis generator

Why: a review made without running the code produces plausible cards,
and plausible is not true.

Decision:
1. A blind review's cards are hypotheses. Verify each against the tree
   before any refactor. A refuted premise is a successful outcome.
2. Do not re-propose blind: a shared fetch-policy module, an ops-to-
   artifacts fold in Rust, a macro_rules C-ABI roster, retyping
   Ack.reason, or generating the refusal-kind vocabulary.
\`\`\`
`}
        />
        <Text size='sm'>
          Point two is the one that earns its keep. Those five ideas are good
          ideas that are wrong here for reasons that take a paragraph to
          explain — so a fresh agent proposes them every single time. Writing
          them into the record as permanently rejected is the only thing that
          stopped the loop. The rejections are as load-bearing as the
          decisions.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          What it cost
        </Text>
        <Text>
          On 22 August I deleted sixty architecture decision records.
        </Text>
        <Text>
          There were 84. About sixty of them described steps on a road rather
          than where the road had arrived: decisions superseded by later
          decisions, records marked <em>proposed</em> months after the work
          shipped, three documents describing three stages of one migration as
          if all three were current. An agent reading that set does not get
          context. It gets contradictions, and picks one.
        </Text>
        <Text>
          Consolidating them to 24 meant remapping every citation in code and
          docs — 577 files. There are 25 now: exactly one decision has been
          added since. That is the bill for a habit, and the habit is worth
          naming plainly.
        </Text>
        <Text>
          <strong>
            Writing the specification had become a way of not building the
            thing.
          </strong>{' '}
          Spec-writing is the most convincing procrastination I have found,
          because it produces an artifact. At the end of a day of it you have
          pages, and pages feel like progress. But a lot of what I wrote was
          not a decision — it was me reasoning out loud in a format that looked
          authoritative, and the format is what did the damage. An agent cannot
          tell the difference between a decision and a thought that is wearing
          a decision&apos;s clothes.
        </Text>
        <Text>
          What changed is where things are allowed to live. Plans go in{' '}
          <code>docs/plans</code> and are permitted to rot; they are dated,
          disposable, and nothing cites them. An ADR is now a receipt rather
          than a proposal — it gets written after a decision has been made and
          has survived contact with the code. If I cannot point at the commit
          that proves it, it is not an ADR yet.
        </Text>
        <Text size='sm'>
          The honest version of the lesson: the constraint I was worst at was
          not the model&apos;s, it was mine. Given a tool that makes producing
          documents nearly free, I produced too many documents.
        </Text>
      </Section>
      <Section>
        <Text as='h2' variant='subheading'>
          What this doesn&apos;t prove
        </Text>
        <Text>
          The repository has a strict pipeline — typecheck, lint at zero
          warnings, unit tests on both sides of the language boundary, and
          Clippy at pedantic with warnings denied. That is worth stating
          because it is the reason delegation is survivable at all: the gates
          are what make wrong work fail before I ever see it.
        </Text>
        <Text>
          It is not, however, an outcome. Neither is a test count, a file
          count, or a diff size. Software is judged by releases, usage, and
          incidents, and the only one of those I will claim here is the first:
          yapyap is at v1.3.0, sold as a one-time purchase, with desktop and
          phone working end to end. I am not publishing user numbers, and I
          have no benchmark to wave at you.
        </Text>
        <Text>
          Two more things this page cannot support.{' '}
          <Link href='https://yap-yap.app/speakers' target='_blank'>
            Speaker identification
          </Link>{' '}
          — the feature the whole product leans on — is not yet good enough, and
          no amount of architectural discipline was going to fix a diarisation
          quality problem. And this is one person, one codebase, half a year.
          It is a field report, not a study.
        </Text>
        <Text>
          What I will defend: none of this worked because of prompting. It
          worked because the repository could answer an agent&apos;s questions
          without me in the room, and because the answers it gave were enforced
          by something other than my attention.
        </Text>
      </Section>
      <Section className='flex justify-center'>
        <Link href='https://yap-yap.app/' target='_blank'>
          <CallToAction>Try yapyap</CallToAction>
        </Link>
      </Section>
      <aside>
        <Links
          title='Read next'
          links={[
            [
              '/post/2026/designing-intent',
              'Designing intent (the theory)',
            ],
            ['https://yap-yap.app/manifest', 'The yapyap manifesto'],
            ['https://github.com/xiduzo/wtf', 'wtf — the skill pack'],
          ]}
        />
        <Links
          title='Other reads'
          links={[
            ['https://yap-yap.app/', 'yapyap'],
            ['https://docs.yap-yap.app/docs', 'yapyap documentation'],
            [
              'https://adr.github.io/',
              'ADRs, the original idea',
            ],
          ]}
        />
      </aside>
    </>
  );
}
