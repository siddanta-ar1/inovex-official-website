"use client";

import { useMemo, useState } from "react";
import { CubeIcon, EditIcon, TrashIcon } from "../../../components/icons";
import {
  CASE_STUDIES,
  OPEN_SOURCE_REPOS,
  SHOWCASE_PROJECTS,
} from "../../../lib/site-data";
import {
  AdminIconAction,
  Badge,
  CellMeta,
  FilterChips,
  Panel,
  PanelEmpty,
  RowActions,
  SearchField,
  Table,
  TableFooter,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Toolbar,
  Tr,
} from "../ui";

/*
 * Three collections, one table.
 *
 * /projects and /research each render some mixture of SHOWCASE_PROJECTS,
 * OPEN_SOURCE_REPOS and CASE_STUDIES, so an operator asking "what work is on
 * the site?" would otherwise have to hold three panels in their head. They have
 * different shapes, so each is normalised into the row below rather than given
 * its own table with its own columns.
 *
 * The Published/Draft column is the point of the panel. Repos and case studies
 * carry a `verified` flag, and the public pages pass them through onlyVerified()
 * — so an unverified record is invisible to visitors with nothing anywhere
 * saying so. Here it is a column.
 */

type Kind = "Showcase" | "Repository" | "Case study";
type KindFilter = Kind | "all" | "draft";

type ProjectRow = {
  id: string;
  kind: Kind;
  title: string;
  meta: string;
  description: string;
  tag: string;
  /** Repos and case studies are hidden from the public site until verified. Showcase entries have no gate. */
  published: boolean;
};

const ROWS: ProjectRow[] = [
  ...SHOWCASE_PROJECTS.map((project) => ({
    id: `showcase-${project.title}`,
    kind: "Showcase" as const,
    title: project.title,
    meta: project.tags.join(" "),
    description: project.body,
    tag: project.tag,
    /* No `verified` gate on this collection — /projects renders every entry. */
    published: true,
  })),
  ...OPEN_SOURCE_REPOS.map((repo) => ({
    id: `repo-${repo.name}`,
    kind: "Repository" as const,
    title: repo.name,
    meta: repo.href,
    description: repo.description,
    tag: repo.language,
    published: repo.verified === true,
  })),
  ...CASE_STUDIES.map((study) => ({
    id: `case-${study.client}`,
    kind: "Case study" as const,
    title: study.client,
    meta: study.metric,
    description: study.outcome,
    tag: study.sector,
    published: study.verified === true,
  })),
];

const KINDS: Kind[] = ["Showcase", "Repository", "Case study"];

const KIND_TONE = {
  Showcase: "info",
  Repository: "neutral",
  "Case study": "warm",
} as const;

export function ProjectsTable() {
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<KindFilter>("all");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return ROWS.filter((row) => {
      if (kind === "draft" && row.published) return false;
      if (kind !== "all" && kind !== "draft" && row.kind !== kind) return false;
      if (!needle) return true;

      return [row.title, row.description, row.tag, row.meta].some((field) =>
        field.toLowerCase().includes(needle),
      );
    });
  }, [query, kind]);

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: ROWS.length },
      ...KINDS.map((value) => ({
        id: value,
        label: value,
        count: ROWS.filter((row) => row.kind === value).length,
      })),
      {
        id: "draft" as const,
        label: "Unpublished",
        count: ROWS.filter((row) => !row.published).length,
      },
    ],
    [],
  );

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search projects"
          onChange={setQuery}
          placeholder="Search title, sector or technology…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by type"
          onChange={setKind}
          options={chips}
          value={kind}
        />
      </Toolbar>

      <Panel flush>
        {filtered.length === 0 ? (
          <PanelEmpty
            body="No project matches that search. Clear the filters to see everything the site can publish."
            icon={CubeIcon}
            title="No matching projects"
          />
        ) : (
          <>
            <TableScroll>
              <Table
                caption="Showcase projects, repositories and case studies"
                minWidth="min-w-[880px]"
              >
                <Thead>
                  <Th>Title</Th>
                  <Th>Type</Th>
                  <Th>Tag</Th>
                  <Th>Visibility</Th>
                  <Th align="right">Actions</Th>
                </Thead>
                <Tbody>
                  {filtered.map((row) => (
                    <Tr key={row.id} muted={!row.published}>
                      <Td className="max-w-md" header>
                        {row.title}
                        <CellMeta>{row.description}</CellMeta>
                      </Td>
                      <Td>
                        <Badge tone={KIND_TONE[row.kind]}>{row.kind}</Badge>
                      </Td>
                      <Td>
                        <span className="font-code text-sm">{row.tag}</span>
                      </Td>
                      <Td>
                        <Badge dot tone={row.published ? "primary" : "ink"}>
                          {row.published ? "Published" : "Draft"}
                        </Badge>
                        {!row.published ? (
                          <CellMeta>Hidden until verified</CellMeta>
                        ) : null}
                      </Td>
                      <Td align="right">
                        <RowActions>
                          <AdminIconAction
                            actionText={`Edit “${row.title}”?`}
                            label={`Edit ${row.title}`}
                            title="Edit project"
                          >
                            <EditIcon className="size-5" />
                          </AdminIconAction>
                          <AdminIconAction
                            actionText={`Delete “${row.title}”? Any public page linking to it will 404.`}
                            label={`Delete ${row.title}`}
                            title="Delete project"
                            variant="danger"
                          >
                            <TrashIcon className="size-5" />
                          </AdminIconAction>
                        </RowActions>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableScroll>

            <TableFooter
              summary={`${filtered.length} of ${ROWS.length} ${
                ROWS.length === 1 ? "record" : "records"
              }`}
            />
          </>
        )}
      </Panel>
    </>
  );
}
