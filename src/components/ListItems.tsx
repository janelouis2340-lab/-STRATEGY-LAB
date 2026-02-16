import { Check, X } from "lucide-react";

const CheckItem = ({ text }: { text: string }) => (
  <li className="flex items-center gap-3 text-foreground">
    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-success flex items-center justify-center">
      <Check className="w-3 h-3 text-success-foreground" strokeWidth={3} />
    </span>
    <span className="text-sm">{text}</span>
  </li>
);

const CrossItem = ({ text }: { text: string }) => (
  <li className="flex items-center gap-3 text-foreground">
    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-destructive/10 flex items-center justify-center">
      <X className="w-3 h-3 text-destructive" strokeWidth={3} />
    </span>
    <span className="text-sm">{text}</span>
  </li>
);

const CheckMutedItem = ({ text }: { text: string }) => (
  <li className="flex items-center gap-3 text-foreground">
    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-success/15 flex items-center justify-center">
      <Check className="w-3 h-3 text-success" strokeWidth={3} />
    </span>
    <span className="text-sm">{text}</span>
  </li>
);

export { CheckItem, CrossItem, CheckMutedItem };
