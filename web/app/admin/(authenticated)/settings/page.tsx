import type { Metadata } from "next";
import { FadeIn } from "../../../components/fade-in";
import { ShieldIcon, TerminalIcon } from "../../../components/icons";
import { CONTACT_EMAIL } from "../../../lib/site-data";
import { isDemoEnabled } from "../../../lib/demo-access";
import {
  AdminAction,
  Badge,
  Field,
  FieldSet,
  FormActions,
  PageHeader,
  Panel,
  PanelMain,
  Select,
  SettingRow,
  Textarea,
  TextInput,
  Toggle,
} from "../ui";

export const metadata: Metadata = {
  title: "Settings — Inovex Admin",
  description: "Site configuration and maintenance.",
};

/*
 * Configuration, grouped by what it affects rather than by control type.
 *
 * The demo-session panel at the bottom is the one genuinely live reading on
 * this page: isDemoEnabled() is a server-side check of whether DEMO_PASSWORD is
 * set, which decides whether the login page prefills a public walkthrough
 * credential. Whether /admin is currently open to anyone who visits it is worth
 * stating plainly in the panel rather than leaving in an environment variable.
 */

export default function AdminSettingsPage() {
  const demoOpen = isDemoEnabled();

  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          eyebrow="System"
          icon={TerminalIcon}
          lead="Global configuration for the public site and this admin panel."
          title="Settings"
        />

        <div className="grid grid-cols-1 gap-gutter xl:grid-cols-2">
          {/* -------------------------------------------------------------- */}
          {/* Site identity                                                   */}
          {/* -------------------------------------------------------------- */}
          <Panel title="Site identity">
            <form className="flex flex-col gap-6">
              <FieldSet
                description="Used in page titles, the sitemap and social preview cards."
                legend="Public details"
              >
                <Field htmlFor="site-name" label="Site name">
                  <TextInput
                    defaultValue="Inovex Innovation Hub"
                    id="site-name"
                    name="site-name"
                    type="text"
                  />
                </Field>

                <Field
                  hint="Every contact form and enquiry link on the public site delivers here."
                  htmlFor="contact-email"
                  label="Contact email"
                >
                  <TextInput
                    defaultValue={CONTACT_EMAIL}
                    hint="Every contact form and enquiry link on the public site delivers here."
                    id="contact-email"
                    name="contact-email"
                    type="email"
                  />
                </Field>

                <Field
                  hint="Shown in search results and link previews. Around 155 characters."
                  htmlFor="site-description"
                  label="Meta description"
                >
                  <Textarea
                    defaultValue="A grassroots innovation hub training builders, incubating ventures and shipping client work."
                    hint="Shown in search results and link previews. Around 155 characters."
                    id="site-description"
                    name="site-description"
                  />
                </Field>
              </FieldSet>

              <FormActions>
                <AdminAction
                  actionText="Save these changes? They take effect on the public site immediately."
                  title="Save site identity"
                  variant="primary"
                >
                  Save changes
                </AdminAction>
                <AdminAction
                  actionText="Discard your unsaved edits to this form?"
                  title="Discard changes"
                >
                  Discard
                </AdminAction>
              </FormActions>
            </form>
          </Panel>

          {/* -------------------------------------------------------------- */}
          {/* Public site behaviour                                           */}
          {/* -------------------------------------------------------------- */}
          <Panel title="Public site">
            <div className="divide-y divide-card-border">
              <SettingRow
                control={<Toggle label="Maintenance mode" />}
                description="Serve a holding page to visitors. Signed-in administrators keep full access."
                title="Maintenance mode"
              />
              <SettingRow
                control={<Toggle defaultOn label="Search engine indexing" />}
                description="Allow crawlers to index the public pages. The admin area is noindex either way."
                title="Search indexing"
              />
              <SettingRow
                control={<Toggle defaultOn label="Show the events section" />}
                description="Hide the events listing on the home page when nothing is scheduled."
                title="Events on the home page"
              />
              <SettingRow
                control={
                  <Select
                    defaultValue="system"
                    id="default-theme"
                    options={[
                      { value: "system", label: "Follow the visitor's OS" },
                      { value: "light", label: "Light" },
                      { value: "dark", label: "Dark" },
                    ]}
                  />
                }
                description="What a first-time visitor sees before they choose for themselves."
                title="Default theme"
              />
            </div>

            <FormActions>
              <AdminAction
                actionText="Apply these public site settings?"
                title="Save public site settings"
                variant="primary"
              >
                Save changes
              </AdminAction>
            </FormActions>
          </Panel>

          {/* -------------------------------------------------------------- */}
          {/* Access                                                          */}
          {/* -------------------------------------------------------------- */}
          <Panel icon={ShieldIcon} title="Access">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge dot tone={demoOpen ? "warm" : "primary"}>
                {demoOpen ? "Demo access is on" : "Demo access is off"}
              </Badge>
              <span className="font-code text-xs text-outline">
                Read live from the server on each request
              </span>
            </div>

            <p className="text-body-md text-on-surface-variant">
              {demoOpen ? (
                <>
                  The login page is prefilling a public walkthrough credential,
                  so anyone who reaches <code>/admin</code> can sign in and look
                  around. Sessions created that way carry the{" "}
                  <code>demo</code> role and are never the real administrator
                  password, which is not readable from the login page. Clear{" "}
                  <code>DEMO_PASSWORD</code> in the deployment environment to
                  close it — no code change required.
                </>
              ) : (
                <>
                  No walkthrough credential is configured, so the login page
                  prefills nothing and only the administrator password opens the
                  panel. Set <code>DEMO_PASSWORD</code> in the deployment
                  environment to reopen a public demo.
                </>
              )}
            </p>

            <div className="mt-6 divide-y divide-card-border">
              <SettingRow
                control={<Toggle defaultOn label="Require confirmation" />}
                description="Ask before any action that changes or removes a record."
                title="Confirm destructive actions"
              />
              <SettingRow
                control={
                  <Select
                    defaultValue="8"
                    id="session-length"
                    options={[
                      { value: "1", label: "1 hour" },
                      { value: "8", label: "8 hours" },
                      { value: "24", label: "24 hours" },
                    ]}
                  />
                }
                description="How long a signed-in session lasts before it has to be renewed."
                title="Session length"
              />
            </div>
          </Panel>

          {/* -------------------------------------------------------------- */}
          {/* Danger zone                                                     */}
          {/* -------------------------------------------------------------- */}
          {/*
            * Separated and last, so a destructive control is never adjacent to
            * a routine one. Everything here is irreversible by design.
            */}
          <Panel className="border-error" title="Danger zone">
            <div className="divide-y divide-card-border">
              <SettingRow
                control={
                  <AdminAction
                    actionText="Purge the cached build output and rebuild the public site? It will serve stale content for a minute or two while it rebuilds."
                    title="Rebuild the site"
                    variant="danger"
                  >
                    Rebuild
                  </AdminAction>
                }
                description="Clears the build cache. Needed after replacing a file in /public under a name that already existed, which otherwise keeps serving the old bytes."
                title="Rebuild and clear cache"
              />
              <SettingRow
                control={
                  <AdminAction
                    actionText="Sign out every administrator on every device? Everyone will have to log in again, including you."
                    title="Revoke all sessions"
                    variant="danger"
                  >
                    Revoke all
                  </AdminAction>
                }
                description="Invalidates every signed session immediately, including your own."
                title="Revoke all sessions"
              />
            </div>
          </Panel>
        </div>
      </PanelMain>
    </FadeIn>
  );
}
