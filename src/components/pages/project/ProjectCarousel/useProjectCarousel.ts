import { useCallback, useEffect, useState } from "react";

export type ProjectCarouselImage = {
	src: string;
	alt?: string;
	id: string;
};

export function useProjectCarousel(gallery: ProjectCarouselImage[]) {
	const [currentImage, setCurrentImage] = useState<ProjectCarouselImage | null>(
		null
	);
	const hasProjectGalleryImages = gallery.length > 1;

	const handleOpenLightbox = useCallback((image: ProjectCarouselImage) => {
		setCurrentImage(image);
	}, []);

	const handleCloseLightbox = useCallback(() => {
		setCurrentImage(null);
	}, []);

	useEffect(() => {
		if (!currentImage) return undefined;

		const previousOverflow = document.body.style.overflow;
		const scrollX = window.scrollX;
		const scrollY = window.scrollY;
		document.body.style.overflow = "hidden";
		window.scrollTo(scrollX, scrollY);

		function handleKeyDown(event: KeyboardEvent) {
			if (event.key !== "Escape") return;
			setCurrentImage(null);
		}

		document.addEventListener("keydown", handleKeyDown);

		return function restorePageScroll() {
			document.body.style.overflow = previousOverflow;
			window.scrollTo(scrollX, scrollY);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [currentImage]);

	return {
		currentImage,
		hasProjectGalleryImages,
		isLightboxOpen: currentImage !== null,
		handleOpenLightbox,
		handleCloseLightbox,
	};
}
