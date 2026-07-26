/*
 * The admin design system, in one import.
 *
 * Panels should pull everything from here rather than reaching into the
 * individual files — that is what keeps a new panel from quietly inventing its
 * own button. If something you need is not exported, add it to the kit instead
 * of hand-rolling it in the panel.
 */

export {
  PANEL_MAIN,
  SURFACE,
  SURFACE_PAD,
  STATUS_TONE,
  badgeClass,
  badgeDotClass,
  buttonClass,
  iconButtonClass,
  statusTone,
  type BadgeTone,
  type ButtonSize,
  type ButtonVariant,
} from "./styles";

export {
  Badge,
  ButtonLink,
  IconButtonLink,
  PageHeader,
  Panel,
  PanelEmpty,
  PanelMain,
  SectionTitle,
  StatCard,
  StatGrid,
} from "./chrome";

export {
  CellMeta,
  RowActions,
  Table,
  TableFooter,
  TableScroll,
  Tbody,
  Td,
  Th,
  Thead,
  Tr,
} from "./table";

export {
  Field,
  FieldSet,
  FormActions,
  Select,
  SettingRow,
  Textarea,
  TextInput,
} from "./form";

export {
  AdminAction,
  AdminIconAction,
  FilterChips,
  Pagination,
  SearchField,
  Toggle,
  Toolbar,
} from "./interactive";
