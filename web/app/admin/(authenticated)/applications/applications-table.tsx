"use client";

import { useMemo, useState } from "react";
import { EditIcon, MoreVerticalIcon, RocketIcon } from "../../../components/icons";
import {
  APPLICATIONS,
  adminDate,
  type ApplicationStage,
} from "../../../lib/admin-data";
import {
  AdminIconAction,
  Badge,
  CellMeta,
  FilterChips,
  Pagination,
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
  statusTone,
} from "../ui";

/*
 * The incubator pipeline.
 *
 * The search box and the stage filters genuinely narrow the table. The previous
 * version rendered four <tr>s by hand with a search input and four filter
 * buttons above them that were wired to nothing — typing did not change the
 * list, and every filter chip looked permanently unselected. Filtering here is
 * client-side over a fixed array, which is honest about what it is: the array
 * is small, and there is no query layer to push a WHERE clause into yet.
 */

const PAGE_SIZE = 6;

type StageFilter = ApplicationStage | "all";

/* Ordered by pipeline position, not alphabetically, so the chips read as the
 * journey a venture actually takes through the programme. */
const STAGES: ApplicationStage[] = [
  "Applied",
  "Screening",
  "Interviewing",
  "Active",
  "Alumni",
  "Declined",
];

const CLOSED: ApplicationStage[] = ["Alumni", "Declined"];

export function ApplicationsTable() {
  const [query, setQuery] = useState("");
  const [stage, setStage] = useState<StageFilter>("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();

    return APPLICATIONS.filter((application) => {
      if (stage !== "all" && application.stage !== stage) return false;
      if (!needle) return true;

      return [
        application.startup,
        application.founder,
        application.email,
        application.industry,
        application.id,
      ].some((field) => field.toLowerCase().includes(needle));
    });
  }, [query, stage]);

  /* Guard against a filter change stranding the view on a page that no longer
   * exists — narrowing 7 rows to 2 while on page 2 would otherwise show an
   * empty table with no obvious cause. */
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const chips = useMemo(
    () => [
      { id: "all" as const, label: "All", count: APPLICATIONS.length },
      ...STAGES.map((value) => ({
        id: value,
        label: value,
        count: APPLICATIONS.filter((a) => a.stage === value).length,
      })),
    ],
    [],
  );

  function changeFilter(next: StageFilter) {
    setStage(next);
    setPage(1);
  }

  function changeQuery(next: string) {
    setQuery(next);
    setPage(1);
  }

  return (
    <>
      <Toolbar>
        <SearchField
          label="Search applications"
          onChange={changeQuery}
          placeholder="Search startup, founder or email…"
          resultCount={filtered.length}
          value={query}
        />
        <FilterChips
          label="Filter by stage"
          onChange={changeFilter}
          options={chips}
          value={stage}
        />
      </Toolbar>

      <Panel flush>
        {visible.length === 0 ? (
          <PanelEmpty
            body="No application matches that search and stage combination. Clear the filters to see the full pipeline."
            icon={RocketIcon}
            title="Nothing matches"
          />
        ) : (
          <>
            <TableScroll>
              <Table caption="Incubator applications" minWidth="min-w-[860px]">
                <Thead>
                  <Th>Startup</Th>
                  <Th>Founder</Th>
                  <Th>Industry</Th>
                  <Th>Submitted</Th>
                  <Th>Stage</Th>
                  <Th align="right">Actions</Th>
                </Thead>
                <Tbody>
                  {visible.map((application) => (
                    <Tr
                      key={application.id}
                      muted={CLOSED.includes(application.stage)}
                    >
                      <Td header>
                        {application.startup}
                        <CellMeta>{application.id}</CellMeta>
                      </Td>
                      <Td>
                        {application.founder}
                        <CellMeta>{application.email}</CellMeta>
                      </Td>
                      <Td>
                        <Badge>{application.industry}</Badge>
                      </Td>
                      <Td className="whitespace-nowrap font-code text-sm">
                        {adminDate(application.submitted)}
                      </Td>
                      <Td>
                        <Badge dot tone={statusTone(application.stage)}>
                          {application.stage}
                        </Badge>
                      </Td>
                      <Td align="right">
                        <RowActions>
                          <AdminIconAction
                            actionText={`Move ${application.startup} to the next stage of the pipeline?`}
                            label={`Advance ${application.startup}`}
                            title="Advance application"
                          >
                            <EditIcon className="size-5" />
                          </AdminIconAction>
                          <AdminIconAction
                            actionText={`Open the full review for ${application.startup}?`}
                            label={`More actions for ${application.startup}`}
                            title="Application options"
                          >
                            <MoreVerticalIcon className="size-5" />
                          </AdminIconAction>
                        </RowActions>
                      </Td>
                    </Tr>
                  ))}
                </Tbody>
              </Table>
            </TableScroll>

            <TableFooter
              summary={`Showing ${visible.length} of ${filtered.length} ${
                filtered.length === 1 ? "application" : "applications"
              }${stage === "all" ? "" : ` at stage “${stage}”`}`}
            >
              <Pagination
                onChange={setPage}
                page={safePage}
                pageCount={pageCount}
              />
            </TableFooter>
          </>
        )}
      </Panel>
    </>
  );
}
