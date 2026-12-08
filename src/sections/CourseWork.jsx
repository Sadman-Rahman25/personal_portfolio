import { useState } from "react";
import { courseWorkItems } from "../constants";
import { Particles } from "../components/Particles";

const CourseWork = () => {
	const [selectedItem, setSelectedItem] = useState(null);

	const getPreviewText = (item) =>
		item.frontSummary ||
		`Hands-on ${item.type.toLowerCase()} work in ${item.course}, focused on implementation, analysis, and practical problem-solving.`;

	return (
		<section
			id="coursework"
			className="relative isolate overflow-hidden section-soft-edges c-space min-h-screen pt-20 md:pt-24 scroll-mt-24"
		>
			<Particles
				className="absolute inset-0 z-0 opacity-70"
				quantity={120}
				ease={70}
				size={1}
				color={"#d9e7ff"}
				refresh
			/>

			<div className="relative z-10">
				<h2 className="text-heading">CourseWork and Materials</h2>
				<div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent mt-12 h-px w-full" />

				<div className="mt-8 space-y-4">
					{courseWorkItems.map((item, index) => (
						<div
							key={`${item.id}-${index}`}
							className="flex-wrap items-center justify-between py-6 space-y-4 sm:flex sm:py-10 sm:space-y-0"
						>
							<div>
								<h4 className="text-xl leading-snug sm:text-2xl">{item.title}</h4>
								<p className="mt-2 text-sand">
									{item.course} | {item.term} | {item.type}
								</p>
								<p className="mt-3 max-w-3xl text-neutral-300 leading-relaxed line-clamp-2">
									{getPreviewText(item)}
								</p>
							</div>
							<button
								onClick={() => setSelectedItem(item)}
								className="flex w-fit items-center gap-1 cursor-pointer hover-animation max-sm:h-10 max-sm:rounded-full max-sm:border max-sm:border-white/20 max-sm:px-4 max-sm:text-sm"
							>
								Read More
								<img src="assets/arrow-right.svg" className="w-5" alt="Read more" />
							</button>
							<div className="bg-linear-to-r from-transparent via-neutral-700 to-transparent h-px w-full sm:col-span-full" />
						</div>
					))}
				</div>
			</div>

			{selectedItem && (
				(() => {
					const detailedPoints =
						selectedItem.readMoreDetails && selectedItem.readMoreDetails.length > 0
							? selectedItem.readMoreDetails
							: selectedItem.details;

					const detailedIntro =
						selectedItem.readMoreIntro ||
						`This ${selectedItem.type.toLowerCase()} in ${selectedItem.course} goes deeper than the summary view, covering implementation choices, technical approach, and outcome-focused execution.`;

					return (
				<div className="fixed inset-0 z-50 flex items-center justify-center w-full h-full p-4 overflow-hidden backdrop-blur-sm">
					<div className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto border shadow-sm rounded-2xl bg-linear-to-l from-midnight to-navy border-white/10">
						<button
							onClick={() => setSelectedItem(null)}
							className="absolute p-2 rounded-sm top-5 right-5 bg-midnight hover:bg-gray-500"
						>
							<img src="assets/close.svg" className="w-6 h-6" alt="Close" />
						</button>

						<div className="p-5 pt-16">
							<h5 className="mb-2 text-2xl font-bold text-white">{selectedItem.title}</h5>
							<p className="mb-3 font-normal text-sand">
								{selectedItem.course} | {selectedItem.term} | {selectedItem.type}
							</p>
							<p className="mb-4 font-normal leading-relaxed text-neutral-300">{detailedIntro}</p>
							<p className="mb-2 text-sm font-semibold tracking-wide uppercase text-neutral-500">
								Detailed Overview
							</p>
							<ul className="mb-4 space-y-2 font-normal text-neutral-400">
								{detailedPoints.map((detail, detailIndex) => (
									<li key={detailIndex}>• {detail}</li>
								))}
							</ul>

							<a
								href={selectedItem.href || "#"}
								target="_blank"
								rel="noreferrer"
								className="inline-flex items-center gap-1 font-medium cursor-pointer hover-animation"
							>
								View Materials
								<img src="assets/arrow-up.svg" className="size-4" alt="Open materials" />
							</a>
						</div>
					</div>
				</div>
					);
				})()
			)}
		</section>
	);
};

export default CourseWork;
