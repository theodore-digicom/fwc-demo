import { Calendar } from "lucide-react";
import { cn } from "#/lib/utils";

type Scorer = {
	name: string;
	minute: number | string;
};

type TeamMini = {
	name: string;
	flag: string;
};

export function MatchPredictionHeaderCard({
	kickoff,
	stageLine,
	venueLine,
	home,
	away,
	score,
	homeScorers,
	awayScorers,
	className,
}: {
	kickoff: Date;
	stageLine: string;
	venueLine: string;
	home: TeamMini;
	away: TeamMini;
	score?: { home: number; away: number } | null;
	homeScorers?: Scorer[];
	awayScorers?: Scorer[];
	className?: string;
}) {
	const dateLabel = kickoff.toLocaleDateString(undefined, {
		month: "long",
		day: "numeric",
		year: "numeric",
	});
	const scoreLabel =
		score && Number.isFinite(score.home) && Number.isFinite(score.away)
			? `${score.home}–${score.away}`
			: "–";

	return (
		<section
			className={cn(
				"feature-card relative overflow-hidden rounded-2xl border border-[color:var(--glass-border)] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl",
				className,
			)}
		>
			<div className="pointer-events-none absolute inset-0 opacity-[0.92]">
				<div className="absolute inset-0 bg-[color:var(--glass-veil)]" />
				<div className="absolute inset-0 bg-[radial-gradient(120%_95%_at_20%_-10%,rgba(255,255,255,0.08),transparent_55%),radial-gradient(70%_80%_at_95%_10%,rgba(128,255,0,0.10),transparent_60%),radial-gradient(90%_90%_at_40%_110%,rgba(34,197,94,0.10),transparent_58%)]" />
				<div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />
			</div>

			<div className="relative z-10">
				<div className="flex items-center justify-between gap-3">
					<p className="text-sm font-semibold tracking-[-0.01em] text-white/85">
						Match
					</p>
					<div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 text-xs font-semibold text-white/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.07)]">
						<Calendar className="h-4 w-4 opacity-90" strokeWidth={2.25} />
						<span>{dateLabel}</span>
					</div>
				</div>

				<div className="mt-4 text-center">
					<p className="text-[15px] font-semibold text-white/85">
						{stageLine}
					</p>
					<p className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/55">
						{venueLine}
					</p>
				</div>

				<div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
					<TeamFace flag={home.flag} name={home.name} align="left" />
					<p className="min-w-[4.6rem] text-center text-5xl font-light leading-none tracking-[-0.03em] text-white">
						{scoreLabel}
					</p>
					<TeamFace flag={away.flag} name={away.name} align="right" />
				</div>

				<div className="mt-4 grid grid-cols-2 gap-3">
					<ScorersList align="left" items={homeScorers} />
					<ScorersList align="right" items={awayScorers} />
				</div>
			</div>
		</section>
	);
}

function TeamFace({
	flag,
	name,
	align,
}: {
	flag: string;
	name: string;
	align: "left" | "right";
}) {
	return (
		<div className={cn("flex items-center gap-2", align === "right" && "justify-end")}>
			<div className="grid h-14 w-14 place-items-center rounded-full border border-white/20 bg-black/20 text-3xl shadow-[0_10px_22px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur">
				<span aria-hidden>{flag}</span>
			</div>
			<span className="sr-only">{name}</span>
		</div>
	);
}

function ScorersList({
	items,
	align,
}: {
	items?: Scorer[];
	align: "left" | "right";
}) {
	if (!items || items.length === 0) {
		return (
			<div className={cn("min-h-8", align === "right" ? "text-right" : "text-left")}>
				<p className="text-xs font-semibold text-white/35">—</p>
			</div>
		);
	}

	return (
		<ul className={cn("space-y-1", align === "right" ? "text-right" : "text-left")}>
			{items.map((item) => (
				<li key={`${item.name}-${item.minute}`} className="text-xs font-medium text-white/80">
					<span className="opacity-95">{item.name}</span>{" "}
					<span className="font-semibold text-white/60">{item.minute}′</span>
				</li>
			))}
		</ul>
	);
}
