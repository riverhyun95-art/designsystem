import { useState, useEffect } from 'react';
import { Button } from '../components/Button';
import { ButtonGroup } from '../components/ButtonGroup';
import { Input } from '../components/Input';
import { InputGroup } from '../components/InputGroup';
import { TextBlock } from '../components/TextBlock';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { MobileNav } from '../components/MobileNav';
import { SegmentedControl } from '../components/SegmentedControl';
import { CardGridIcon } from '../components/CardGridIcon';
import {
  XTwitterIcon,
  InstagramIcon,
  YouTubeIcon,
  LinkedInIcon,
  SearchIcon,
  BellIcon,
  ShareIcon,
  PencilIcon,
  PlusIcon,
  BlockIcon,
} from '../components/Icons';
import { theme } from '../theme';

const NAV_GROUPS = [
  { group: null, items: [{ id: 'overview', label: 'Overview' }] },
  {
    group: 'Design Tokens',
    items: [
      { id: 'tokens', label: 'Design Tokens' },
      { id: 'colors', label: 'Colors' },
      { id: 'typography', label: 'Typography' },
      { id: 'spacing', label: 'Spacing' },
    ],
  },
  {
    group: 'Components',
    items: [
      { id: 'components', label: 'Components' },
      { id: 'footer', label: 'Footer' },
      { id: 'header', label: 'Header' },
      { id: 'mobilenav', label: 'MobileNav' },
      { id: 'input', label: 'Input' },
      { id: 'button', label: 'Button' },
      { id: 'button-group', label: 'Button Group' },
      { id: 'card-grid-icon', label: 'Card Grid Icon' },
      { id: 'segmented-control', label: 'Segmented Control' },
      { id: 'textblock', label: 'TextBlock' },
    ],
  },
];

const CODE_LABEL_CLASS = 'inline-block bg-bg-default-secondary text-text-default-secondary rounded-sds-100 px-sds-200 py-sds-100 text-body-small font-body-regular break-words min-w-0';
const CARD_CLASS = 'border border-border-default rounded-sds-200 bg-bg-default-default p-sds-400';

const sampleNavItems = [
  { label: 'Products', href: '#button' },
  { label: 'Solutions', href: '#input' },
  { label: 'Community', href: '#typography' },
  { label: 'Resources', href: '#typography' },
  { label: 'Pricing', href: '#colors' },
  { label: 'Contact', href: '#spacing' },
  { label: 'Link', href: '#spacing' },
];

const sampleFooterColumns = [
  { title: 'Use cases', links: [{ label: 'UI design', href: '#' }, { label: 'UX design', href: '#' }, { label: 'Wireframing', href: '#' }, { label: 'Diagramming', href: '#' }, { label: 'Brainstorming', href: '#' }, { label: 'Online whiteboard', href: '#' }, { label: 'Team collaboration', href: '#' }] },
  { title: 'Explore', links: [{ label: 'Design', href: '#' }, { label: 'Prototyping', href: '#' }, { label: 'Development features', href: '#' }, { label: 'Design systems', href: '#' }, { label: 'Collaboration features', href: '#' }, { label: 'Design process', href: '#' }, { label: 'FigJam', href: '#' }] },
  { title: 'Resources', links: [{ label: 'Blog', href: '#' }, { label: 'Best practices', href: '#' }, { label: 'Colors', href: '#' }, { label: 'Color wheel', href: '#' }, { label: 'Support', href: '#' }, { label: 'Developers', href: '#' }, { label: 'Resource library', href: '#' }] },
];

const sampleMobileSections = [
  {
    title: '',
    links: [
      { label: 'Products', href: '#' },
      { label: 'Solutions', href: '#' },
      { label: 'Community', href: '#' },
      { label: 'Resources', href: '#' },
      { label: 'Pricing', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
];

function LogoP() {
  return (
    <span className="text-heading font-heading text-text-default border border-border-default rounded-sds-100 w-10 h-10 flex items-center justify-center shrink-0">
      P
    </span>
  );
}

function ColorSwatch({ name, varValue }) {
  const varName = typeof varValue === 'string' && varValue.startsWith('var(')
    ? varValue.slice(4, -1).trim()
    : varValue;
  const shortName = String(varName).replace('--sds-color-', '');
  return (
    <div className="flex flex-col items-center gap-sds-100">
      <div
        className="w-14 h-14 rounded-sds-100 border border-border-default shrink-0"
        style={{ backgroundColor: `var(${varName})` }}
      />
      <span className="text-body-small text-text-default-secondary text-center break-all max-w-[120px]">
        {shortName}
      </span>
    </div>
  );
}

function Section({ id, title, children, subtitle }) {
  return (
    <section id={id} className={`scroll-mt-24 mb-sds-600 min-w-0 ${CARD_CLASS}`}>
      {title != null && title !== '' && (
        <h2 className="text-heading font-heading text-text-default border-b border-border-default pb-sds-200 mb-sds-400">
          {title}
        </h2>
      )}
      {subtitle && <p className="text-body-base text-text-default-secondary mb-sds-400">{subtitle}</p>}
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function getHash() {
  const h = window.location.hash;
  return h ? h.slice(1) : 'overview';
}

export default function DesignSystemPage() {
  const [inputValue, setInputValue] = useState('');
  const [inputGroupValue, setInputGroupValue] = useState('');
  const [segmentValue, setSegmentValue] = useState('share');
  const [segmentValue2, setSegmentValue2] = useState('link');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [currentHash, setCurrentHash] = useState(getHash);

  const tocSections = NAV_GROUPS.map((g) => ({
    title: g.group || 'Overview',
    links: g.items.map((i) => ({ label: i.label, href: `#${i.id}` })),
  }));

  useEffect(() => {
    const onHashChange = () => {
      setCurrentHash(getHash());
      setTocOpen(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const textColors = [
    { name: 'default', v: theme.colors.text.default },
    { name: 'defaultSecondary', v: theme.colors.text.defaultSecondary },
    { name: 'defaultTertiary', v: theme.colors.text.defaultTertiary },
    { name: 'brand', v: theme.colors.text.brand },
    { name: 'brandOn', v: theme.colors.text.brandOn },
    { name: 'neutral', v: theme.colors.text.neutral },
    { name: 'positive', v: theme.colors.text.positive },
    { name: 'warning', v: theme.colors.text.warning },
    { name: 'danger', v: theme.colors.text.danger },
  ];

  const bgColors = [
    { name: 'default', v: theme.colors.background.default.default },
    { name: 'defaultSecondary', v: theme.colors.background.default.secondary },
    { name: 'brand', v: theme.colors.background.brand.default },
    { name: 'neutralSecondary', v: theme.colors.background.neutral.secondary },
    { name: 'positiveDefault', v: theme.colors.background.positive.default },
    { name: 'warningDefault', v: theme.colors.background.warning.default },
    { name: 'dangerDefault', v: theme.colors.background.danger.default },
    { name: 'disabled', v: theme.colors.background.disabled },
  ];

  const spacingTokens = [
    { key: 'sds-100', var: '--sds-size-space-100', value: '4px' },
    { key: 'sds-200', var: '--sds-size-space-200', value: '8px' },
    { key: 'sds-300', var: '--sds-size-space-300', value: '12px' },
    { key: 'sds-400', var: '--sds-size-space-400', value: '16px' },
    { key: 'sds-600', var: '--sds-size-space-600', value: '24px' },
    { key: 'sds-800', var: '--sds-size-space-800', value: '32px' },
    { key: 'sds-1200', var: '--sds-size-space-1200', value: '48px' },
    { key: 'sds-1600', var: '--sds-size-space-1600', value: '64px' },
  ];

  return (
    <div className="min-h-screen bg-bg-default-default font-sans text-text-default overflow-x-hidden">
      <Header
        logo={<LogoP />}
        navItems={sampleNavItems}
        actions={
          <>
            <Button label="Sign in" variant="subtle" size="medium" />
            <Button label="Register" variant="primary" size="medium" />
          </>
        }
      />

      <div className="lg:hidden sticky top-0 z-30 border-b border-border-default bg-bg-default-default px-sds-400 py-sds-200 flex justify-end">
        <Button label="목차" variant="subtle" size="small" onClick={() => setTocOpen(true)} />
      </div>

      <MobileNav
        open={tocOpen}
        onClose={() => setTocOpen(false)}
        logo={<span className="text-subheading font-subheading text-text-default">목차</span>}
        sections={tocSections}
        actions={null}
      />

      <div className="flex">
        <aside className="hidden lg:block w-60 shrink-0 sticky top-0 h-screen overflow-y-auto border-r border-border-default bg-bg-default-secondary py-sds-400 px-sds-300">
          <nav className="flex flex-col gap-sds-400" aria-label="Page navigation">
            {NAV_GROUPS.map((g) => (
              <div key={g.group ?? 'overview'}>
                {g.group && (
                  <p className="text-body-small font-body-strong text-text-default-secondary uppercase tracking-wide mb-sds-200 px-sds-200">
                    {g.group}
                  </p>
                )}
                <div className="flex flex-col gap-sds-100">
                  {g.items.map((link) => {
                    const isActive = currentHash === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        className={`text-body-small transition-colors py-sds-100 px-sds-200 rounded-sds-100 block ${
                          isActive
                            ? 'bg-bg-default-tertiary text-text-default font-body-strong'
                            : 'text-text-default-secondary hover:text-text-default'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        <main className="flex-1 min-w-0 py-sds-600 px-sds-400 lg:px-sds-600 max-w-4xl">
          <Section id="overview">
            <TextBlock variant="heading" title="Design System" body="Figma SDS 기반 디자인 토큰과 컴포넌트를 한 페이지에서 확인할 수 있습니다. 좌측 목차로 이동하세요." />
            <div className={`mt-sds-400 ${CARD_CLASS}`}>
              <ul className="list-none p-0 m-0 space-y-sds-200 text-body-base text-text-default-secondary">
                <li><strong className="text-text-default">Design Tokens:</strong> Colors, Typography, Spacing (theme.css / theme.js / tailwind.config.js)</li>
                <li><strong className="text-text-default">Components:</strong> <a href="#footer" className="text-text-brand hover:underline">Footer</a>, <a href="#header" className="text-text-brand hover:underline">Header</a>, <a href="#mobilenav" className="text-text-brand hover:underline">MobileNav</a>, <a href="#input" className="text-text-brand hover:underline">Input</a>, <a href="#button" className="text-text-brand hover:underline">Button</a> (Danger, Icon Button), <a href="#button-group" className="text-text-brand hover:underline">Button Group</a>, <a href="#card-grid-icon" className="text-text-brand hover:underline">Card Grid Icon</a>, <a href="#segmented-control" className="text-text-brand hover:underline">Segmented Control</a>, <a href="#textblock" className="text-text-brand hover:underline">TextBlock</a>.</li>
              </ul>
            </div>
          </Section>

          <div className="h-sds-600" />

          <Section id="tokens" title="Design Tokens" subtitle="theme.css에 정의된 CSS 변수이며, Tailwind와 theme.js에서 var()로 참조합니다." />

          <Section id="colors" title="Colors" subtitle="Text, Background, Border, Icon 토큰 (일부만 표시).">
            <div className="space-y-sds-600 min-w-0">
              <div className="min-w-0">
                <h3 className="text-subheading font-subheading text-text-default mb-sds-300">Text</h3>
                <div className="flex flex-wrap gap-sds-400">
                  {textColors.map((c) => (
                    <ColorSwatch key={c.name} name={c.name} varValue={c.v} />
                  ))}
                </div>
              </div>
              <div className="min-w-0">
                <h3 className="text-subheading font-subheading text-text-default mb-sds-300">Background</h3>
                <div className="flex flex-wrap gap-sds-400">
                  {bgColors.map((c) => (
                    <ColorSwatch key={c.name} name={c.name} varValue={c.v} />
                  ))}
                </div>
              </div>
            </div>
          </Section>

          <Section id="typography" title="Typography" subtitle="폰트 패밀리, 크기, 굵기 (theme.typography).">
            <div className="space-y-sds-400">
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Title Hero</p>
                <p className="text-title-hero font-title-hero text-text-default">Title Hero 72px Bold</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>--sds-typography-title-hero-size, font-title-hero</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Title Page</p>
                <p className="text-title-page font-title-page text-text-default">Title Page 48px</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-title-page</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Subtitle</p>
                <p className="text-subtitle font-subheading text-text-default">Subtitle 32px</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-subtitle</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Heading</p>
                <p className="text-heading font-heading text-text-default">Heading 24px</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-heading</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Subheading</p>
                <p className="text-subheading font-subheading text-text-default">Subheading 20px</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-subheading</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Body Base / Body Small</p>
                <p className="text-body-base font-body-regular text-text-default">Body base 16px. </p>
                <p className="text-body-small font-body-regular text-text-default-secondary">Body small 14px.</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-body-base, text-body-small</span>
              </div>
              <div>
                <p className="text-body-small text-text-default-secondary mb-sds-100">Body Code</p>
                <p className="text-body-code font-code text-text-default">Monospace code 16px</p>
                <span className={`mt-sds-100 block ${CODE_LABEL_CLASS}`}>text-body-code, font-code</span>
              </div>
            </div>
          </Section>

          <Section id="spacing" title="Spacing" subtitle="컴포넌트 패딩/갭에 사용 (sds-100 ~ sds-600).">
            <div className="space-y-sds-200 min-w-0">
              {spacingTokens.map((s) => (
                <div key={s.key} className="flex items-center gap-sds-400 min-w-0 flex-wrap">
                  <span className={`w-24 shrink-0 ${CODE_LABEL_CLASS}`}>{s.key}</span>
                  <div className="h-6 bg-bg-neutral-tertiary rounded-sds-100 shrink-0" style={{ width: s.value }} />
                  <span className={`text-body-small min-w-0 break-all ${CODE_LABEL_CLASS}`}>{s.var}: {s.value}</span>
                </div>
              ))}
            </div>
          </Section>

          <div className="h-sds-600" />

          <Section id="components" title="Components" subtitle="Figma 디자인 시스템 기준 컴포넌트입니다. 아래 각 섹션에서 Footer, Header, MobileNav, Input, Button, Segmented Control, TextBlock을 카드 안에서 시각적으로 확인할 수 있습니다." />

          <Section id="footer" title="Footer" subtitle="logo, iconLinks, columns. variant: default(로고·소셜 한 줄 + 링크 3열) / stacked(로고 위·소셜 아래 + 링크 3열 우측) / compact(로고·소셜 한 줄 + 링크 세로 1열).">
            <p className="text-body-base text-text-default-secondary mb-sds-400">Figma 기준 두 가지 레이아웃을 반영했습니다. 페이지 하단 푸터도 동일한 Footer 컴포넌트입니다.</p>
            <div className="flex flex-col gap-sds-600 min-w-0">
              <div className="min-w-0">
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="default" — 로고와 소셜 아이콘 한 줄, 그 아래 링크 열</span>
                <div className={`rounded-sds-200 border border-border-default overflow-hidden ${CARD_CLASS}`}>
                  <Footer
                    logo={<LogoP />}
                    iconLinks={[
                      { href: '#', icon: <XTwitterIcon className="size-5" />, label: 'X' },
                      { href: '#', icon: <InstagramIcon className="size-5" />, label: 'Instagram' },
                      { href: '#', icon: <YouTubeIcon className="size-5" />, label: 'YouTube' },
                      { href: '#', icon: <LinkedInIcon className="size-5" />, label: 'LinkedIn' },
                    ]}
                    columns={sampleFooterColumns}
                    variant="default"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="stacked" — 로고 위, 소셜 아래(왼쪽), 오른쪽에 링크 3열</span>
                <div className={`rounded-sds-200 border border-border-default overflow-hidden ${CARD_CLASS}`}>
                  <Footer
                    logo={<LogoP />}
                    iconLinks={[
                      { href: '#', icon: <XTwitterIcon className="size-5" />, label: 'X' },
                      { href: '#', icon: <InstagramIcon className="size-5" />, label: 'Instagram' },
                      { href: '#', icon: <YouTubeIcon className="size-5" />, label: 'YouTube' },
                      { href: '#', icon: <LinkedInIcon className="size-5" />, label: 'LinkedIn' },
                    ]}
                    columns={sampleFooterColumns}
                    variant="stacked"
                  />
                </div>
              </div>
              <div className="min-w-0">
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="compact" — 로고·소셜 한 줄, 링크 세로 1열 (Figma condensed)</span>
                <div className={`rounded-sds-200 border border-border-default overflow-hidden ${CARD_CLASS}`}>
                  <Footer
                    logo={<LogoP />}
                    iconLinks={[
                      { href: '#', icon: <XTwitterIcon className="size-5" />, label: 'X' },
                      { href: '#', icon: <InstagramIcon className="size-5" />, label: 'Instagram' },
                      { href: '#', icon: <YouTubeIcon className="size-5" />, label: 'YouTube' },
                      { href: '#', icon: <LinkedInIcon className="size-5" />, label: 'LinkedIn' },
                    ]}
                    columns={sampleFooterColumns}
                    variant="compact"
                  />
                </div>
              </div>
            </div>
          </Section>

          <Section id="header" title="Header" subtitle="logo (ReactNode), navItems ([{ label, href }]), actions (ReactNode). Desktop(로고 + 가로 링크 + Sign In/Register).">
            <p className="text-body-base text-text-default-secondary mb-sds-400">페이지 상단도 동일한 Header 컴포넌트입니다. 데모용 Desktop Header를 아래 카드에 표시합니다.</p>
            <div className={`rounded-sds-200 border border-border-default overflow-hidden ${CARD_CLASS}`}>
              <Header
                logo={<LogoP />}
                navItems={sampleNavItems}
                actions={
                  <>
                    <Button label="Sign in" variant="subtle" size="medium" />
                    <Button label="Register" variant="primary" size="medium" />
                  </>
                }
              />
            </div>
          </Section>

          <Section id="mobilenav" title="MobileNav" subtitle="open, onClose, logo, sections ([{ title, links }]), actions (ReactNode). 어두운 오버레이 + 세로 링크 + 하단 버튼.">
            <div className={`${CARD_CLASS} min-w-0`}>
              <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>데모: 버튼 클릭 시 모바일 메뉴(패널)가 열립니다.</span>
              <Button label="Open mobile menu" variant="neutral" size="medium" onClick={() => setMobileNavOpen(true)} />
            </div>
            <MobileNav
              open={mobileNavOpen}
              onClose={() => setMobileNavOpen(false)}
              logo={<LogoP />}
              sections={sampleMobileSections}
              activeLinkLabel="Solutions"
              actions={
                <>
                  <Button label="Sign in" variant="subtle" size="medium" />
                  <Button label="Register" variant="primary" size="medium" />
                </>
              }
            />
          </Section>

          <Section id="input" title="Input" subtitle="Default, Error (red border + red text/placeholder), Left adornment (icon), Right button “Action”, Disabled. label, placeholder, value, onChange, disabled, error, size, leftAdornment, rightButton.">
            <div className="flex flex-col gap-sds-600 min-w-0 max-w-2xl">
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Default</span>
                <Input label="Label" placeholder="Placeholder" value={inputValue} onChange={(e) => setInputValue(e.target.value)} size="medium" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Error (red border + red text/placeholder)</span>
                <Input label="Label" placeholder="Error value" value="Error value" error size="medium" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Left adornment (icon)</span>
                <Input label="Label" placeholder="With left icon" leftAdornment={<SearchIcon className="size-5" />} size="medium" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Right button Action (Input)</span>
                <Input label="Label" placeholder="Value" value={inputGroupValue} onChange={(e) => setInputGroupValue(e.target.value)} rightButton={{ label: 'Action' }} size="medium" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>InputGroup (Action)</span>
                <InputGroup label="With Action button" placeholder="Value" value={inputGroupValue} onChange={(e) => setInputGroupValue(e.target.value)} buttonLabel="Action" buttonVariant="subtle" size="medium" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Disabled</span>
                <Input label="Label" placeholder="Placeholder" disabled size="medium" />
              </div>
            </div>
          </Section>

          <Section id="button" title="Button" subtitle="Primary / Neutral / Subtle / Danger. Figma token-exact. iconStart / iconEnd props.">
            <div className="space-y-sds-600 min-w-0">
              {/* ── Text Buttons: Medium ────────────────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Primary / Neutral / Subtle — Medium</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Button" variant="primary" size="medium" />
                  <Button label="Button" variant="neutral" size="medium" />
                  <Button label="Button" variant="subtle" size="medium" />
                </div>
              </div>

              {/* ── Text Buttons: Small ─────────────────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Primary / Neutral / Subtle — Small</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Button" variant="primary" size="small" />
                  <Button label="Button" variant="neutral" size="small" />
                  <Button label="Button" variant="subtle" size="small" />
                </div>
              </div>

              {/* ── Danger Variants ─────────────────────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Danger / Danger-Subtle (Medium + Small)</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Button" variant="danger" size="medium" />
                  <Button label="Button" variant="danger-subtle" size="medium" />
                  <Button label="Button" variant="danger" size="small" />
                  <Button label="Button" variant="danger-subtle" size="small" />
                </div>
              </div>

              {/* ── Icon Buttons (circular) ─────────────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Icon Button (circular) — Primary / Neutral / Subtle</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Star" icon iconPosition="only" variant="primary" size="medium" />
                  <Button label="Star" icon iconPosition="only" variant="neutral" size="medium" />
                  <Button label="Star" icon iconPosition="only" variant="subtle" size="medium" />
                  <Button label="Star" icon iconPosition="only" variant="primary" size="small" />
                  <Button label="Star" icon iconPosition="only" variant="neutral" size="small" />
                  <Button label="Star" icon iconPosition="only" variant="subtle" size="small" />
                </div>
              </div>

              {/* ── iconStart / iconEnd (new API) ──────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>iconStart / iconEnd props</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Notify" iconStart={<BellIcon />} variant="primary" size="medium" />
                  <Button label="Share" iconEnd={<ShareIcon />} variant="primary" size="medium" />
                  <Button label="Edit" iconStart={<PencilIcon />} iconEnd={<ShareIcon />} variant="neutral" size="medium" />
                  <Button label="Create" iconStart={<PlusIcon />} variant="subtle" size="medium" />
                  <Button label="Block" iconStart={<BlockIcon />} variant="danger" size="medium" />
                </div>
              </div>

              {/* ── Legacy icon prop (left / right) ────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Legacy icon prop (left / right)</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Search" icon={<SearchIcon />} iconPosition="left" variant="primary" size="medium" />
                  <Button label="Bell" icon={<BellIcon />} iconPosition="right" variant="neutral" size="medium" />
                </div>
              </div>

              {/* ── Disabled (all variants) ─────────────────── */}
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Disabled (all variants + icon-only)</span>
                <div className="flex flex-wrap items-center gap-sds-300">
                  <Button label="Button" disabled variant="primary" size="medium" />
                  <Button label="Button" disabled variant="neutral" size="medium" />
                  <Button label="Button" disabled variant="subtle" size="medium" />
                  <Button label="Button" disabled variant="danger" size="medium" />
                  <Button label="Button" disabled variant="danger-subtle" size="medium" />
                  <Button label="Star" icon iconPosition="only" disabled variant="primary" size="medium" />
                  <Button label="Star" icon iconPosition="only" disabled variant="neutral" size="medium" />
                </div>
              </div>
            </div>
          </Section>

          <Section id="button-group" title="Button Group" subtitle="align: justify / start / end / center / stack. Figma Button Group 레이아웃 컴포넌트.">
            <div className="flex flex-col gap-sds-600 min-w-0 max-w-md">
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>align="justify"</span>
                <ButtonGroup align="justify">
                  <Button label="Button" variant="subtle" size="medium" />
                  <Button label="Button" variant="primary" size="medium" />
                </ButtonGroup>
              </div>
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>align="start"</span>
                <ButtonGroup align="start">
                  <Button label="Button" variant="subtle" size="medium" />
                  <Button label="Button" variant="primary" size="medium" />
                </ButtonGroup>
              </div>
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>align="end"</span>
                <ButtonGroup align="end">
                  <Button label="Button" variant="subtle" size="medium" />
                  <Button label="Button" variant="primary" size="medium" />
                </ButtonGroup>
              </div>
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>align="center"</span>
                <ButtonGroup align="center">
                  <Button label="Button" variant="subtle" size="medium" />
                  <Button label="Button" variant="primary" size="medium" />
                </ButtonGroup>
              </div>
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>align="stack"</span>
                <ButtonGroup align="stack">
                  <Button label="Button" variant="subtle" size="medium" />
                  <Button label="Button" variant="primary" size="medium" />
                </ButtonGroup>
              </div>
            </div>
          </Section>

          <Section id="card-grid-icon" title="Card Grid Icon" subtitle="Icon + Title + Body 카드 그리드. platform: desktop / mobile. Figma Card Grid Icon 레이아웃.">
            <div className="flex flex-col gap-sds-600 min-w-0">
              <div className={`${CARD_CLASS} min-w-0 overflow-x-auto`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>platform="desktop"</span>
                <CardGridIcon
                  platform="desktop"
                  heading="Heading"
                  subheading="Subheading"
                  cards={[
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                    { title: 'Title', body: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very short story." },
                  ]}
                />
              </div>
              <div className={`${CARD_CLASS} min-w-0`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>platform="mobile"</span>
                <CardGridIcon
                  platform="mobile"
                  heading="Heading"
                  subheading="Subheading"
                  cards={[
                    { title: 'Title', body: "Body text for whatever you'd like to say." },
                    { title: 'Title', body: "Body text for whatever you'd like to say." },
                    { title: 'Title', body: "Body text for whatever you'd like to say." },
                  ]}
                />
              </div>
            </div>
          </Section>

          <Section id="segmented-control" title="Segmented Control" subtitle="options ([{ value, label }]), value, onChange, disabled. Figma: 두 개 버튼이 붙어 있고 하나만 선택 (예: Share / Button, Link / Button).">
            <div className="flex flex-wrap gap-sds-600 min-w-0">
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Share / Button</span>
                <SegmentedControl
                  options={[{ value: 'share', label: 'Share' }, { value: 'button', label: 'Button' }]}
                  value={segmentValue}
                  onChange={setSegmentValue}
                />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Link / Button</span>
                <SegmentedControl
                  options={[{ value: 'link', label: 'Link' }, { value: 'button', label: 'Button' }]}
                  value={segmentValue2}
                  onChange={setSegmentValue2}
                />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>Disabled</span>
                <SegmentedControl
                  options={[{ value: 'a', label: 'Option A' }, { value: 'b', label: 'Option B' }]}
                  value="a"
                  onChange={() => {}}
                  disabled
                />
              </div>
            </div>
          </Section>

          <Section id="textblock" title="TextBlock" subtitle="Heading + Subheading. Title + Body (optional icon). variant (heading | title), icon (boolean | ReactNode).">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-sds-600 min-w-0">
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="heading"</span>
                <TextBlock variant="heading" title="Heading" body="Subheading" />
              </div>
              <div className={`min-w-0 ${CARD_CLASS}`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="title"</span>
                <TextBlock variant="title" title="Title" body="Body text for whatever you'd like to say..." />
              </div>
              <div className={`min-w-0 ${CARD_CLASS} md:col-span-2`}>
                <span className={`block mb-sds-200 ${CODE_LABEL_CLASS}`}>variant="title" with icon</span>
                <TextBlock variant="title" title="Title with icon" body="Body text with optional icon." icon />
              </div>
            </div>
          </Section>

          <div className="h-sds-600" />
        </main>
      </div>

      <Footer
        logo={<LogoP />}
        iconLinks={[
          { href: '#', icon: <XTwitterIcon className="size-5" />, label: 'X' },
          { href: '#', icon: <InstagramIcon className="size-5" />, label: 'Instagram' },
          { href: '#', icon: <YouTubeIcon className="size-5" />, label: 'YouTube' },
          { href: '#', icon: <LinkedInIcon className="size-5" />, label: 'LinkedIn' },
        ]}
        columns={sampleFooterColumns}
      />
    </div>
  );
}
