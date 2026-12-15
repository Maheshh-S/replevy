import { cn } from "../../lib/cn";

export type StepperStep = { key: string; label: string };

export type StepperProps = React.ComponentProps<"ol"> & {
	/** Ordered steps; the last one may be terminal (e.g. PAID). */
	steps: StepperStep[];
	/** Zero-based index of the current step. */
	current: number;
};

/**
 * Lifecycle stepper (DESIGN.md cross-screen rule 6). Current node fills Ink,
 * done nodes are Ink outline, future nodes Stone; labels sit under the nodes.
 * The connector uses logical properties, so `dir="rtl"` mirrors the flow and
 * progress fills from the right. A terminal step (all steps done) never
 * unfills — the consumer simply keeps `current` at the last index.
 */
function Stepper({ steps, current, className, ...props }: StepperProps) {
	return (
		<ol
			className={cn("flex w-full items-start", className)}
			data-slot="stepper"
			{...props}
		>
			{steps.map((step, index) => {
				const state =
					index < current ? "done" : index === current ? "current" : "future";
				return (
					<li
						className="relative flex min-w-16 flex-1 flex-col items-center gap-1.5"
						data-first={index === 0 ? "" : undefined}
						data-slot="stepper-step"
						data-state={state}
						key={step.key}
					>
						<span
							aria-hidden="true"
							className={cn(
								"absolute top-3 h-px bg-border",
								"start-[calc(-50%+16px)] end-[calc(50%+16px)]",
								"data-[state=done]:bg-primary",
								"first:hidden",
							)}
							data-connector=""
							data-state={state}
						/>
						<span
							aria-current={state === "current" ? "step" : undefined}
							className={cn(
								"z-10 flex size-6 items-center justify-center rounded-full border font-mono text-xs",
								state === "current" &&
									"border-primary bg-primary text-primary-foreground",
								state === "done" && "border-primary text-foreground",
								state === "future" && "border-border text-muted-foreground",
							)}
						>
							{index + 1}
						</span>
						<span
							className={cn(
								"text-center text-[13px] leading-4",
								state === "future" ? "text-muted-foreground" : "text-foreground",
							)}
						>
							{step.label}
						</span>
					</li>
				);
			})}
		</ol>
	);
}

export { Stepper };
