"use client";

import {
  // Actions
  Button,
  ButtonGroup,
  Join,
  Dropdown,
  Swap,
  Toggle,
  Link,
  // Data display
  Badge,
  Tag,
  Card,
  Avatar,
  AvatarGroup,
  Stat,
  Table,
  List,
  Kbd,
  Progress,
  RadialProgress,
  Loading,
  Spinner,
  Skeleton,
  Indicator,
  Tooltip,
  Carousel,
  ChatBubble,
  // Navigation
  Navbar,
  Menu,
  MenuItem,
  Tabs,
  BottomNav,
  Breadcrumbs,
  Pagination,
  Steps,
  Footer,
  // Layout
  Hero,
  Divider,
  Drawer,
  Modal,
  Toast,
  Alert,
  Accordion,
  Collapse,
  // Data input
  Input,
  Textarea,
  Select,
  Checkbox,
  Radio,
  Range,
  Rating,
  Field,
  Label,
  Fieldset,
  FileInput,
  ColorInput,
} from "@prajwalrao/me-wi";

import { useState, useRef } from "react";

const themes = ["me-wi-light", "me-wi-dark", "me-wi-flat", "flat"];
const sizes = ["s", "m", "l"];
const colors = ["primary", "secondary", "accent", "tertiary", "neutral", "info", "success", "warning", "error"];
const variants = ["solid", "outline", "dash", "ghost", "soft", "link", "flat"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="me-wi-display text-2xl mb-4">{title}</h2>
      <div className="space-y-6">{children}</div>
    </section>
  );
}

function VariantGrid({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-medium mb-2">{title}</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">{children}</div>
    </div>
  );
}

function SizeGrid({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-medium mb-2">{title}</h3>
      <div className="flex items-center gap-4">{children}</div>
    </div>
  );
}

function ThemeWrapper({ children, theme }: { children: React.ReactNode; theme: string }) {
  return (
    <div data-theme={theme} className="p-4 rounded-lg border border-base-300 bg-base-100">
      <div className="text-xs text-base-content/60 mb-2">{theme}</div>
      {children}
    </div>
  );
}

export default function DemoPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [tabValue, setTabValue] = useState("one");
  const [stepValue, setStepValue] = useState(0);
  const [ratingValue, setRatingValue] = useState(3);
  const [progressValue, setProgressValue] = useState(60);
  const [rangeValue, setRangeValue] = useState(50);
  const [menuOpen, setMenuOpen] = useState(false);
  const [appTheme, setAppTheme] = useState<string>("me-wi-light");

  return (
    <div className="min-h-screen p-8" data-theme={appTheme}>
      <div className="max-w-6xl mx-auto space-y-16">
        <header className="text-center">
          <h1 className="me-wi-display text-4xl mb-4">me-wi Component Library</h1>
          <p className="text-base-content/70 max-w-2xl mx-auto">
            Interactive demo of all components with size, color, variant, theme, and shadow DOM variations.
          </p>
        </header>

        <Toggle
              label="Theme"
              size="m"
              checked={appTheme === "me-wi-dark"}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAppTheme(e.target.checked ? "me-wi-dark" : "me-wi-light")}
            />

        <Section title="Buttons">
          <div className="space-y-8">
            <h3 className="font-medium mb-4">Variants (color: primary)</h3>
            <VariantGrid title="Button Variants">
              {variants.map((v) => (
                <Button key={v} variant={v as any} color="primary">
                  {v}
                </Button>
              ))}
            </VariantGrid>

            <h3 className="font-medium mb-4">Colors (variant: solid)</h3>
            <VariantGrid title="Button Colors">
              {colors.map((c) => (
                <Button key={c} color={c as any}>{c}</Button>
              ))}
            </VariantGrid>

            <h3 className="font-medium mb-4">Sizes</h3>
            <SizeGrid title="Button Sizes">
              {sizes.map((s) => (
                <Button key={s} size={s as any} color="primary">
                  {s}
                </Button>
              ))}
            </SizeGrid>

            <h3 className="font-medium mb-4">Themes</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {themes.map((t) => (
                <ThemeWrapper key={t} theme={t}>
                  <div className="flex flex-wrap gap-2">
                    <Button color="primary">Primary</Button>
                    <Button color="secondary" variant="outline">Secondary</Button>
                    <Button color="tertiary" variant="ghost">Tertiary</Button>
                  </div>
                </ThemeWrapper>
              ))}
            </div>

            <h3 className="font-medium mb-4">Shadow DOM</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {themes.map((t) => (
                <ThemeWrapper key={t} theme="me-wi-light">
                  <Button shadow theme={t} color="tertiary">
                    shadow:{t}
                  </Button>
                </ThemeWrapper>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Data Display">
          <div className="space-y-8">
            <h3 className="font-medium mb-4">Badges & Tags</h3>
            <VariantGrid title="Badge Colors">
              {colors.map((c) => (
                <Badge key={c} color={c as any}>{c}</Badge>
              ))}
            </VariantGrid>

            <h3 className="font-medium mb-4">Badge Variants</h3>
            <VariantGrid title="Badge Variants">
              {variants.map((v) => (
                <Badge key={v} variant={v as any} color="primary">
                  {v}
                </Badge>
              ))}
            </VariantGrid>

            <h3 className="font-medium mb-4">Card</h3>
            <Card title="Card Title" actions={<Button size="s">Action</Button>} className="max-w-md">
              <p>Card content goes here. No hover lift. No icon tiles.</p>
            </Card>

            <h3 className="font-medium mb-4">Avatar</h3>
            <div className="flex items-center gap-4">
              <Avatar size="l" color="primary">JD</Avatar>
              <Avatar size="m" color="secondary" src="/placeholder.jpg" alt="User" />
              <Avatar size="s" color="tertiary" status="online">JD</Avatar>
              <AvatarGroup>
                <Avatar size="s" color="primary">JD</Avatar>
                <Avatar size="s" color="secondary">AB</Avatar>
                <Avatar size="s" color="tertiary">CD</Avatar>
              </AvatarGroup>
            </div>

            <h3 className="font-medium mb-4">Stat</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Stat title="Users" value="2,543" color="primary" />
              <Stat title="Revenue" value="$45.2k" color="success" />
              <Stat title="Orders" value="1,234" color="warning" />
              <Stat title="Errors" value="12" color="error" />
            </div>

            <h3 className="font-medium mb-4">Progress & Loading</h3>
            <div className="space-y-4 max-w-md">
              <Progress value={progressValue} color="primary" />
              <div className="flex items-center gap-4">
                <button onClick={() => setProgressValue(Math.min(100, progressValue + 10))} className="btn btn-sm">+10%</button>
                <button onClick={() => setProgressValue(Math.max(0, progressValue - 10))} className="btn btn-sm">-10%</button>
              </div>
              <div className="flex items-center gap-4">
                <RadialProgress value={75} color="secondary" size="m" />
                <Loading kind="spinner" color="accent" size="l" />
                <Loading kind="dots" color="success" size="m" />
                <Spinner size="s" color="warning" />
                <Skeleton width="100px" height="20px" />
              </div>
            </div>

            <h3 className="font-medium mb-4">Tooltip, Indicator, ChatBubble</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Tooltip content="This is a tooltip" position="top">
                <Button>Hover me</Button>
              </Tooltip>
              <Indicator item={<span className="badge badge-primary">NEW</span>}>
                <Button>With indicator</Button>
              </Indicator>
              <ChatBubble side="start" author="Alice" color="primary">
                Hello! This is a chat bubble.
              </ChatBubble>
            </div>
          </div>
        </Section>

        <Section title="Navigation">
          <div className="space-y-8">
            <h3 className="font-medium mb-4">Navbar</h3>
            <Navbar
              start={<span className="font-bold">me-wi</span>}
              center={<span className="text-sm">Component Library</span>}
              end={
                <div className="flex gap-2">
                  <Button size="s" variant="ghost">Login</Button>
                  <Button size="s" color="primary">Get Started</Button>
                </div>
              }
              sticky
            />

            <h3 className="font-medium mb-4">Tabs</h3>
            <Tabs
              items={[
                { value: "one", label: "Tab One", content: <p className="p-4">Content for tab one</p> },
                { value: "two", label: "Tab Two", content: <p className="p-4">Content for tab two</p> },
                { value: "three", label: "Tab Three", content: <p className="p-4">Content for tab three</p> },
              ]}
              value={tabValue}
              onChange={setTabValue}
              tabsVariant="border"
            />

            <h3 className="font-medium mb-4">BottomNav (Mobile)</h3>
            <BottomNav
              items={[
                { value: "home", label: "Home", icon: <span>🏠</span> },
                { value: "search", label: "Search", icon: <span>🔍</span> },
                { value: "profile", label: "Profile", icon: <span>👤</span> },
              ]}
              value="home"
              onChange={(v) => console.log(v)}
            />

            <h3 className="font-medium mb-4">Breadcrumbs</h3>
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Components", href: "/components" },
                { label: "Navigation", current: true },
              ]}
            />

            <h3 className="font-medium mb-4">Pagination</h3>
            <Pagination page={3} total={10} onChange={(p) => console.log(p)} />

            <h3 className="font-medium mb-4">Steps</h3>
            <Steps
              items={[
                { label: "Step 1", done: true },
                { label: "Step 2", active: true },
                { label: "Step 3" },
                { label: "Step 4" },
              ]}
              color="primary"
            />
          </div>
        </Section>

        <Section title="Layout">
          <div className="space-y-8">
            <h3 className="font-medium mb-4">Hero</h3>
            <Hero
              title="Build Better UIs Faster"
              subtitle="A reusable React component library with daisyUI, themes, and Shadow DOM support."
              actions={
                <div className="flex gap-2">
                  <Button color="primary">Get Started</Button>
                  <Button variant="outline">View Docs</Button>
                </div>
              }
              align="center"
            />

            <h3 className="font-medium mb-4">Modal</h3>
            <div className="flex gap-2">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
            </div>
            <Modal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Modal Title"
              actions={
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
                  <Button color="primary" onClick={() => setModalOpen(false)}>Confirm</Button>
                </div>
              }
            >
              <p>This is a modal dialog. It renders in a shadow DOM when shadow prop is used.</p>
            </Modal>

            <h3 className="font-medium mb-4">Drawer</h3>
            <div className="flex gap-2">
              <Button onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
            </div>
            <Drawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              side={
                <div className="p-4">
                  <h4 className="font-bold mb-4">Drawer Content</h4>
                  <p>This drawer slides in from the side.</p>
                  <Button className="mt-4" onClick={() => setDrawerOpen(false)}>Close</Button>
                </div>
              }
            />

            <h3 className="font-medium mb-4">Toast & Alert</h3>
            <div className="flex gap-2">
              <Button onClick={() => setToastOpen(true)}>Show Toast</Button>
            </div>
            <Toast open={toastOpen} duration={3000} onClose={() => setToastOpen(false)}>
              <Alert color="success">Operation completed successfully!</Alert>
            </Toast>
            <div className="flex gap-2 mt-2">
              <Alert color="info">Info alert</Alert>
              <Alert color="warning">Warning alert</Alert>
              <Alert color="error">Error alert</Alert>
            </div>

            <h3 className="font-medium mb-4">Accordion & Collapse</h3>
            <Accordion
              items={[
                { title: "Section 1", content: <p className="p-4">Content for section 1</p>, open: true },
                { title: "Section 2", content: <p className="p-4">Content for section 2</p> },
                { title: "Section 3", content: <p className="p-4">Content for section 3</p> },
              ]}
            />
            <Collapse
              title="Collapse Section"
              open={false}
              arrow
            >
              <p className="p-4">This content can be collapsed.</p>
            </Collapse>
          </div>
        </Section>

        <Section title="Data Input">
          <div className="space-y-8 max-w-2xl">
            <h3 className="font-medium mb-4">Text Inputs</h3>
            <div className="space-y-4">
              <Field label="Text Input" helper="Enter some text">
                <Input placeholder="Type here..." />
              </Field>
              <Field label="Textarea" helper="Multi-line input">
                <Textarea placeholder="Multiple lines..." rows={3} />
              </Field>
            </div>

            <h3 className="font-medium mb-4">Select & Dropdown</h3>
            <div className="space-y-4">
              <Field label="Select">
                <Select
                  options={[
                    { value: "", label: "Select an option" },
                    { value: "1", label: "Option 1" },
                    { value: "2", label: "Option 2" },
                    { value: "3", label: "Option 3" },
                  ]}
                  defaultValue=""
                />
              </Field>
              <Field label="Dropdown">
                <Dropdown trigger={<Button variant="outline">Open Dropdown</Button>}>
                  <ul className="menu p-2 w-48">
                    <li><a className="px-2 py-1">Item 1</a></li>
                    <li><a className="px-2 py-1">Item 2</a></li>
                    <li><a className="px-2 py-1">Item 3</a></li>
                  </ul>
                </Dropdown>
              </Field>
            </div>

            <h3 className="font-medium mb-4">Checkbox, Radio, Toggle</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Checkbox label="Checkbox" />
              <Radio label="Radio" />
              <Toggle label="Toggle" />
            </div>

            <h3 className="font-medium mb-4">Range & Rating</h3>
            <div className="space-y-4">
              <Field label="Range Slider">
                <Range min={0} max={100} value={rangeValue} onChange={(event) => setRangeValue(Number(event.target.value))} color="primary" />
              </Field>
              <Field label="Rating">
                <Rating value={ratingValue} onChange={setRatingValue} max={5} color="warning" />
              </Field>
            </div>

            <h3 className="font-medium mb-4">File & Color Input</h3>
            <div className="flex flex-wrap items-center gap-4">
              <FileInput />
              <ColorInput />
            </div>
          </div>
        </Section>

        <Section title="Other Components">
          <div className="space-y-8">
            <h3 className="font-medium mb-4">ButtonGroup & Join</h3>
            <div className="flex gap-4">
              <ButtonGroup>
                <Button>Left</Button>
                <Button>Middle</Button>
                <Button>Right</Button>
              </ButtonGroup>
              <Join>
                <Input placeholder="Search..." />
                <Button color="primary">Go</Button>
              </Join>
            </div>

            <h3 className="font-medium mb-4">Menu</h3>
            <Menu>
              <MenuItem>Item 1</MenuItem>
              <MenuItem active>Item 2 (Active)</MenuItem>
              <MenuItem disabled>Item 3 (Disabled)</MenuItem>
            </Menu>

            <h3 className="font-medium mb-4">Carousel</h3>
            <Carousel className="max-w-md">
              <div className="carousel-item bg-primary text-primary-content p-8 text-center">Slide 1</div>
              <div className="carousel-item bg-secondary text-secondary-content p-8 text-center">Slide 2</div>
              <div className="carousel-item bg-accent text-accent-content p-8 text-center">Slide 3</div>
            </Carousel>

            <h3 className="font-medium mb-4">Table</h3>
            <Table
              columns={[
                { key: "name", header: "Name" },
                { key: "role", header: "Role" },
                { key: "status", header: "Status" },
              ]}
              rows={[
                { name: "Alice", role: "Admin", status: "Active" },
                { name: "Bob", role: "User", status: "Active" },
                { name: "Carol", role: "Editor", status: "Pending" },
              ]}
              zebra
            />

            <h3 className="font-medium mb-4">List</h3>
            <List>
              <li>List item 1</li>
              <li>List item 2</li>
              <li>List item 3</li>
            </List>

            <h3 className="font-medium mb-4">Kbd, Link, Divider, Footer</h3>
            <div className="flex flex-wrap items-center gap-4">
              <Kbd>Ctrl</Kbd>
              <span>+</span>
              <Kbd>K</Kbd>
              <Link href="#" color="primary">Link</Link>
            </div>
            <Divider>OR</Divider>
            <Footer center className="mt-8">
              <p>me-wi Component Library Demo &copy; 2024</p>
            </Footer>
          </div>
        </Section>
      </div>
    </div>
  );
}