import type { Visual } from "@/lib/services";
import { BookFlow } from "./BookFlow";
import { Deadlines } from "./Deadlines";
import { Dividend } from "./Dividend";
import { Founding } from "./Founding";
import { PayrollEvents } from "./PayrollEvents";
import { Valuation } from "./Valuation";
import { WhatIf } from "./WhatIf";

export const VISUALS: Record<Visual, React.ComponentType> = { dividend: Dividend, payroll: PayrollEvents, bookflow: BookFlow, deadlines: Deadlines, whatif: WhatIf, valuation: Valuation, founding: Founding };
