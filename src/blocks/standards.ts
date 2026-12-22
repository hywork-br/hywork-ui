import { academyElement } from "./standards/academy-element";
import { accordionComponent } from "./standards/accordion-component";
import { ambassadorsRanking } from "./standards/ambassadors-ranking";
import { banner } from "./standards/banner";
import { birthdayCarousel } from "./standards/birthday-carousel";
import { birthdayDisplay } from "./standards/birthday-display";
import { birthdayList } from "./standards/birthday-list";
import { breadcrumb } from "./standards/breadcrumb";
import { button } from "./standards/button";
import { calendar } from "./standards/calendar";
import { campaignChallenges } from "./standards/campaign-challenges";
import { campaignRanking } from "./standards/campaign-ranking";
import { campaigns } from "./standards/campaigns";
import { cardCarousel } from "./standards/card-carousel";
import { cardGrid } from "./standards/card-grid";
import { collaboratorsList } from "./standards/collaborators-list";
import { collaboratorsPage } from "./standards/collaborators-page";
import { columnLayouts } from "./standards/column-layouts";
import { collapsibleSidebar } from "./standards/collapsible-sidebar";
import { commentsSystem } from "./standards/comments-system";
import { companyTimeCarousel } from "./standards/company-time-carousel";
import { companyTimeList } from "./standards/company-time-list";
import { container } from "./standards/container";
import { countdown } from "./standards/countdown";
import { destaqueColaboradores } from "./standards/destaque-colaboradores";
import { documentManagementElement } from "./standards/document-management-element";
import { dynamicTable } from "./standards/dynamic-table";
import { engagedRanking } from "./standards/engaged-ranking";
import { enhancedImageGallery } from "./standards/enhanced-image-gallery";
import { eventCalendar } from "./standards/event-calendar";
import { feed } from "./standards/feed";
import { fileMedia } from "./standards/file-media";
import { formBuilder } from "./standards/form-builder";
import { forumComponent } from "./standards/forum-component";
import { heroSection } from "./standards/hero-section";
import { highlightedLinks } from "./standards/highlighted-links";
import { hydrive } from "./standards/hydrive";
import { image } from "./standards/image";
import { interactions } from "./standards/interactions";
import { kanbanBoard } from "./standards/kanban-board";
import { mediaGalleryElement } from "./standards/media-gallery-element";
import { moodMeter } from "./standards/mood-meter";
import { myPendingActions } from "./standards/my-pending-actions";
import { newHiresCarousel } from "./standards/new-hires-carousel";
import { newHiresList } from "./standards/new-hires-list";
import { newsArticleLayout } from "./standards/news-article-layout";
import { newsListPageWithData } from "./standards/news-list-page-with-data";
import { newsWebpart } from "./standards/news-webpart";
import { organograma } from "./standards/organograma";
import { pessoas } from "./standards/pessoas";
import { productTabs } from "./standards/product-tabs";
import { quickLinks } from "./standards/quick-links";
import { recognitionsElement } from "./standards/recognitions-element";
import { recognitionWall } from "./standards/recognition-wall";
import { richText } from "./standards/rich-text";
import { text } from "./standards/text";
import { rewardsMonthRanking } from "./standards/rewards-month-ranking";
import { rewardsMyChallenges } from "./standards/rewards-my-challenges";
import { sourceBlock } from "./standards/source-block";
import { tabPanel } from "./standards/tab-panel";
import { teamListing } from "./standards/team-listing";
import { topRecognitions } from "./standards/top-recognitions";
import { badgeGroup } from "./standards/badge-group";
import { sectionLabel } from "./standards/section-label";
import { timelineElement } from "./standards/timeline-element";
import { iconCards } from "./standards/icon-cards";
import { featuredNumbers } from "./standards/featured-numbers";
import { iconList } from "./standards/icon-list";
import { highlightCard } from "./standards/highlight-card";
import { imageCards } from "./standards/image-cards";
import { logoGrid } from "./standards/logo-grid";
import { testimonial } from "./standards/testimonial";
import { video } from "./standards/video";
import { embedElement } from "./standards/embed-element";
import { collaboratorProfile } from "./standards/collaborator-profile";
import { divider } from "./standards/divider";
import { footer } from "./standards/footer";
import { doraAssistant } from "./standards/dora-assistant";
import { navigationBar } from "./standards/navigation-bar";

/** O padrão visual de um bloco do construtor de páginas. */
export interface BlockStandard {
  /** Todos os `resolvedName` com que o bloco aparece no conteúdo das páginas. */
  names: readonly string[];
  /** Props visuais do padrão atual. Só o que está aqui é tratado; texto, link e dado ficam de fora. */
  props: Readonly<Record<string, unknown>>;
  /**
   * Valores que já foram padrão antes de o bloco entrar nesta lista, por caminho
   * (`"borderRadius"`, `"border.radius.topLeft"`). Não mudam depois da entrada.
   */
  legacy: Readonly<Record<string, readonly unknown[]>>;
  /**
   * Fundo e texto que andam juntos. Se o administrador escolheu só um, o outro fica
   * como estava, para o padrão novo não apagar o contraste (texto escuro em fundo escolhido escuro).
   */
  pairs?: readonly (readonly [string, string])[];
}

/**
 * Blocos que já seguem o design system. Bloco fora da lista passa intacto nas
 * funções de `index.ts`. Antes de incluir um, suba esta versão no portal: ele
 * precisa saber ler a página antes de o editor gravá-la no formato novo.
 */
export const blockStandards: readonly BlockStandard[] = [
  academyElement,
  accordionComponent,
  ambassadorsRanking,
  banner,
  birthdayCarousel,
  birthdayDisplay,
  birthdayList,
  breadcrumb,
  button,
  calendar,
  campaignChallenges,
  campaignRanking,
  campaigns,
  cardCarousel,
  cardGrid,
  collaboratorsList,
  collaboratorsPage,
  columnLayouts,
  collapsibleSidebar,
  commentsSystem,
  companyTimeCarousel,
  companyTimeList,
  container,
  countdown,
  destaqueColaboradores,
  documentManagementElement,
  dynamicTable,
  engagedRanking,
  enhancedImageGallery,
  eventCalendar,
  feed,
  fileMedia,
  formBuilder,
  forumComponent,
  heroSection,
  highlightedLinks,
  hydrive,
  image,
  interactions,
  kanbanBoard,
  mediaGalleryElement,
  moodMeter,
  myPendingActions,
  newHiresCarousel,
  newHiresList,
  newsArticleLayout,
  newsListPageWithData,
  newsWebpart,
  organograma,
  pessoas,
  productTabs,
  quickLinks,
  recognitionsElement,
  recognitionWall,
  richText,
  text,
  rewardsMonthRanking,
  rewardsMyChallenges,
  sourceBlock,
  tabPanel,
  teamListing,
  topRecognitions,
  // Elementos novos da HCK-889.
  sectionLabel,
  badgeGroup,
  timelineElement,
  iconCards,
  featuredNumbers,
  iconList,
  highlightCard,
  imageCards,
  logoGrid,
  testimonial,
  // HCK-896 (onda 2 da HCK-888).
  video,
  embedElement,
  collaboratorProfile,
  divider,
  footer,
  doraAssistant,
  navigationBar,
];

