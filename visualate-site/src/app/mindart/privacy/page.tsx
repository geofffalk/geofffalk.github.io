import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mind Art – Privacy Policy",
  description: "Privacy policy for the Mind Art meditation app by Visualate.",
};

const CONTACT = "info@visualate.co.uk";
const UPDATED = "1 December 2026";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <div className="mt-2 space-y-3 text-gray-700 leading-relaxed">{children}</div>
    </section>
  );
}

export default function MindArtPrivacy() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-gray-100 text-gray-900 px-6 py-16">
      <article className="mx-auto max-w-2xl">
        <p className="text-sm uppercase tracking-wide text-gray-500">Visualate</p>
        <h1 className="mt-1 text-3xl font-bold">Mind Art – Privacy Policy</h1>
        <p className="mt-2 text-sm text-gray-500">Last updated {UPDATED}</p>

        <p className="mt-6 text-gray-700 leading-relaxed">
          Mind Art is a guided meditation app in which you draw and, if you wish, record short
          spoken notes. This policy explains what the app does with your information. In short:
          everything stays on your device, and we do not collect, see or share any of it.
        </p>

        <Section title="Information we collect">
          <p>
            None. Mind Art has no accounts, no sign-in, no analytics, no advertising and no
            tracking. The app does not send your drawings, recordings, settings or any other data
            to us or to anyone else. (The one exception to the app being fully offline is the
            optional video described below.)
          </p>
        </Section>

        <Section title="What is stored on your device">
          <p>
            Your drawings, any voice notes you record, your saved sessions and your app settings
            are stored only on your device, inside the app&apos;s private storage. They are not
            uploaded anywhere.
          </p>
        </Section>

        <Section title="Microphone">
          <p>
            Mind Art asks for microphone access only so you can record an optional spoken note
            alongside a drawing. Recording happens only when you choose to record. Recordings are
            kept on your device and are never transmitted. You can refuse or withdraw microphone
            permission at any time in your device settings; the rest of the app works without it.
          </p>
        </Section>

        <Section title="Sharing">
          <p>
            If you choose to share a drawing or session, the app hands it to your device&apos;s
            standard share sheet, and you pick where it goes (for example email or a messaging app).
            Anything shared this way is then handled by the app or service you choose, under its
            own privacy policy. Mind Art never shares anything unless you ask it to.
          </p>
        </Section>

        <Section title="Video">
          <p>
            The About page includes an interview video hosted on YouTube. Nothing is loaded from
            YouTube unless you tap play. When you do, the video is streamed by YouTube (Google),
            which may collect information about that viewing under{" "}
            <a className="text-gray-900 underline" href="https://policies.google.com/privacy">
              Google&apos;s privacy policy
            </a>
            . Mind Art itself still collects nothing.
          </p>
        </Section>

        <Section title="Deleting your data">
          <p>
            You can delete individual saved sessions in the app. Uninstalling Mind Art removes all
            of its data from your device. Because we hold no copy of your data, there is nothing
            for us to delete on our side.
          </p>
        </Section>

        <Section title="Children">
          <p>
            Mind Art is not directed at children under 13 and collects no personal information
            from anyone, including children.
          </p>
        </Section>

        <Section title="Changes to this policy">
          <p>
            If the app ever changes how it handles information, we will update this page and the
            date above before the change takes effect.
          </p>
        </Section>

        <Section title="Contact">
          <p>
            Questions about this policy or the app:{" "}
            <a className="text-gray-900 underline" href={`mailto:${CONTACT}`}>
              {CONTACT}
            </a>
            .
          </p>
        </Section>

        <p className="mt-12 text-xs text-gray-500">
          Meditations © Dekyi-Lee Oldershaw. App © {new Date().getFullYear()} Visualate.
        </p>
      </article>
    </main>
  );
}
