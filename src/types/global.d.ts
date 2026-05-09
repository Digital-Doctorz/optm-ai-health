/// <reference types="vite/client" />

// Window interface extensions
interface Window {
  gtag?: (...args: any[]) => void;
  trackingFunctions?: {
    push: (fn: () => void) => void;
  };
  dataLayer?: any[];
  fbq?: (...args: any[]) => void;
}

// Calendar component props
declare module '@/components/ui/calendar' {
  export interface CalendarProps {
    mode?: 'single' | 'range' | 'multiple';
    selected?: Date;
    onSelect?: (date: Date | undefined) => void;
    initialFocus?: boolean;
    className?: string;
    classNames?: Record<string, string>;
    showOutsideDays?: boolean;
    disabled?: boolean | Date[] | ((date: Date) => boolean);
  }
  export function Calendar(props: CalendarProps): JSX.Element;
}

// Form field component
declare module '@/components/ui/form' {
  export interface FormFieldProps {
    control: any;
    name: string;
    render: (props: {
      field: any;
      fieldState: any;
      formState: any;
    }) => JSX.Element;
  }
  export function FormField(props: FormFieldProps): JSX.Element;
  export function FormItem(props: { className?: string; children?: React.ReactNode }): JSX.Element;
  export function FormLabel(props: { htmlFor?: string; className?: string; children?: React.ReactNode }): JSX.Element;
  export function FormControl(props: any): JSX.Element;
  export function FormDescription(props: { className?: string; children?: React.ReactNode }): JSX.Element;
  export function FormMessage(props: { className?: string; children?: React.ReactNode }): JSX.Element;
  export function Form(props: any): JSX.Element;
  export function useFormField(): any;
}

// InputOTP component
declare module '@/components/ui/input-otp' {
  export interface InputOTPProps {
    className?: string;
    containerClassName?: string;
    maxLength?: number;
    value?: string;
    onChange?: (value: string) => void;
  }
  export function InputOTP(props: InputOTPProps & { ref?: any }): JSX.Element;
  export function InputOTPGroup(props: any): JSX.Element;
  export function InputOTPSlot(props: any): JSX.Element;
  export function InputOTPSeparator(props: any): JSX.Element;
}

// Select component
declare module '@/components/ui/select' {
  export function Select(props: any): JSX.Element;
  export function SelectContent(props: any): JSX.Element;
  export function SelectItem(props: any): JSX.Element;
  export function SelectTrigger(props: any): JSX.Element;
  export function SelectValue(props: any): JSX.Element;
  export function SelectGroup(props: any): JSX.Element;
  export function SelectLabel(props: any): JSX.Element;
  export function SelectSeparator(props: any): JSX.Element;
  export function SelectScrollUpButton(props: any): JSX.Element;
  export function SelectScrollDownButton(props: any): JSX.Element;
}

// Hover card component
declare module '@/components/ui/hover-card' {
  export function HoverCard(props: any): JSX.Element;
  export function HoverCardContent(props: any): JSX.Element;
  export function HoverCardTrigger(props: any): JSX.Element;
}

// Menubar component
declare module '@/components/ui/menubar' {
  export function Menubar(props: any): JSX.Element;
  export function MenubarMenu(props: any): JSX.Element;
  export function MenubarGroup(props: any): JSX.Element;
  export function MenubarPortal(props: any): JSX.Element;
  export function MenubarRadioGroup(props: any): JSX.Element;
  export function MenubarSub(props: any): JSX.Element;
  export function MenubarTrigger(props: any): JSX.Element;
  export function MenubarSubTrigger(props: any): JSX.Element;
  export function MenubarSubContent(props: any): JSX.Element;
  export function MenubarContent(props: any): JSX.Element;
  export function MenubarItem(props: any): JSX.Element;
  export function MenubarCheckboxItem(props: any): JSX.Element;
  export function MenubarRadioItem(props: any): JSX.Element;
  export function MenubarLabel(props: any): JSX.Element;
  export function MenubarSeparator(props: any): JSX.Element;
  export function MenubarShortcut(props: any): JSX.Element;
}

// Badge component
declare module '@/components/ui/badge' {
  export function Badge(props: { className?: string; variant?: string; children?: React.ReactNode }): JSX.Element;
}

// Card component
declare module '@/components/ui/card' {
  export function Card(props: any): JSX.Element;
  export function CardHeader(props: any): JSX.Element;
  export function CardContent(props: any): JSX.Element;
  export function CardTitle(props: any): JSX.Element;
  export function CardDescription(props: any): JSX.Element;
  export function CardFooter(props: any): JSX.Element;
}

// Accordion component
declare module '@/components/ui/accordion' {
  export function Accordion(props: any): JSX.Element;
  export function AccordionItem(props: any): JSX.Element;
  export function AccordionTrigger(props: any): JSX.Element;
  export function AccordionContent(props: any): JSX.Element;
}

// SmartLink component
declare module '@/components/InternalLinkingHelper' {
  interface SmartLinkProps {
    keyword: string;
    children?: React.ReactNode;
    className?: string;
    onClick?: () => void;
  }
  export function SmartLink(props: SmartLinkProps): JSX.Element;
  export const keywordUrls: Record<string, string>;
}

// TreeWalker
declare class TreeWalker {
  constructor(root: Node, whatToShow: number, filter: any, entityReferenceExpansion: boolean);
  nextNode(): Node | null;
  currentNode: Node | null;
}

// Recharts
declare module 'recharts' {
  export function BarChart(props: any): JSX.Element;
  export function Bar(props: any): JSX.Element;
  export function Cell(props: any): JSX.Element;
  export function Tooltip(props: any): JSX.Element;
  export function ResponsiveContainer(props: any): JSX.Element;
  export function LineChart(props: any): JSX.Element;
  export function Line(props: any): JSX.Element;
  export function XAxis(props: any): JSX.Element;
  export function YAxis(props: any): JSX.Element;
  export function CartesianGrid(props: any): JSX.Element;
  export function Legend(props: any): JSX.Element;
  export function PieChart(props: any): JSX.Element;
  export function Pie(props: any): JSX.Element;
}

// Review management system
interface ReviewData {
  id: number;
  patient: string;
  location: string;
  rating: number;
  date: string;
  review: string;
  platform: string;
  response?: string;
  responseDate?: string;
  needsResponse?: boolean;
}