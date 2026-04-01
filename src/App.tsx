import * as React from "react"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Calendar } from "@/components/ui/calendar"
import {
  Progress,
  ProgressTrack,
  ProgressIndicator,
} from "@/components/ui/progress"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "@/components/ui/tooltip"
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverDescription,
} from "@/components/ui/popover"
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
  AlertDialogCancel,
} from "@/components/ui/alert-dialog"
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
} from "@/components/ui/context-menu"
import {
  Avatar,
  AvatarImage,
  AvatarFallback,
  AvatarGroup,
} from "@/components/ui/avatar"
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarSeparator,
} from "@/components/ui/sidebar"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable"
import {
  Field,
  FieldLabel,
  FieldDescription,
  FieldError,
} from "@/components/ui/field"
import {
  InputGroup,
  InputGroupInput,
  InputGroupText,
} from "@/components/ui/input-group"
import { ButtonGroup } from "@/components/ui/button-group"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyMedia,
} from "@/components/ui/empty"
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table"

const designTokens: { name: string; variable: string; isColor: boolean }[] = [
  { name: "Background", variable: "--background", isColor: true },
  { name: "Foreground", variable: "--foreground", isColor: true },
  { name: "Card", variable: "--card", isColor: true },
  { name: "Card Foreground", variable: "--card-foreground", isColor: true },
  { name: "Popover", variable: "--popover", isColor: true },
  { name: "Popover Foreground", variable: "--popover-foreground", isColor: true },
  { name: "Primary", variable: "--primary", isColor: true },
  { name: "Primary Foreground", variable: "--primary-foreground", isColor: true },
  { name: "Secondary", variable: "--secondary", isColor: true },
  { name: "Secondary Foreground", variable: "--secondary-foreground", isColor: true },
  { name: "Muted", variable: "--muted", isColor: true },
  { name: "Muted Foreground", variable: "--muted-foreground", isColor: true },
  { name: "Accent", variable: "--accent", isColor: true },
  { name: "Accent Foreground", variable: "--accent-foreground", isColor: true },
  { name: "Destructive", variable: "--destructive", isColor: true },
  { name: "Border", variable: "--border", isColor: true },
  { name: "Input", variable: "--input", isColor: true },
  { name: "Ring", variable: "--ring", isColor: true },
  { name: "Chart 1", variable: "--chart-1", isColor: true },
  { name: "Chart 2", variable: "--chart-2", isColor: true },
  { name: "Chart 3", variable: "--chart-3", isColor: true },
  { name: "Chart 4", variable: "--chart-4", isColor: true },
  { name: "Chart 5", variable: "--chart-5", isColor: true },
  { name: "Sidebar", variable: "--sidebar", isColor: true },
  { name: "Sidebar Foreground", variable: "--sidebar-foreground", isColor: true },
  { name: "Sidebar Primary", variable: "--sidebar-primary", isColor: true },
  { name: "Sidebar Primary Foreground", variable: "--sidebar-primary-foreground", isColor: true },
  { name: "Sidebar Accent", variable: "--sidebar-accent", isColor: true },
  { name: "Sidebar Accent Foreground", variable: "--sidebar-accent-foreground", isColor: true },
  { name: "Sidebar Border", variable: "--sidebar-border", isColor: true },
  { name: "Sidebar Ring", variable: "--sidebar-ring", isColor: true },
  { name: "Radius", variable: "--radius", isColor: false },
  { name: "Radius SM", variable: "--radius-sm", isColor: false },
  { name: "Radius MD", variable: "--radius-md", isColor: false },
  { name: "Radius LG", variable: "--radius-lg", isColor: false },
  { name: "Radius XL", variable: "--radius-xl", isColor: false },
  { name: "Radius 2XL", variable: "--radius-2xl", isColor: false },
  { name: "Radius 3XL", variable: "--radius-3xl", isColor: false },
  { name: "Radius 4XL", variable: "--radius-4xl", isColor: false },
  { name: "Font Sans", variable: "--font-sans", isColor: false },
  { name: "Font Heading", variable: "--font-heading", isColor: false },
]

function useDesignTokenValues() {
  const [values, setValues] = React.useState<Record<string, string>>({})

  React.useEffect(() => {
    const styles = getComputedStyle(document.documentElement)
    const result: Record<string, string> = {}
    for (const token of designTokens) {
      result[token.variable] = styles.getPropertyValue(token.variable).trim()
    }
    setValues(result)
  }, [])

  // Re-read when theme changes (dark mode toggle)
  React.useEffect(() => {
    const observer = new MutationObserver(() => {
      const styles = getComputedStyle(document.documentElement)
      const result: Record<string, string> = {}
      for (const token of designTokens) {
        result[token.variable] = styles.getPropertyValue(token.variable).trim()
      }
      setValues(result)
    })
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })
    return () => observer.disconnect()
  }, [])

  return values
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section
      id={title.toLowerCase().replace(/\s+/g, "-")}
      className="scroll-mt-16 space-y-3"
    >
      <h2 className="font-heading text-base font-semibold">{title}</h2>
      {children}
    </section>
  )
}

function DesignTokensTable() {
  const values = useDesignTokenValues()

  return (
    <Table>
      <TableCaption>Design tokens from the current theme.</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Token</TableHead>
          <TableHead>Variable</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Sample</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {designTokens.map((token) => (
          <TableRow key={token.variable}>
            <TableCell className="font-medium">{token.name}</TableCell>
            <TableCell className="font-mono text-muted-foreground">
              {token.variable}
            </TableCell>
            <TableCell className="max-w-48 truncate font-mono">
              {values[token.variable] || "—"}
            </TableCell>
            <TableCell>
              {token.isColor ? (
                <div
                  className="size-6 rounded-md ring-1 ring-foreground/10"
                  style={{ backgroundColor: `var(${token.variable})` }}
                />
              ) : (
                <span className="text-muted-foreground">—</span>
              )}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

export function App() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [progress, setProgress] = React.useState(45)

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 5))
    }, 800)
    return () => clearInterval(timer)
  }, [])

  const sections = [
    "Button",
    "Button Group",
    "Badge",
    "Input",
    "Textarea",
    "Input Group",
    "Label",
    "Field",
    "Select",
    "Radio Group",
    "Card",
    "Accordion",
    "Avatar",
    "Tooltip",
    "Popover",
    "Dropdown Menu",
    "Context Menu",
    "Alert Dialog",
    "Sheet",
    "Progress",
    "Calendar",
    "Skeleton",
    "Separator",
    "Scroll Area",
    "Resizable",
    "Pagination",
    "Empty State",
    "Design Tokens",
    "Table",
    "Toast",
  ]

  return (
    <TooltipProvider>
      <SidebarProvider>
        <Sidebar>
          <SidebarHeader>
            <div className="flex items-center gap-2 px-2 py-1">
              <div className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground font-bold text-xs">
                UI
              </div>
              <span className="font-heading text-sm font-semibold">Components</span>
            </div>
          </SidebarHeader>
          <SidebarSeparator />
          <SidebarContent>
            <SidebarMenu>
              {sections.map((name) => (
                <SidebarMenuItem key={name}>
                  <SidebarMenuButton
                    onClick={() => {
                      const el = document.getElementById(
                        name.toLowerCase().replace(/\s+/g, "-")
                      )
                      el?.scrollIntoView({ behavior: "smooth", block: "start" })
                    }}
                  >
                    <span>{name}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarSeparator />
          <SidebarFooter>
            <div className="px-2 py-1 text-xs text-muted-foreground">
              Press <kbd className="rounded border px-1">b</kbd> to toggle sidebar
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          {/* Top bar */}
          <header className="sticky top-0 z-10 flex items-center gap-2 border-b bg-background/80 px-4 py-2 backdrop-blur">
            <SidebarTrigger />
            <Separator orientation="vertical" className="mx-1 h-4" />
            <h1 className="font-heading text-sm font-semibold">Component Showcase</h1>
            <div className="ml-auto flex items-center gap-2">
              <Sheet>
                <SheetTrigger render={<Button variant="outline" size="sm" />}>
                  Open Sheet
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Settings</SheetTitle>
                    <SheetDescription>
                      This is a persistent sheet accessible from the top bar.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="flex flex-col gap-4 p-6">
                    <Field>
                      <FieldLabel>Display Name</FieldLabel>
                      <Input placeholder="Your name" />
                    </Field>
                    <Field>
                      <FieldLabel>Bio</FieldLabel>
                      <Textarea placeholder="Tell us about yourself" />
                    </Field>
                    <Button>Save Changes</Button>
                  </div>
                </SheetContent>
              </Sheet>
              <span className="font-mono text-xs text-muted-foreground">
                Press <kbd className="rounded border px-1">d</kbd> for dark mode
              </span>
            </div>
          </header>

          <div className="mx-auto max-w-4xl space-y-10 p-6 pb-20">
            <div>
              <h1 className="font-heading text-2xl font-bold tracking-tight">
                Component Showcase
              </h1>
              <p className="text-sm text-muted-foreground">
                Every UI component in this project, demonstrated below.
              </p>
            </div>

        <Separator />

        {/* Buttons */}
        <Section title="Button">
          <div className="flex flex-wrap items-center gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button size="xs">Extra Small</Button>
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Section>

        <Separator />

        {/* Button Group */}
        <Section title="Button Group">
          <ButtonGroup>
            <Button variant="outline">Left</Button>
            <Button variant="outline">Center</Button>
            <Button variant="outline">Right</Button>
          </ButtonGroup>
        </Section>

        <Separator />

        {/* Badge */}
        <Section title="Badge">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="ghost">Ghost</Badge>
          </div>
        </Section>

        <Separator />

        {/* Input */}
        <Section title="Input">
          <div className="grid max-w-sm gap-3">
            <Input placeholder="Default input" />
            <Input type="password" placeholder="Password" />
            <Input disabled placeholder="Disabled" />
          </div>
        </Section>

        <Separator />

        {/* Textarea */}
        <Section title="Textarea">
          <Textarea
            className="max-w-sm"
            placeholder="Write something here..."
          />
        </Section>

        <Separator />

        {/* Input Group */}
        <Section title="Input Group">
          <InputGroup className="max-w-sm">
            <InputGroupText>https://</InputGroupText>
            <InputGroupInput placeholder="example.com" />
          </InputGroup>
        </Section>

        <Separator />

        {/* Label */}
        <Section title="Label">
          <div className="grid max-w-sm gap-1.5">
            <Label htmlFor="email-demo">Email</Label>
            <Input
              id="email-demo"
              type="email"
              placeholder="you@example.com"
            />
          </div>
        </Section>

        <Separator />

        {/* Field */}
        <Section title="Field">
          <Field className="max-w-sm">
            <FieldLabel>Username</FieldLabel>
            <Input placeholder="Enter username" />
            <FieldDescription>
              This is your public display name.
            </FieldDescription>
            <FieldError errors={[{ message: "Username is required" }]} />
          </Field>
        </Section>

        <Separator />

        {/* Select */}
        <Section title="Select">
          <Select defaultValue="banana">
            <SelectTrigger>
              <SelectValue placeholder="Pick a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">Apple</SelectItem>
              <SelectItem value="banana">Banana</SelectItem>
              <SelectItem value="cherry">Cherry</SelectItem>
              <SelectItem value="grape">Grape</SelectItem>
            </SelectContent>
          </Select>
        </Section>

        <Separator />

        {/* Radio Group */}
        <Section title="Radio Group">
          <RadioGroup defaultValue="comfortable" className="max-w-sm">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="default" />
              <Label>Default</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="comfortable" />
              <Label>Comfortable</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="compact" />
              <Label>Compact</Label>
            </div>
          </RadioGroup>
        </Section>

        <Separator />

        {/* Card */}
        <Section title="Card">
          <Card className="max-w-sm">
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>
                Card description with supporting text.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>This is the card content area. You can put anything here.</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="outline" size="sm">
                Cancel
              </Button>
              <Button size="sm">Save</Button>
            </CardFooter>
          </Card>
        </Section>

        <Separator />

        {/* Accordion */}
        <Section title="Accordion">
          <Accordion className="max-w-sm">
            <AccordionItem>
              <AccordionTrigger>Is it accessible?</AccordionTrigger>
              <AccordionContent>
                Yes. It adheres to the WAI-ARIA design pattern.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Is it styled?</AccordionTrigger>
              <AccordionContent>
                Yes. It comes with default styles that match your design system.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem>
              <AccordionTrigger>Is it animated?</AccordionTrigger>
              <AccordionContent>
                Yes. It's animated by default with smooth open/close
                transitions.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Section>

        <Separator />

        {/* Avatar */}
        <Section title="Avatar">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage
                src="https://github.com/shadcn.png"
                alt="@shadcn"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <Avatar size="sm">
              <AvatarFallback>SM</AvatarFallback>
            </Avatar>
            <Avatar size="lg">
              <AvatarFallback>LG</AvatarFallback>
            </Avatar>
            <AvatarGroup>
              <Avatar>
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>B</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>C</AvatarFallback>
              </Avatar>
            </AvatarGroup>
          </div>
        </Section>

        <Separator />

        {/* Tooltip */}
        <Section title="Tooltip">
          <Tooltip>
            <TooltipTrigger render={<Button variant="outline" />}>
              Hover me
            </TooltipTrigger>
            <TooltipContent>This is a tooltip</TooltipContent>
          </Tooltip>
        </Section>

        <Separator />

        {/* Popover */}
        <Section title="Popover">
          <Popover>
            <PopoverTrigger render={<Button variant="outline" />}>
              Open Popover
            </PopoverTrigger>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Popover Title</PopoverTitle>
                <PopoverDescription>
                  This is a popover with some content.
                </PopoverDescription>
              </PopoverHeader>
              <Input placeholder="Type here..." />
            </PopoverContent>
          </Popover>
        </Section>

        <Separator />

        {/* Dropdown Menu */}
        <Section title="Dropdown Menu">
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline" />}>
              Open Menu
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuGroup>
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Billing</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </Section>

        <Separator />

        {/* Context Menu */}
        <Section title="Context Menu">
          <ContextMenu>
            <ContextMenuTrigger className="flex h-24 w-64 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
              Right click here
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem>Cut</ContextMenuItem>
              <ContextMenuItem>Copy</ContextMenuItem>
              <ContextMenuItem>Paste</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </Section>

        <Separator />

        {/* Alert Dialog */}
        <Section title="Alert Dialog">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              Delete Item
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  item from our servers.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction>Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </Section>

        <Separator />

        {/* Sheet */}
        <Section title="Sheet">
          <Sheet>
            <SheetTrigger render={<Button variant="outline" />}>
              Open Sheet
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Sheet Title</SheetTitle>
                <SheetDescription>
                  This is a sheet panel that slides in from the side.
                </SheetDescription>
              </SheetHeader>
              <div className="p-6">
                <p className="text-sm text-muted-foreground">
                  Sheet content goes here.
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </Section>

        <Separator />

        {/* Progress */}
        <Section title="Progress">
          <Progress value={progress} className="max-w-sm">
            <ProgressTrack>
              <ProgressIndicator />
            </ProgressTrack>
          </Progress>
          <p className="text-xs text-muted-foreground">
            Animating: {progress}%
          </p>
        </Section>

        <Separator />

        {/* Calendar */}
        <Section title="Calendar">
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="w-fit rounded-md border"
          />
        </Section>

        <Separator />

        {/* Skeleton */}
        <Section title="Skeleton">
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-4 w-32" />
            </div>
          </div>
        </Section>

        <Separator />

        {/* Separator */}
        <Section title="Separator">
          <div className="space-y-1 text-sm">
            <p>Content above</p>
            <Separator />
            <p>Content below</p>
          </div>
        </Section>

        <Separator />

        {/* Scroll Area */}
        <Section title="Scroll Area">
          <ScrollArea className="h-48 w-64 rounded-md border p-4">
            <div className="space-y-2 text-sm">
              {Array.from({ length: 20 }, (_, i) => (
                <p key={i}>Scroll item {i + 1}</p>
              ))}
            </div>
          </ScrollArea>
        </Section>

        <Separator />

        {/* Resizable */}
        <Section title="Resizable">
          <ResizablePanelGroup
            direction="horizontal"
            className="max-w-md rounded-lg border"
          >
            <ResizablePanel defaultSize={50}>
              <div className="flex h-24 items-center justify-center text-sm">
                Panel A
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50}>
              <div className="flex h-24 items-center justify-center text-sm">
                Panel B
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </Section>

        <Separator />

        {/* Pagination */}
        <Section title="Pagination">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>
                  1
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </Section>

        <Separator />

        {/* Empty */}
        <Section title="Empty State">
          <Empty className="max-w-sm">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </EmptyMedia>
              <EmptyTitle>No messages</EmptyTitle>
              <EmptyDescription>
                You don't have any messages yet. Start a conversation!
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        </Section>

        <Separator />

        {/* Design Tokens */}
        <Section title="Design Tokens">
          <DesignTokensTable />
        </Section>

        <Separator />

        {/* Table */}
        <Section title="Table">
          <Table>
            <TableCaption>A list of recent invoices.</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Method</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">INV001</TableCell>
                <TableCell>Paid</TableCell>
                <TableCell>Credit Card</TableCell>
                <TableCell className="text-right">$250.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">INV002</TableCell>
                <TableCell>Pending</TableCell>
                <TableCell>PayPal</TableCell>
                <TableCell className="text-right">$150.00</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">INV003</TableCell>
                <TableCell>Unpaid</TableCell>
                <TableCell>Bank Transfer</TableCell>
                <TableCell className="text-right">$350.00</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Section>

        <Separator />

        {/* Toast / Sonner */}
        <Section title="Toast">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              onClick={() => toast("Event created successfully")}
            >
              Default Toast
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.success("Saved!")}
            >
              Success
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.error("Something went wrong")}
            >
              Error
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.info("FYI: new update available")}
            >
              Info
            </Button>
            <Button
              variant="outline"
              onClick={() => toast.warning("Careful with that")}
            >
              Warning
            </Button>
          </div>
        </Section>
          </div>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}

export default App
