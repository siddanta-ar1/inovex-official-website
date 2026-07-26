import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn } from "../../../components/fade-in";
import { HubIcon } from "../../../components/icons";
import { CHIP_DARK, CHIP_LIGHT, PARTNERS } from "../../../lib/site-data";
import {
  AdminAction,
  AdminIconAction,
  Badge,
  ButtonLink,
  PageHeader,
  Panel,
  PanelMain,
  RowActions,
  StatCard,
  StatGrid,
} from "../ui";
import { EditIcon, TrashIcon } from "../../../components/icons";

export const metadata: Metadata = {
  title: "Partners — Inovex Admin",
  description: "Partner organisations and their logo artwork.",
};

/*
 * No search or filters here, unlike the other content panels: there are eight
 * records and they all fit on one screen. A toolbar that filters eight items
 * into six is furniture, not a feature.
 *
 * Each logo is previewed on the chip it actually renders inside on the public
 * site. Most of this artwork has an opaque background baked in at five
 * different values, which is why the chip exists — previewing the file on a
 * plain white card would hide exactly the problem the chip is there to solve.
 */

const withArtwork = PARTNERS.filter((partner) => partner.logo);
const onDarkChip = PARTNERS.filter((partner) => partner.chipClass === CHIP_DARK);

export default function AdminPartnersPage() {
  return (
    <FadeIn className="flex w-full grow flex-col" delay={0.1}>
      <PanelMain>
        <PageHeader
          actions={
            <>
              <ButtonLink href="/">View public page</ButtonLink>
              <AdminAction
                actionText="Add a partner organisation to the public partner row?"
                title="Add partner"
                variant="primary"
              >
                Add partner
              </AdminAction>
            </>
          }
          eyebrow="Content"
          icon={HubIcon}
          lead="Organisations shown in the partner row on the home page. Each logo is previewed below on the chip it renders inside."
          title="Partners"
        />

        <StatGrid columns={3}>
          <StatCard label="Partners" value={PARTNERS.length} />
          <StatCard
            hint="The rest would render as a wordmark"
            label="With artwork"
            value={withArtwork.length}
          />
          <StatCard
            hint="Light mark on a dark tile"
            label="Need a dark chip"
            value={onDarkChip.length}
          />
        </StatGrid>

        <Panel
          description="Previewed exactly as the home page renders them."
          flush
          title="Partner organisations"
        >
          <ul className="grid grid-cols-1 gap-gutter p-6 sm:grid-cols-2 xl:grid-cols-3 md:px-8">
            {PARTNERS.map((partner) => {
              const isDarkChip = partner.chipClass === CHIP_DARK;

              return (
                <li
                  key={partner.name}
                  className="flex flex-col gap-4 rounded-lg border border-card-border bg-surface-container-lowest p-5 transition-colors hover:border-card-border-strong"
                >
                  <div
                    className={`flex h-24 items-center justify-center rounded-md border p-4 ${
                      partner.chipClass ?? CHIP_LIGHT
                    }`}
                  >
                    {partner.logo ? (
                      <Image
                        alt={`${partner.name} logo`}
                        className="max-h-full w-auto object-contain"
                        height={partner.height ?? 200}
                        src={partner.logo}
                        width={partner.width ?? 200}
                      />
                    ) : (
                      <span className="font-display text-headline-sm text-ink-black">
                        {partner.name}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0 grow">
                    <h3 className="font-display text-headline-sm text-ink-black">
                      {partner.name}
                    </h3>
                    <p className="mt-1 font-code text-xs text-outline">
                      {partner.logo ?? "No artwork supplied"}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Badge tone={partner.logo ? "primary" : "warm"} dot>
                      {partner.logo ? "Artwork on file" : "Wordmark fallback"}
                    </Badge>
                    {isDarkChip ? <Badge tone="ink">Dark chip</Badge> : null}
                    {partner.width && partner.height ? (
                      <Badge>
                        {partner.width}&times;{partner.height}
                      </Badge>
                    ) : null}
                  </div>

                  <div className="border-t border-card-border pt-3">
                    <RowActions>
                      <AdminIconAction
                        actionText={`Replace the artwork or details for ${partner.name}?`}
                        label={`Edit ${partner.name}`}
                        title="Edit partner"
                      >
                        <EditIcon className="size-5" />
                      </AdminIconAction>
                      <AdminIconAction
                        actionText={`Remove ${partner.name} from the public partner row?`}
                        label={`Remove ${partner.name}`}
                        title="Remove partner"
                        variant="danger"
                      >
                        <TrashIcon className="size-5" />
                      </AdminIconAction>
                    </RowActions>
                  </div>
                </li>
              );
            })}
          </ul>
        </Panel>

        {/* The one thing that reliably goes wrong when a partner is added. */}
        <Panel title="Before you upload artwork">
          <ul className="flex list-disc flex-col gap-2 pl-5 text-body-md text-on-surface-variant">
            <li>
              Transparent PNG is preferred. Only two of the current files have
              transparency; the rest carry an opaque background at five
              different values, which is why the chip exists at all.
            </li>
            <li>
              A light mark on a dark tile needs the dark chip, or it will be
              framed in a white ring on the public page.
            </li>
            <li>
              Replacing a file under the same name in <code>/public</code> will
              keep serving the old bytes until the build cache is cleared.
            </li>
          </ul>
        </Panel>
      </PanelMain>
    </FadeIn>
  );
}
