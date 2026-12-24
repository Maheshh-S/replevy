import { FileTextIcon, Loader2, Upload } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { type Accept, useDropzone } from "react-dropzone";
import type { UploadControl } from "@/lib/use-presigned-upload";
import { cn } from "@/lib/utils";

type UploadDropzoneProps = {
	control: UploadControl;
	id?: string;
	accept?: Accept;
	metadata?: Record<string, unknown>;
	description?:
		| {
				fileTypes?: string;
				maxFileSize?: string;
				maxFiles?: number;
		  }
		| string;
	uploadOverride?: (
		files: File[],
		options?: { metadata?: Record<string, unknown> },
	) => void;
};

export function UploadDropzone({
	control: { upload, isPending },
	id: _id,
	accept,
	metadata,
	description,
	uploadOverride,
}: UploadDropzoneProps) {
	const id = useId();

	const [dragItemCount, setDragItemCount] = useState(0);

	const { getRootProps, getInputProps, isDragActive, inputRef } = useDropzone({
		accept,
		onDragEnter: (e) => {
			setDragItemCount(e.dataTransfer?.items?.length || 1);
		},
		onDragLeave: () => {
			setDragItemCount(0);
		},
		onDrop: (files) => {
			setDragItemCount(0);
			if (files.length > 0 && !isPending) {
				if (uploadOverride) {
					uploadOverride(files, { metadata });
				} else {
					upload(files, { metadata });
				}
			}
			inputRef.current.value = "";
		},
		noClick: true,
	});

	const stackCount = Math.min(3, Math.max(1, dragItemCount));

	return (
		<div
			className={cn(
				"relative rounded-lg border border-input border-dashed text-foreground transition-colors",
				{
					"border-primary/80": isDragActive,
				},
			)}
		>
			<label
				{...getRootProps()}
				aria-disabled={isPending}
				className={cn(
					"flex w-full min-w-72 cursor-pointer flex-col items-center justify-center rounded-lg bg-transparent px-2 py-6 transition-colors",
					{
						"cursor-not-allowed text-muted-foreground": isPending,
						"hover:bg-accent": !isPending,
						"opacity-0": isDragActive,
					},
				)}
				htmlFor={_id || id}
			>
				<div className="my-2">
					{isPending ? (
						<Loader2 className="size-6 animate-spin" />
					) : (
						<Upload className="size-6" />
					)}
				</div>

				<div className="mt-3 space-y-1 text-center">
					<p className="font-medium text-sm">Drag and drop files here</p>

					<p className="max-w-64 text-muted-foreground text-xs">
						{typeof description === "string" ? (
							description
						) : (
							<>
								{description?.maxFiles &&
									`You can upload ${description.maxFiles} file${description.maxFiles !== 1 ? "s" : ""}.`}{" "}
								{description?.maxFileSize &&
									`${description.maxFiles !== 1 ? "Each u" : "U"}p to ${description.maxFileSize}.`}{" "}
								{description?.fileTypes && `Accepted ${description.fileTypes}.`}
							</>
						)}
					</p>
				</div>

				<input
					{...getInputProps()}
					accept={accept ? Object.keys(accept).join(",") : undefined}
					disabled={isPending}
					id={_id || id}
					multiple
					type="file"
				/>
			</label>

			<AnimatePresence>
				{isDragActive && (
					<motion.output
						animate={{ opacity: 1 }}
						aria-live="polite"
						className="pointer-events-none absolute inset-0 rounded-cards"
						exit={{ opacity: 0 }}
						initial={{ opacity: 0 }}
						transition={{ duration: 0.16 }}
					>
						<div className="flex size-full flex-col items-center justify-center rounded-cards bg-primary/[0.06] backdrop-blur-[2px]">
							<div className="relative flex h-12 w-16 items-center justify-center">
								{["stack-left", "stack-center", "stack-right"]
									.slice(0, stackCount)
									.map((stackKey, idx) => {
										const offset = idx - (stackCount - 1) / 2;
										return (
											<motion.div
												animate={{
													rotate: offset * 7,
													x: offset * 8,
													y: Math.abs(offset) * 2,
													scale: 1,
												}}
												className="absolute flex size-10 items-center justify-center rounded-[10px] border border-sand-wash bg-white shadow-[0_-4px_16px_0_rgba(0,0,0,0.05)]"
												initial={{ rotate: 0, x: 0, scale: 0.85 }}
												key={stackKey}
												transition={{ type: "spring", stiffness: 380, damping: 24 }}
											>
												<FileTextIcon className="size-4 text-signal-orange" />
											</motion.div>
										);
									})}
								{dragItemCount > 1 && (
									<motion.span
										animate={{ scale: 1 }}
										className="absolute -top-1 -right-1 z-20 flex size-5 items-center justify-center rounded-full bg-signal-orange font-medium font-mono text-[10px] text-white"
										initial={{ scale: 0.5 }}
									>
										{dragItemCount}
									</motion.span>
								)}
							</div>

							<p className="mt-3 font-medium text-ink-roast text-sm">
								{dragItemCount > 1
									? `Gather ${dragItemCount} files into stack`
									: "Drop file to attach"}
							</p>
						</div>
					</motion.output>
				)}
			</AnimatePresence>
		</div>
	);
}
