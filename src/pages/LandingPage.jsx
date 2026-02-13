import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { ImagePanel } from '../components/ImagePanel';
import { CardGridIcon } from '../components/CardGridIcon';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import {
  XTwitterIcon,
  InstagramIcon,
  YouTubeIcon,
  LinkedInIcon,
  FigmaLogoIcon,
  CodeBoltIcon,
  PenNibIcon,
  BarChartIcon,
  ClipboardIcon,
  SparklesIcon,
  UsersIcon,
} from '../components/Icons';

/* ── Header Data (Figma node 2:2406) ────────────────────── */
const NAV_ITEMS = [
  { label: '커리큘럼', href: '#curriculum' },
  { label: '강사진', href: '#instructors' },
  { label: '커뮤니티', href: '#community' },
  { label: '후기', href: '#reviews' },
  { label: '요금제', href: '#pricing' },
  { label: '문의', href: '#contact' },
];

/* ── Card Grid Data (Figma node 2:2409) ─────────────────── */
const CURRICULUM_CARDS = [
  {
    icon: <CodeBoltIcon className="size-8" />,
    title: '프론트엔드 개발',
    body: 'React, TypeScript, Next.js 등 최신 프론트엔드 기술 스택을 실습 중심으로 학습합니다. 포트폴리오 프로젝트를 통해 실무 역량을 갖춥니다.',
  },
  {
    icon: <PenNibIcon className="size-8" />,
    title: 'UX/UI 디자인',
    body: '사용자 리서치부터 와이어프레임, 프로토타이핑까지 UX 디자인의 전 과정을 Figma와 함께 체계적으로 배웁니다.',
  },
  {
    icon: <BarChartIcon className="size-8" />,
    title: '데이터 분석',
    body: 'Python과 SQL을 활용한 데이터 분석 기초부터 시각화, 머신러닝 입문까지. 데이터 기반 의사결정 능력을 키웁니다.',
  },
  {
    icon: <ClipboardIcon className="size-8" />,
    title: '프로덕트 매니지먼트',
    body: '제품 기획부터 출시, 성장까지 PM의 핵심 역량을 실제 케이스 스터디와 함께 학습합니다. 애자일 방법론도 포함됩니다.',
  },
  {
    icon: <SparklesIcon className="size-8" />,
    title: '콘텐츠 마케팅',
    body: 'SEO, 소셜 미디어, 브랜딩 전략까지 디지털 마케팅의 핵심을 배웁니다. 실제 캠페인 기획 실습이 포함됩니다.',
  },
  {
    icon: <UsersIcon className="size-8" />,
    title: '팀 프로젝트 실습',
    body: '다양한 직군의 수강생들과 팀을 이루어 실제 서비스를 기획하고 개발합니다. 협업 경험과 네트워킹을 동시에 쌓으세요.',
  },
];

/* ── Footer Data (Figma node 2:2410) ────────────────────── */
const FOOTER_ICON_LINKS = [
  { icon: <XTwitterIcon className="size-6" />, href: '#', label: 'X (Twitter)' },
  { icon: <InstagramIcon className="size-6" />, href: '#', label: 'Instagram' },
  { icon: <YouTubeIcon className="size-6" />, href: '#', label: 'YouTube' },
  { icon: <LinkedInIcon className="size-6" />, href: '#', label: 'LinkedIn' },
];

const FOOTER_COLUMNS = [
  {
    title: '커리큘럼',
    links: [
      { label: '프론트엔드 개발', href: '#' },
      { label: 'UX/UI 디자인', href: '#' },
      { label: '데이터 분석', href: '#' },
      { label: '프로덕트 매니지먼트', href: '#' },
      { label: '콘텐츠 마케팅', href: '#' },
      { label: '팀 프로젝트', href: '#' },
      { label: '어플리케이션 출시', href: '#' },
    ],
  },
  {
    title: '학습 지원',
    links: [
      { label: '멘토링 프로그램', href: '#' },
      { label: '포트폴리오 리뷰', href: '#' },
      { label: '취업 연계', href: '#' },
      { label: '스터디 그룹', href: '#' },
      { label: '온라인 Q&A', href: '#' },
      { label: '학습 로드맵', href: '#' },
      { label: '강사진 소개', href: '#' },
    ],
  },
  {
    title: '리소스',
    links: [
      { label: '블로그', href: '#' },
      { label: '수강 후기', href: '#' },
      { label: 'FAQ', href: '#' },
      { label: '이용약관', href: '#' },
      { label: '개인정보처리방침', href: '#' },
      { label: '마케팅활용방침', href: '#' },
      { label: '고객센터', href: '#' },
    ],
  },
];

/* ── Page ────────────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <div className="flex flex-col items-stretch w-full min-h-screen">
      {/* ── Header ──────────────────────────────────────── */}
      <Header
        logo={<FigmaLogoIcon className="h-[35px] w-auto" />}
        navItems={NAV_ITEMS}
        actions={
          <ButtonGroup align="end">
            <Button variant="neutral" label="커리큘럼 보기" size="small" />
            <Button variant="primary" label="무료체험 하기" size="small" />
          </ButtonGroup>
        }
      />

      {/* ── Hero (node 2:2407) ──────────────────────────── */}
      <Hero
        title="미래를 설계하는 교육"
        subtitle="실무 중심 커리큘럼으로 성장하세요"
      >
        <ButtonGroup align="center">
          <Button variant="neutral" label="커리큘럼 보기" />
          <Button variant="primary" label="수강신청" />
        </ButtonGroup>
      </Hero>

      {/* ── Panel Image Double (node 2:2408) ────────────── */}
      <ImagePanel />

      {/* ── Card Grid Icon (node 2:2409) ────────────────── */}
      <CardGridIcon
        heading="커리큘럼 소개"
        subheading="당신의 목표에 맞는 과정을 선택하세요"
        cards={CURRICULUM_CARDS}
      />

      {/* ── Footer (node 2:2410) ────────────────────────── */}
      <Footer
        variant="stacked"
        logo={<FigmaLogoIcon className="h-[35px] w-auto" />}
        iconLinks={FOOTER_ICON_LINKS}
        columns={FOOTER_COLUMNS}
      />
    </div>
  );
}
